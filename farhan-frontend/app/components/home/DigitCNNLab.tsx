"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import {
  CnnModelPayload,
  MultiDigitInferenceResult,
  segmentAndPredictCanvas,
} from "@/lib/ml/cnnInference";
import { sendMLFeedback } from "@/lib/ml/feedbackClient";
import { ViewerProfile } from "./ProfileIntro";

const CANVAS_WIDTH = 320;
const CANVAS_HEIGHT = 200;

function FeatureMapCanvas({
  data,
  size,
  accentColor = false,
}: {
  data: Float32Array;
  size: number;
  accentColor?: boolean;
}) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const img = ctx.createImageData(size, size);
    let maxVal = 0;
    for (let i = 0; i < data.length; i++) {
      if (data[i] > maxVal) maxVal = data[i];
    }
    const denom = maxVal > 1e-5 ? maxVal : 1;

    for (let i = 0; i < data.length; i++) {
      const norm = Math.min(1, Math.max(0, data[i] / denom));
      const v = Math.round(norm * 255);
      const px = i * 4;
      if (accentColor) {
        // LinkedIn Blue activation tint
        img.data[px] = Math.round(v * 0.2);
        img.data[px + 1] = Math.round(v * 0.58);
        img.data[px + 2] = v;
      } else {
        img.data[px] = v;
        img.data[px + 1] = v;
        img.data[px + 2] = v;
      }
      img.data[px + 3] = 255;
    }
    ctx.putImageData(img, 0, 0);
  }, [data, size, accentColor]);

  return (
    <canvas
      ref={ref}
      width={size}
      height={size}
      className="w-full h-full rounded border border-[#E0DFDC] dark:border-[#38434F] bg-black [image-rendering:pixelated]"
    />
  );
}

interface DigitCNNLabProps {
  viewer: ViewerProfile;
  onFeedbackRecorded?: () => void;
}

export default function DigitCNNLab({
  viewer,
  onFeedbackRecorded,
}: DigitCNNLabProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const isDrawingRef = useRef(false);
  const lastPointRef = useRef<{ x: number; y: number } | null>(null);
  const lastInferTimeRef = useRef(0);

  const [model, setModel] = useState<CnnModelPayload | null>(null);
  const [modelError, setModelError] = useState<string | null>(null);
  const [hasStroke, setHasStroke] = useState(false);
  const [multiResult, setMultiResult] =
    useState<MultiDigitInferenceResult | null>(null);
  const [selectedDigitIdx, setSelectedDigitIdx] = useState(0);
  const [activeConvLayer, setActiveConvLayer] = useState<"conv1" | "conv2">(
    "conv1",
  );
  const [cnnFeedbackStatus, setCnnFeedbackStatus] = useState<
    "idle" | "correcting" | "sent"
  >("idle");
  const [correctedNumber, setCorrectedNumber] = useState("");

  useEffect(() => {
    let active = true;
    fetch("/ml/cnn-mnist-model.json")
      .then((res) => {
        if (!res.ok) throw new Error("Failed to load CNN weights");
        return res.json() as Promise<CnnModelPayload>;
      })
      .then((payload) => {
        if (active) setModel(payload);
      })
      .catch(() => {
        if (active) setModelError("Gagal memuat bobot model CNN.");
      });
    return () => {
      active = false;
    };
  }, []);

  const clearCanvas = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    ctx.fillStyle = "#000000";
    ctx.fillRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);
    setHasStroke(false);
    setMultiResult(null);
    setSelectedDigitIdx(0);
    setCnnFeedbackStatus("idle");
  }, []);

  useEffect(() => {
    clearCanvas();
  }, [clearCanvas]);

  const predictFromCanvas = useCallback(() => {
    if (!model) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const imageData = ctx.getImageData(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);
    const grayscale = new Float32Array(CANVAS_WIDTH * CANVAS_HEIGHT);
    for (let i = 0; i < grayscale.length; i++) {
      grayscale[i] = imageData.data[i * 4] / 255.0;
    }

    const res = segmentAndPredictCanvas(
      grayscale,
      CANVAS_WIDTH,
      CANVAS_HEIGHT,
      model,
    );
    if (!res) {
      setMultiResult(null);
      return;
    }

    setMultiResult(res);
    setSelectedDigitIdx((prev) => (prev < res.digits.length ? prev : 0));
    setCnnFeedbackStatus("idle");
  }, [model]);

  const getPointerPos = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return { x: 0, y: 0 };
    const rect = canvas.getBoundingClientRect();
    return {
      x: ((e.clientX - rect.left) / rect.width) * CANVAS_WIDTH,
      y: ((e.clientY - rect.top) / rect.height) * CANVAS_HEIGHT,
    };
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    isDrawingRef.current = true;
    const pos = getPointerPos(e);
    lastPointRef.current = pos;

    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (ctx) {
      ctx.fillStyle = "#ffffff";
      ctx.beginPath();
      ctx.arc(pos.x, pos.y, 7, 0, Math.PI * 2);
      ctx.fill();
      setHasStroke(true);
    }
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!isDrawingRef.current) return;
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!ctx) return;

    const pos = getPointerPos(e);
    const prev = lastPointRef.current ?? pos;

    ctx.strokeStyle = "#ffffff";
    ctx.lineWidth = 14;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.beginPath();
    ctx.moveTo(prev.x, prev.y);
    ctx.lineTo(pos.x, pos.y);
    ctx.stroke();

    lastPointRef.current = pos;
    setHasStroke(true);

    // Live throttled inference saat menggores (~140ms)
    const now = performance.now();
    if (now - lastInferTimeRef.current > 140) {
      lastInferTimeRef.current = now;
      predictFromCanvas();
    }
  };

  const handlePointerUp = () => {
    if (!isDrawingRef.current) return;
    isDrawingRef.current = false;
    lastPointRef.current = null;
    predictFromCanvas();
  };

  const drawSingleDigitVector = (
    ctx: CanvasRenderingContext2D,
    digit: "2" | "0" | "6" | "3" | "5" | "8" | "9",
    ox: number,
    oy: number,
    scale = 1,
  ) => {
    ctx.save();
    ctx.translate(ox, oy);
    ctx.scale(scale, scale);
    ctx.beginPath();

    if (digit === "3") {
      ctx.moveTo(22, 16);
      ctx.bezierCurveTo(68, 10, 74, 54, 38, 60);
      ctx.bezierCurveTo(78, 66, 72, 114, 20, 108);
    } else if (digit === "5") {
      ctx.moveTo(72, 16);
      ctx.lineTo(24, 16);
      ctx.lineTo(20, 56);
      ctx.bezierCurveTo(72, 46, 78, 110, 20, 110);
    } else if (digit === "8") {
      ctx.arc(48, 38, 22, 0, Math.PI * 2);
      ctx.moveTo(72, 86);
      ctx.arc(48, 86, 25, 0, Math.PI * 2);
    } else if (digit === "2") {
      ctx.moveTo(22, 34);
      ctx.bezierCurveTo(28, 8, 72, 10, 68, 42);
      ctx.bezierCurveTo(64, 68, 28, 88, 20, 108);
      ctx.lineTo(74, 108);
    } else if (digit === "0") {
      ctx.ellipse(46, 62, 22, 42, 0, 0, Math.PI * 2);
    } else if (digit === "6") {
      ctx.moveTo(64, 18);
      ctx.bezierCurveTo(22, 24, 16, 86, 42, 106);
      ctx.bezierCurveTo(70, 118, 80, 72, 46, 64);
      ctx.bezierCurveTo(26, 60, 20, 82, 24, 90);
    } else if (digit === "9") {
      ctx.ellipse(46, 40, 22, 24, 0, 0, Math.PI * 2);
      ctx.moveTo(68, 42);
      ctx.quadraticCurveTo(66, 94, 34, 112);
    }

    ctx.stroke();
    ctx.restore();
  };

  const drawPreset = (preset: "3" | "5" | "8" | "98" | "2026") => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!ctx) return;

    ctx.fillStyle = "#000000";
    ctx.fillRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);
    ctx.strokeStyle = "#ffffff";
    ctx.lineWidth = 14;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";

    if (preset === "3" || preset === "5" || preset === "8") {
      drawSingleDigitVector(ctx, preset, 112, 38, 1);
    } else if (preset === "98") {
      drawSingleDigitVector(ctx, "9", 64, 38, 0.96);
      drawSingleDigitVector(ctx, "8", 162, 38, 0.96);
    } else if (preset === "2026") {
      ctx.lineWidth = 12;
      drawSingleDigitVector(ctx, "2", 14, 46, 0.78);
      drawSingleDigitVector(ctx, "0", 88, 46, 0.78);
      drawSingleDigitVector(ctx, "2", 162, 46, 0.78);
      drawSingleDigitVector(ctx, "6", 234, 46, 0.78);
    }

    setHasStroke(true);
    setSelectedDigitIdx(0);
    predictFromCanvas();
  };

  const submitCnnFeedback = async (helpful: boolean, correction?: string) => {
    if (!multiResult) return;
    setCnnFeedbackStatus("sent");
    await sendMLFeedback({
      type: "cnn_feedback",
      viewerRole: viewer.id,
      predictedIntent: multiResult.combinedText,
      helpful,
      correctedLabel: correction ?? null,
      confidence: multiResult.averageConfidence,
      metadata: {
        digitCount: multiResult.digits.length,
        totalInferenceMs: multiResult.totalInferenceMs,
      },
    });
    onFeedbackRecorded?.();
  };

  const activeDigit =
    multiResult?.digits[selectedDigitIdx] ?? multiResult?.digits[0] ?? null;

  const subtitleByRole =
    viewer.id === "client"
      ? "Simulasi Mini-OCR di browser: gambar 1 angka atau deretan angka (seperti nomor formulir / tahun 2026). Sistem otomatis memisahkan tiap digit dan membacanya real-time."
      : "Gambar satu atau beberapa angka (0–9) berdampingan untuk menguji Custom CNN (Pure NumPy MNIST + Connected-Component Segmentation) secara real-time di browser.";

  return (
    <motion.div
      id="ml-lab"
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.45 }}
      className="li-card p-5 sm:p-6"
    >
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-[#E0DFDC] dark:border-[#38434F]">
        <div>
          <div className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[#0A66C2] dark:text-[#70B5F9] mb-1">
            <span className="w-2 h-2 rounded-full bg-[#057642] animate-pulse" />
            Live Deep Learning &amp; Mini-OCR Lab
          </div>
          <h3 className="text-lg sm:text-xl font-bold text-[#191919] dark:text-white">
            Multi-Digit Custom CNN Classifier (Trained From Scratch)
          </h3>
          <p className="text-xs sm:text-sm text-[#666666] dark:text-zinc-400 mt-1 max-w-2xl">
            {subtitleByRole}
          </p>
        </div>

        {model && (
          <div className="flex flex-wrap gap-2 text-[11px] font-mono-ml shrink-0">
            <span className="px-2.5 py-1 rounded-full bg-[#057642]/12 text-[#057642] dark:text-emerald-400 font-semibold">
              {model.metrics.testAccuracy}% MNIST Acc
            </span>
            <span className="px-2.5 py-1 rounded-full bg-[#F4F2EE] dark:bg-[#293138] border border-[#E0DFDC] dark:border-[#38434F] text-[#191919] dark:text-zinc-200">
              {model.metrics.totalParameters.toLocaleString()} Params
            </span>
          </div>
        )}
      </div>

      {modelError ? (
        <div className="py-10 text-center text-sm text-red-600 dark:text-red-400">
          {modelError}
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 pt-5 items-start">
          {/* Left: Interactive Multi-Digit Canvas */}
          <div className="lg:col-span-5 flex flex-col items-center">
            <div className="relative w-full max-w-[320px] rounded-xl bg-black border-2 border-[#E0DFDC] dark:border-[#38434F] overflow-hidden shadow-inner">
              <canvas
                ref={canvasRef}
                width={CANVAS_WIDTH}
                height={CANVAS_HEIGHT}
                onPointerDown={handlePointerDown}
                onPointerMove={handlePointerMove}
                onPointerUp={handlePointerUp}
                onPointerCancel={handlePointerUp}
                className="w-full aspect-16/10 cursor-crosshair touch-none block"
              />

              {/* Bounding Box Overlay untuk tiap digit terdeteksi */}
              {multiResult &&
                multiResult.digits.map((d, idx) => {
                  const leftPct = (d.box.minX / CANVAS_WIDTH) * 100;
                  const topPct = (d.box.minY / CANVAS_HEIGHT) * 100;
                  const widthPct =
                    ((d.box.maxX - d.box.minX + 1) / CANVAS_WIDTH) * 100;
                  const heightPct =
                    ((d.box.maxY - d.box.minY + 1) / CANVAS_HEIGHT) * 100;
                  const isSelected = idx === selectedDigitIdx;
                  return (
                    <button
                      key={`${idx}-${d.box.minX}`}
                      type="button"
                      onClick={() => setSelectedDigitIdx(idx)}
                      style={{
                        left: `${leftPct}%`,
                        top: `${topPct}%`,
                        width: `${widthPct}%`,
                        height: `${heightPct}%`,
                      }}
                      title={`Digit #${idx + 1}: ${d.inference.prediction} (${d.inference.confidence}%)`}
                      className={`absolute border transition cursor-pointer ${
                        isSelected
                          ? "border-[#0A66C2] bg-[#0A66C2]/10"
                          : "border-emerald-400/50 hover:border-emerald-400"
                      }`}
                    >
                      <span className="absolute -top-4 left-0 px-1 rounded bg-[#0A66C2] text-white text-[9px] font-mono-ml font-bold leading-tight">
                        {d.inference.prediction}
                      </span>
                    </button>
                  );
                })}

              {!hasStroke && (
                <div className="pointer-events-none absolute inset-0 flex items-center justify-center text-xs text-zinc-400 text-center px-6">
                  Gambar 1 angka atau deretan angka (mis. 2026) di sini
                </div>
              )}
            </div>

            <div className="mt-3.5 flex flex-wrap items-center justify-center gap-2 w-full">
              <button
                type="button"
                onClick={predictFromCanvas}
                disabled={!model || !hasStroke}
                className="px-4 py-1.5 rounded-full bg-[#0A66C2] hover:bg-[#004182] disabled:opacity-40 text-white text-xs font-semibold transition cursor-pointer"
              >
                Analyze Canvas
              </button>
              <button
                type="button"
                onClick={clearCanvas}
                className="px-4 py-1.5 rounded-full bg-[#F4F2EE] dark:bg-[#293138] hover:bg-[#E0DFDC] dark:hover:bg-[#38434F] text-[#191919] dark:text-zinc-200 text-xs font-semibold transition cursor-pointer"
              >
                Clear
              </button>
            </div>

            <div className="mt-3 flex flex-wrap items-center justify-center gap-1.5 text-[11px] text-[#666666] dark:text-zinc-400">
              <span>Preset:</span>
              {(["3", "5", "8", "98", "2026"] as const).map((preset) => (
                <button
                  key={preset}
                  type="button"
                  disabled={!model}
                  onClick={() => drawPreset(preset)}
                  className="px-2.5 py-1 rounded-full bg-[#F9FAFB] dark:bg-[#23282E] hover:border-[#0A66C2] border border-[#E0DFDC] dark:border-[#38434F] text-[#191919] dark:text-zinc-200 font-mono-ml transition cursor-pointer"
                >
                  {preset}
                </button>
              ))}
            </div>

            {/* Segmented Digit Tabs */}
            {multiResult && multiResult.digits.length > 0 && (
              <div className="mt-3 w-full max-w-[320px] flex flex-wrap items-center justify-center gap-1.5">
                {multiResult.digits.map((d, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setSelectedDigitIdx(idx)}
                    className={`px-2.5 py-1 rounded-lg text-[11px] font-mono-ml border transition cursor-pointer ${
                      idx === selectedDigitIdx
                        ? "bg-[#EDF3F8] dark:bg-[#232D38] border-[#0A66C2] text-[#0A66C2] dark:text-[#70B5F9] font-bold"
                        : "bg-[#F9FAFB] dark:bg-[#23282E] border-[#E0DFDC] dark:border-[#38434F] text-[#666666] dark:text-zinc-400"
                    }`}
                  >
                    #{idx + 1}: {d.inference.prediction} ({d.inference.confidence}%)
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Middle: Prediction & Softmax Output */}
          <div className="lg:col-span-3 space-y-3.5">
            <div className="p-4 rounded-xl bg-[#F9FAFB] dark:bg-[#23282E] border border-[#E0DFDC] dark:border-[#38434F]">
              <div className="flex items-center justify-between text-[10px] font-mono-ml uppercase tracking-wider text-[#666666] dark:text-zinc-400">
                <span>
                  {multiResult && multiResult.digits.length > 1
                    ? "Multi-Digit OCR Output"
                    : "CNN Prediction"}
                </span>
                {multiResult && <span>{multiResult.totalInferenceMs} ms</span>}
              </div>

              <div className="flex items-baseline justify-between gap-2 mt-1.5">
                <span className="text-3xl sm:text-4xl font-extrabold text-[#191919] dark:text-white tracking-tight font-mono-ml">
                  {multiResult ? multiResult.combinedText : "—"}
                </span>
                {multiResult && (
                  <span className="text-xs font-bold text-[#057642] dark:text-emerald-400">
                    {multiResult.averageConfidence}% avg
                  </span>
                )}
              </div>
            </div>

            <div className="p-4 rounded-xl bg-[#F9FAFB] dark:bg-[#23282E] border border-[#E0DFDC] dark:border-[#38434F] space-y-1.5">
              <div className="flex items-center justify-between text-[10px] font-mono-ml text-[#666666] dark:text-zinc-400 mb-1.5">
                <span>
                  SOFTMAX {activeDigit ? `(DIGIT #${selectedDigitIdx + 1})` : "(0–9)"}
                </span>
              </div>
              {Array.from({ length: 10 }, (_, digit) => {
                const prob = activeDigit
                  ? activeDigit.inference.probabilities[digit]
                  : 0;
                const pct = Math.round(prob * 1000) / 10;
                const isWinner = activeDigit?.inference.prediction === digit;
                return (
                  <div key={digit} className="flex items-center gap-2">
                    <span
                      className={`w-3.5 text-[11px] font-mono-ml text-right ${
                        isWinner
                          ? "text-[#191919] dark:text-white font-bold"
                          : "text-[#666666] dark:text-zinc-400"
                      }`}
                    >
                      {digit}
                    </span>
                    <div className="flex-1 h-1.5 rounded-full bg-[#E0DFDC] dark:bg-[#38434F] overflow-hidden">
                      <div
                        className={`h-full rounded-full transition-all duration-300 ${
                          isWinner ? "bg-[#0A66C2]" : "bg-[#9CA3AF] dark:bg-zinc-600"
                        }`}
                        style={{ width: `${Math.max(2, pct)}%` }}
                      />
                    </div>
                    <span
                      className={`w-11 text-[10px] font-mono-ml text-right ${
                        isWinner
                          ? "text-[#057642] dark:text-emerald-400 font-semibold"
                          : "text-[#666666] dark:text-zinc-400"
                      }`}
                    >
                      {activeDigit ? `${pct.toFixed(1)}%` : "0.0%"}
                    </span>
                  </div>
                );
              })}
            </div>

            {/* Feedback for CNN prediction */}
            {multiResult && (
              <div className="p-3 rounded-xl bg-[#F9FAFB] dark:bg-[#23282E] border border-[#E0DFDC] dark:border-[#38434F] text-xs">
                {cnnFeedbackStatus === "idle" && (
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[#666666] dark:text-zinc-400">
                      Tebakan tepat?
                    </span>
                    <div className="flex gap-1.5">
                      <button
                        type="button"
                        onClick={() => void submitCnnFeedback(true)}
                        className="px-2 py-0.5 rounded-full border border-[#E0DFDC] dark:border-[#38434F] hover:border-[#057642] hover:text-[#057642] cursor-pointer"
                      >
                        ✓ Akurat
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setCorrectedNumber(multiResult.combinedText);
                          setCnnFeedbackStatus("correcting");
                        }}
                        className="px-2 py-0.5 rounded-full border border-[#E0DFDC] dark:border-[#38434F] hover:border-amber-500 hover:text-amber-600 cursor-pointer"
                      >
                        Koreksi
                      </button>
                    </div>
                  </div>
                )}
                {cnnFeedbackStatus === "correcting" && (
                  <div className="flex items-center gap-1.5">
                    <input
                      type="text"
                      value={correctedNumber}
                      onChange={(e) => setCorrectedNumber(e.target.value)}
                      placeholder="Angka benar"
                      className="w-20 px-2 py-1 rounded bg-white dark:bg-[#1B1F23] border border-[#E0DFDC] dark:border-[#38434F] text-xs font-mono-ml"
                    />
                    <button
                      type="button"
                      onClick={() =>
                        void submitCnnFeedback(false, correctedNumber)
                      }
                      className="px-2.5 py-1 rounded-full bg-[#0A66C2] text-white text-[11px] font-semibold cursor-pointer"
                    >
                      Kirim
                    </button>
                  </div>
                )}
                {cnnFeedbackStatus === "sent" && (
                  <span className="text-[#057642] dark:text-emerald-400 font-semibold">
                    ✓ Feedback OCR tercatat!
                  </span>
                )}
              </div>
            )}
          </div>

          {/* Right: 28x28 Normalized Input + Conv2D Layer 1 & Layer 2 Maps */}
          <div className="lg:col-span-4 space-y-3.5">
            <div className="p-4 rounded-xl bg-[#F9FAFB] dark:bg-[#23282E] border border-[#E0DFDC] dark:border-[#38434F]">
              <div className="flex items-center justify-between mb-2.5">
                <span className="text-[10px] font-mono-ml uppercase tracking-wider text-[#666666] dark:text-zinc-400">
                  28×28 Normalized Input
                </span>
                <span className="text-[10px] font-mono-ml text-[#0A66C2] dark:text-[#70B5F9]">
                  Center-of-Mass
                </span>
              </div>
              <div className="w-20 h-20 mx-auto">
                {activeDigit ? (
                  <FeatureMapCanvas
                    data={activeDigit.inference.preprocessed28x28}
                    size={28}
                  />
                ) : (
                  <div className="w-full h-full rounded border border-[#E0DFDC] dark:border-[#38434F] bg-black flex items-center justify-center text-[10px] font-mono-ml text-zinc-500">
                    28×28
                  </div>
                )}
              </div>
            </div>

            <div className="p-4 rounded-xl bg-[#F9FAFB] dark:bg-[#23282E] border border-[#E0DFDC] dark:border-[#38434F]">
              <div className="flex items-center justify-between gap-2 mb-3">
                <span className="text-[10px] font-mono-ml uppercase tracking-wider text-[#666666] dark:text-zinc-400">
                  {activeConvLayer === "conv1"
                    ? "Conv1 (8 × 26×26)"
                    : "Conv2 (12 × 11×11)"}
                </span>
                <div className="inline-flex rounded-full bg-white dark:bg-[#1B1F23] border border-[#E0DFDC] dark:border-[#38434F] p-0.5 text-[10px] font-mono-ml">
                  <button
                    type="button"
                    onClick={() => setActiveConvLayer("conv1")}
                    className={`px-2 py-0.5 rounded-full transition cursor-pointer ${
                      activeConvLayer === "conv1"
                        ? "bg-[#0A66C2] text-white font-semibold"
                        : "text-[#666666] dark:text-zinc-400"
                    }`}
                  >
                    Layer 1
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveConvLayer("conv2")}
                    className={`px-2 py-0.5 rounded-full transition cursor-pointer ${
                      activeConvLayer === "conv2"
                        ? "bg-[#0A66C2] text-white font-semibold"
                        : "text-[#666666] dark:text-zinc-400"
                    }`}
                  >
                    Layer 2
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-4 gap-2">
                {Array.from(
                  { length: activeConvLayer === "conv1" ? 8 : 12 },
                  (_, idx) => (
                    <div key={`${activeConvLayer}-${idx}`} className="aspect-square">
                      {activeDigit ? (
                        <FeatureMapCanvas
                          data={
                            activeConvLayer === "conv1"
                              ? activeDigit.inference.conv1Maps[idx]
                              : activeDigit.inference.conv2Maps[idx]
                          }
                          size={activeConvLayer === "conv1" ? 26 : 11}
                          accentColor
                        />
                      ) : (
                        <div className="w-full h-full rounded border border-[#E0DFDC] dark:border-[#38434F] bg-black/90 flex items-center justify-center text-[9px] font-mono-ml text-zinc-600">
                          F{idx + 1}
                        </div>
                      )}
                    </div>
                  ),
                )}
              </div>
            </div>

            {model && (
              <div className="p-3 rounded-xl bg-[#EDF3F8] dark:bg-[#232A31] border border-[#D4E3F1] dark:border-[#38434F] text-[10px] font-mono-ml text-[#4B5563] dark:text-zinc-300 leading-relaxed">
                <span className="text-[#191919] dark:text-white font-bold block mb-0.5">
                  Architecture Pipeline:
                </span>
                {model.architecture}
              </div>
            )}
          </div>
        </div>
      )}
    </motion.div>
  );
}
