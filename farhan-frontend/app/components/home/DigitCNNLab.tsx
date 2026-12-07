"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import {
  CnnInferenceResult,
  CnnModelPayload,
  preprocessCanvasTo28x28,
  runCnnInference,
} from "@/lib/ml/cnnInference";

const CANVAS_SIZE = 224;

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
        img.data[px] = v;
        img.data[px + 1] = Math.round(v * 0.25);
        img.data[px + 2] = Math.round(v * 0.28);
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
      className="w-full h-full rounded border border-zinc-800 bg-black [image-rendering:pixelated]"
    />
  );
}

export default function DigitCNNLab() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const isDrawingRef = useRef(false);
  const lastPointRef = useRef<{ x: number; y: number } | null>(null);

  const [model, setModel] = useState<CnnModelPayload | null>(null);
  const [modelError, setModelError] = useState<string | null>(null);
  const [hasStroke, setHasStroke] = useState(false);
  const [result, setResult] = useState<CnnInferenceResult | null>(null);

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
    ctx.fillRect(0, 0, CANVAS_SIZE, CANVAS_SIZE);
    setHasStroke(false);
    setResult(null);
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

    const imageData = ctx.getImageData(0, 0, CANVAS_SIZE, CANVAS_SIZE);
    const grayscale = new Float32Array(CANVAS_SIZE * CANVAS_SIZE);
    for (let i = 0; i < grayscale.length; i++) {
      grayscale[i] = imageData.data[i * 4] / 255.0;
    }

    const input28 = preprocessCanvasTo28x28(grayscale, CANVAS_SIZE, CANVAS_SIZE);
    if (!input28) {
      setResult(null);
      return;
    }

    const inference = runCnnInference(input28, model);
    setResult(inference);
  }, [model]);

  const getPointerPos = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return { x: 0, y: 0 };
    const rect = canvas.getBoundingClientRect();
    return {
      x: ((e.clientX - rect.left) / rect.width) * CANVAS_SIZE,
      y: ((e.clientY - rect.top) / rect.height) * CANVAS_SIZE,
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
      ctx.arc(pos.x, pos.y, 9, 0, Math.PI * 2);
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
    ctx.lineWidth = 18;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.beginPath();
    ctx.moveTo(prev.x, prev.y);
    ctx.lineTo(pos.x, pos.y);
    ctx.stroke();

    lastPointRef.current = pos;
    setHasStroke(true);
  };

  const handlePointerUp = () => {
    if (!isDrawingRef.current) return;
    isDrawingRef.current = false;
    lastPointRef.current = null;
    predictFromCanvas();
  };

  const drawPresetDigit = (digit: 3 | 5 | 8) => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!ctx) return;

    ctx.fillStyle = "#000000";
    ctx.fillRect(0, 0, CANVAS_SIZE, CANVAS_SIZE);
    ctx.strokeStyle = "#ffffff";
    ctx.lineWidth = 18;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.beginPath();

    if (digit === 3) {
      ctx.moveTo(74, 54);
      ctx.bezierCurveTo(148, 44, 160, 102, 102, 110);
      ctx.bezierCurveTo(164, 116, 158, 180, 72, 172);
    } else if (digit === 5) {
      ctx.moveTo(150, 50);
      ctx.lineTo(78, 50);
      ctx.lineTo(72, 106);
      ctx.bezierCurveTo(148, 92, 160, 174, 72, 174);
    } else {
      ctx.arc(112, 78, 34, 0, Math.PI * 2);
      ctx.moveTo(148, 144);
      ctx.arc(112, 144, 38, 0, Math.PI * 2);
    }

    ctx.stroke();
    setHasStroke(true);
    predictFromCanvas();
  };

  return (
    <motion.div
      id="ml-lab"
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.55 }}
      className="mt-14 rounded-xl bg-linear-to-br from-[#191919] via-[#141414] to-[#1e1012] border border-zinc-800 p-6 sm:p-8 shadow-2xl"
    >
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-6 border-b border-zinc-800/80">
        <div>
          <div className="inline-flex items-center gap-2 px-2.5 py-0.5 rounded bg-[#E50914]/15 border border-[#E50914]/40 mb-2">
            <span className="w-2 h-2 rounded-full bg-[#E50914] animate-pulse" />
            <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-[#E50914]">
              LIVE DEEP LEARNING LAB
            </span>
          </div>
          <h3 className="font-bebas text-3xl sm:text-4xl text-white tracking-wide">
            Custom CNN Digit Classifier (Trained From Scratch)
          </h3>
          <p className="text-xs sm:text-sm text-zinc-400 mt-1 max-w-2xl">
            Gambar angka <strong className="text-zinc-200">0–9</strong> di
            kanvas untuk menguji Convolutional Neural Network yang dirancang dan
            dilatih dari nol dengan NumPy pada dataset MNIST, lalu dijalankan
            real-time di browser Anda.
          </p>
        </div>

        {model && (
          <div className="flex flex-wrap gap-2 text-[11px] font-mono">
            <span className="px-2.5 py-1 rounded bg-black/70 border border-zinc-800 text-[#46d369]">
              MNIST Test Acc: {model.metrics.testAccuracy}%
            </span>
            <span className="px-2.5 py-1 rounded bg-black/70 border border-zinc-800 text-zinc-300">
              {model.metrics.totalParameters.toLocaleString()} Params
            </span>
          </div>
        )}
      </div>

      {modelError ? (
        <div className="py-10 text-center text-sm text-red-400">
          {modelError}
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pt-6 items-start">
          {/* Left: Interactive Canvas */}
          <div className="lg:col-span-4 flex flex-col items-center">
            <div className="relative p-2 rounded-xl bg-zinc-950 border border-zinc-700 shadow-inner">
              <canvas
                ref={canvasRef}
                width={CANVAS_SIZE}
                height={CANVAS_SIZE}
                onPointerDown={handlePointerDown}
                onPointerMove={handlePointerMove}
                onPointerUp={handlePointerUp}
                onPointerCancel={handlePointerUp}
                className="w-56 h-56 rounded-lg cursor-crosshair touch-none bg-black"
              />
              {!hasStroke && (
                <div className="pointer-events-none absolute inset-0 flex items-center justify-center text-xs text-zinc-500 text-center px-6">
                  Gambar angka 0–9 di sini
                </div>
              )}
            </div>

            <div className="mt-4 flex flex-wrap items-center justify-center gap-2 w-full">
              <button
                type="button"
                onClick={predictFromCanvas}
                disabled={!model || !hasStroke}
                className="px-4 py-2 rounded bg-[#E50914] hover:bg-[#f6121d] disabled:opacity-40 text-white text-xs font-bold transition cursor-pointer"
              >
                Predict Digit
              </button>
              <button
                type="button"
                onClick={clearCanvas}
                className="px-4 py-2 rounded bg-zinc-900 hover:bg-zinc-800 border border-zinc-700 text-zinc-200 text-xs font-semibold transition cursor-pointer"
              >
                Clear
              </button>
            </div>

            <div className="mt-3 flex items-center gap-2 text-[11px] text-zinc-500">
              <span>Quick test:</span>
              {([3, 5, 8] as const).map((d) => (
                <button
                  key={d}
                  type="button"
                  disabled={!model}
                  onClick={() => drawPresetDigit(d)}
                  className="px-2.5 py-1 rounded bg-zinc-900 hover:bg-zinc-800 border border-zinc-700 text-zinc-300 font-mono transition cursor-pointer"
                >
                  Draw {d}
                </button>
              ))}
            </div>
          </div>

          {/* Middle: Prediction & Probability Distribution */}
          <div className="lg:col-span-4 space-y-4">
            <div className="p-4 rounded-lg bg-black/60 border border-zinc-800 flex items-center justify-between">
              <div>
                <span className="text-[11px] font-mono uppercase tracking-wider text-zinc-500 block">
                  CNN Prediction
                </span>
                <div className="flex items-baseline gap-3 mt-1">
                  <span className="font-bebas text-6xl text-white leading-none">
                    {result ? result.prediction : "—"}
                  </span>
                  {result && (
                    <span className="text-sm font-bold text-[#46d369]">
                      {result.confidence}% confident
                    </span>
                  )}
                </div>
              </div>
              {result && (
                <div className="text-right font-mono text-[11px] text-zinc-400">
                  <div>{result.inferenceMs} ms</div>
                  <div className="text-zinc-500">browser CPU</div>
                </div>
              )}
            </div>

            <div className="p-4 rounded-lg bg-black/60 border border-zinc-800 space-y-2">
              <div className="flex items-center justify-between text-[11px] font-mono text-zinc-400 mb-2">
                <span>SOFTMAX OUTPUT (CLASSES 0–9)</span>
              </div>
              {Array.from({ length: 10 }, (_, digit) => {
                const prob = result ? result.probabilities[digit] : 0;
                const pct = Math.round(prob * 1000) / 10;
                const isWinner = result?.prediction === digit;
                return (
                  <div key={digit} className="flex items-center gap-2.5">
                    <span
                      className={`w-4 text-xs font-mono text-right ${
                        isWinner ? "text-white font-bold" : "text-zinc-500"
                      }`}
                    >
                      {digit}
                    </span>
                    <div className="flex-1 h-2 rounded-full bg-zinc-900 overflow-hidden">
                      <div
                        className={`h-full rounded-full transition-all duration-300 ${
                          isWinner ? "bg-[#E50914]" : "bg-zinc-600"
                        }`}
                        style={{ width: `${Math.max(2, pct)}%` }}
                      />
                    </div>
                    <span
                      className={`w-12 text-[11px] font-mono text-right ${
                        isWinner ? "text-[#46d369]" : "text-zinc-500"
                      }`}
                    >
                      {result ? `${pct.toFixed(1)}%` : "0.0%"}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right: Live Feature Maps Visualization */}
          <div className="lg:col-span-4 space-y-4">
            <div className="p-4 rounded-lg bg-black/60 border border-zinc-800">
              <div className="flex items-center justify-between mb-3">
                <span className="text-[11px] font-mono uppercase tracking-wider text-zinc-400">
                  28×28 Normalized Input
                </span>
                <span className="text-[10px] font-mono text-zinc-500">
                  Center-of-Mass
                </span>
              </div>
              <div className="w-20 h-20 mx-auto">
                {result ? (
                  <FeatureMapCanvas data={result.preprocessed28x28} size={28} />
                ) : (
                  <div className="w-full h-full rounded border border-zinc-800 bg-zinc-950 flex items-center justify-center text-[10px] font-mono text-zinc-600">
                    28×28
                  </div>
                )}
              </div>
            </div>

            <div className="p-4 rounded-lg bg-black/60 border border-zinc-800">
              <div className="flex items-center justify-between mb-3">
                <span className="text-[11px] font-mono uppercase tracking-wider text-zinc-400">
                  Conv2D Layer 1 Activations
                </span>
                <span className="text-[10px] font-mono text-zinc-500">
                  8 Filters (26×26)
                </span>
              </div>
              <div className="grid grid-cols-4 gap-2">
                {Array.from({ length: 8 }, (_, idx) => (
                  <div key={idx} className="aspect-square">
                    {result ? (
                      <FeatureMapCanvas
                        data={result.conv1Maps[idx]}
                        size={26}
                        accentColor
                      />
                    ) : (
                      <div className="w-full h-full rounded border border-zinc-800 bg-zinc-950 flex items-center justify-center text-[9px] font-mono text-zinc-700">
                        F{idx + 1}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {model && (
              <div className="p-3 rounded-lg bg-zinc-950/80 border border-zinc-800/80 text-[11px] font-mono text-zinc-400 leading-relaxed">
                <span className="text-zinc-200 font-semibold block mb-1">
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
