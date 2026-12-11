"use client";

import { useCallback, useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ViewerProfile, VIEWER_PROFILES } from "./ProfileIntro";
import type {
  AIRecommendationResult,
  IntentClass,
} from "@/lib/ml/intentInference";
import { sendMLFeedback } from "@/lib/ml/feedbackClient";

interface AIRecommendationProps {
  viewer: ViewerProfile;
  onSelectViewer: (profile: ViewerProfile) => void;
  onPrefillContact: (draftText: string, sourceLabel: string) => void;
  externalQuery?: { text: string; key: number } | null;
  onFeedbackRecorded?: () => void;
}

interface PresetPick {
  match: string;
  tag: string;
  title: string;
  desc: string;
  href: string;
}

const INTENT_OPTIONS: { id: IntentClass; label: string }[] = [
  { id: "govtech", label: "GovTech & Sistem Internal" },
  { id: "corporate_web", label: "Website Korporat & Bisnis" },
  { id: "backend_api", label: "Backend API & Database" },
  { id: "frontend_ui", label: "Frontend UI & Next.js" },
  { id: "ml_ai", label: "Custom ML / Deep Learning" },
  { id: "hiring_availability", label: "Rekrutmen, CV & Jadwal" },
  { id: "pricing_timeline", label: "Biaya, Timeline & Scope" },
  { id: "fullstack_general", label: "Full-Stack & Profil Umum" },
];

const PROFILE_PICKS: Record<
  ViewerProfile["id"],
  { subtitle: string; prompts: string[]; picks: PresetPick[] }
> = {
  recruiter: {
    subtitle: "Dikurasi otomatis untuk Tim HR, Tech Lead & Hiring Manager",
    prompts: [
      "Apakah bersedia full-time WFO Jakarta atau remote?",
      "Kuat di Backend API & Database MySQL/Laravel?",
      "Ceritakan pengalaman di KP2MI dan Kemendagri",
    ],
    picks: [
      {
        match: "99% Match",
        tag: "REAL-WORLD TRACK",
        title: "GovTech & Corporate Experience",
        desc: "Teruji menangani sistem internal KP2MI, magang di Kemendagri, hingga rilis publik PT Riga Maju Bersama.",
        href: "#portfolio",
      },
      {
        match: "98% Match",
        tag: "ACADEMIC & BOOTCAMP",
        title: "S1 TI (GPA 3.58) + Dicoding MERN",
        desc: "Kombinasi fondasi akademik kuat dan spesialisasi Backend/Full-Stack modern dari program DBS Foundation.",
        href: "#tentang",
      },
      {
        match: "97% Match",
        tag: "VERIFIED SKILLS",
        title: "4 Sertifikasi Industri Relevan",
        desc: "Tersertifikasi oleh Dicoding Indonesia, IDCamp, Zahir International (Basis Data), dan BSI.",
        href: "#certif",
      },
    ],
  },
  client: {
    subtitle: "Dikurasi otomatis untuk Pemilik Bisnis, Agensi & Instansi",
    prompts: [
      "Mau buat website company profile profesional seperti 1ADS",
      "Berapa estimasi biaya dan waktu pengerjaan website?",
      "Butuh sistem web internal kantor dengan NDA",
    ],
    picks: [
      {
        match: "99% Match",
        tag: "LIVE CASE STUDY",
        title: "1ADS — PT Riga Maju Bersama",
        desc: "Lihat langsung kualitas desain modern, kecepatan akses, dan struktur komersial pada situs klien aktif.",
        href: "#portfolio",
      },
      {
        match: "99% Match",
        tag: "TRUSTED PARTNER",
        title: "Dipercaya Swasta & Kementerian",
        desc: "Berpengalaman menjaga standar profesionalisme maupun kerahasiaan data (NDA) untuk instansi seperti KP2MI.",
        href: "#clients",
      },
      {
        match: "98% Match",
        tag: "DIRECT ACCESS",
        title: "Konsultasi Langsung & Estimasi Jelas",
        desc: "Komunikasi transparan dari tahap brief, desain UI/UX, pengembangan backend, hingga website tayang.",
        href: "#kontak",
      },
    ],
  },
  developer: {
    subtitle: "Dikurasi otomatis untuk Sesama Engineer & Kolaborator Teknis",
    prompts: [
      "Bagaimana cara kerja Custom CNN dan NLP Pure NumPy di sini?",
      "Bagaimana arsitektur Next.js App Router & TypeScript?",
      "Bagaimana struktur RESTful API di Node.js & Laravel?",
    ],
    picks: [
      {
        match: "99% Match",
        tag: "CUSTOM ML / DL",
        title: "Neural Network & Multi-Digit CNN",
        desc: "Model NLP MLP (Word+Char4) & CNN MNIST (98.45% acc) dilatih dari nol tanpa API eksternal.",
        href: "#ml-lab",
      },
      {
        match: "98% Match",
        tag: "MODERN FRONTEND",
        title: "Next.js App Router + TypeScript",
        desc: "Implementasi UI LinkedIn-style responsif, canvas interaktif real-time, dan komponen modular.",
        href: "#portfolio",
      },
      {
        match: "97% Match",
        tag: "BACKEND ARCHITECTURE",
        title: "MERN Stack, Laravel & Relational DB",
        desc: "Perancangan RESTful API end-to-end, Firebase Firestore, autentikasi peran, serta MongoDB & MySQL.",
        href: "#tentang",
      },
    ],
  },
};

function buildOfflineFallback(
  query: string,
  role: ViewerProfile["id"],
): AIRecommendationResult {
  const q = query.trim();
  return {
    matchScore: 86,
    badge: "FALLBACK MATCH",
    headline: "Siap Membantu Kebutuhan Web & Engineering Anda",
    summary:
      "Server inferensi sementara tidak terjangkau; menampilkan ringkasan sesuai profil pengunjung Anda.",
    highlights: [
      { title: "Featured Releases", tag: "Portfolio", href: "#portfolio" },
      { title: "Experience & Education", tag: "Track Record", href: "#tentang" },
      { title: "Direct Inquiry", tag: "Contact", href: "#kontak" },
    ],
    ctaText: "Lanjut ke Form Pesan",
    ctaHref: "#kontak",
    prefillMessage: `Halo Farhan, saya ingin bertanya mengenai: "${q}"`,
    source: "custom-mlp",
    mlTelemetry: {
      predictedIntent:
        role === "client"
          ? "corporate_web"
          : role === "developer"
            ? "ml_ai"
            : "fullstack_general",
      viewerRole: role,
      confidence: 60.0,
      matchedTokens: [],
      matchedEntities: [],
      probabilities: INTENT_OPTIONS.map((opt, idx) => ({
        intent: opt.id,
        label: opt.label,
        probability: idx === 0 ? 0.6 : 0.4 / (INTENT_OPTIONS.length - 1),
      })),
      architecture: "Offline Fallback",
      cvAccuracy: 89.75,
      totalParameters: 115088,
    },
  };
}

export default function AIRecommendation({
  viewer,
  onSelectViewer,
  onPrefillContact,
  externalQuery,
  onFeedbackRecorded,
}: AIRecommendationProps) {
  const [query, setQuery] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [aiResult, setAiResult] = useState<AIRecommendationResult | null>(null);
  const [showAllProbs, setShowAllProbs] = useState(false);
  const [feedbackState, setFeedbackState] = useState<
    "idle" | "helpful" | "correcting" | "submitted"
  >("idle");
  const [correctedLabel, setCorrectedLabel] = useState<IntentClass>("fullstack_general");

  const activeConfig = PROFILE_PICKS[viewer.id] ?? PROFILE_PICKS.recruiter;

  const triggerRecommendation = useCallback(
    async (customQuery: string) => {
      const finalQuery = customQuery.trim();
      if (!finalQuery) return;

      setIsLoading(true);
      setFeedbackState("idle");
      setShowAllProbs(false);
      try {
        const res = await fetch("/api/recomendation", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            query: finalQuery,
            viewerRole: viewer.id,
          }),
        });

        if (!res.ok) {
          setAiResult(buildOfflineFallback(finalQuery, viewer.id));
          return;
        }

        const data = (await res.json()) as AIRecommendationResult;
        setAiResult(data);
        setCorrectedLabel(data.mlTelemetry.predictedIntent);
      } catch {
        setAiResult(buildOfflineFallback(finalQuery, viewer.id));
      } finally {
        setIsLoading(false);
      }
    },
    [viewer.id],
  );

  // Terima query dari Search Bar di Navbar LinkedIn
  useEffect(() => {
    if (externalQuery?.text) {
      setQuery(externalQuery.text);
      void triggerRecommendation(externalQuery.text);
    }
  }, [externalQuery?.key, externalQuery?.text, triggerRecommendation]);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    void triggerRecommendation(query);
  };

  const handleCtaClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (!aiResult) return;
    if (aiResult.ctaHref === "#kontak") {
      e.preventDefault();
      onPrefillContact(aiResult.prefillMessage, `AI Match (${aiResult.badge})`);
      void sendMLFeedback({
        type: "recommendation_click",
        viewerRole: viewer.id,
        query,
        predictedIntent: aiResult.mlTelemetry.predictedIntent,
        confidence: aiResult.mlTelemetry.confidence,
        metadata: { action: "prefill_contact_cta" },
      });
      document.getElementById("kontak")?.scrollIntoView({ behavior: "smooth" });
    }
  };

  const handleIntentFeedback = async (
    helpful: boolean,
    correction?: IntentClass,
  ) => {
    if (!aiResult) return;
    setFeedbackState(helpful ? "helpful" : "submitted");
    await sendMLFeedback({
      type: "intent_feedback",
      viewerRole: viewer.id,
      query,
      predictedIntent: aiResult.mlTelemetry.predictedIntent,
      helpful,
      correctedLabel: correction ?? null,
      confidence: aiResult.mlTelemetry.confidence,
      metadata: { matchedEntities: aiResult.mlTelemetry.matchedEntities },
    });
    onFeedbackRecorded?.();
  };

  const visibleProbs = aiResult
    ? showAllProbs
      ? aiResult.mlTelemetry.probabilities
      : aiResult.mlTelemetry.probabilities.slice(0, 4)
    : [];

  return (
    <section id="ai-matcher" className="w-full space-y-5">
      {/* Card 1: Top Picks For Viewer */}
      <div className="li-card p-5 sm:p-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-[#E0DFDC] dark:border-[#38434F]">
          <div>
            <div className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[#0A66C2] dark:text-[#70B5F9] mb-1">
              <span className="w-2 h-2 rounded-full bg-[#057642] animate-pulse" />
              Curated For Your Profile
            </div>
            <h2 className="text-lg sm:text-xl font-bold text-[#191919] dark:text-white">
              Top Highlights for {viewer.name}
            </h2>
            <p className="text-xs text-[#666666] dark:text-zinc-400 mt-0.5">
              {activeConfig.subtitle}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            {VIEWER_PROFILES.map((p) => {
              const active = p.id === viewer.id;
              return (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => {
                    onSelectViewer(p);
                    setAiResult(null);
                  }}
                  className={`px-3 py-1 rounded-full text-xs font-semibold transition cursor-pointer ${
                    active
                      ? "bg-[#0A66C2] text-white"
                      : "bg-[#F4F2EE] dark:bg-[#293138] text-[#666666] dark:text-zinc-300 hover:text-[#191919] dark:hover:text-white"
                  }`}
                >
                  {p.name.split(" ")[0]}
                </button>
              );
            })}
          </div>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={viewer.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25 }}
            className="grid grid-cols-1 md:grid-cols-3 gap-3.5 mt-4"
          >
            {activeConfig.picks.map((pick, idx) => (
              <a
                key={pick.title}
                href={pick.href}
                onClick={() => {
                  void sendMLFeedback({
                    type: "recommendation_click",
                    viewerRole: viewer.id,
                    metadata: { pickTitle: pick.title, href: pick.href },
                  });
                }}
                className="group flex flex-col justify-between rounded-xl border border-[#E0DFDC] dark:border-[#38434F] bg-[#F9FAFB] dark:bg-[#23282E] hover:border-[#0A66C2] dark:hover:border-[#70B5F9] p-4 transition-all"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span className="text-[11px] font-bold text-[#057642] dark:text-emerald-400">
                      {pick.match}
                    </span>
                    <span className="text-[10px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded-full bg-white dark:bg-[#1B1F23] border border-[#E0DFDC] dark:border-[#38434F] text-[#666666] dark:text-zinc-300">
                      #{idx + 1} {pick.tag}
                    </span>
                  </div>
                  <h3 className="text-sm font-bold text-[#191919] dark:text-white group-hover:text-[#0A66C2] dark:group-hover:text-[#70B5F9] transition-colors">
                    {pick.title}
                  </h3>
                  <p className="text-xs text-[#666666] dark:text-zinc-400 mt-1.5 leading-relaxed">
                    {pick.desc}
                  </p>
                </div>

                <div className="mt-3 pt-2.5 border-t border-[#E0DFDC] dark:border-[#38434F] flex items-center justify-between text-xs font-semibold text-[#0A66C2] dark:text-[#70B5F9]">
                  <span>Lihat Bagian</span>
                  <span className="group-hover:translate-x-1 transition-transform">
                    →
                  </span>
                </div>
              </a>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Card 2: Interactive Custom NLP Neural Matcher */}
      <div className="li-card p-5 sm:p-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
          <div>
            <h3 className="text-base sm:text-lg font-bold text-[#191919] dark:text-white flex items-center gap-2">
              <span className="inline-flex items-center justify-center w-6 h-6 rounded-md bg-[#0A66C2]/12 text-[#0A66C2] dark:text-[#70B5F9] text-xs font-bold">
                AI
              </span>
              Ask Farhan Neural Matcher
            </h3>
            <p className="text-xs text-[#666666] dark:text-zinc-400 mt-0.5">
              Custom MLP v2 (Word + Char 4-gram TF-IDF • 8 Intents • Role-Aware)
              dilatih dari nol dengan Pure NumPy.
            </p>
          </div>
          <span className="self-start sm:self-center text-[11px] font-mono-ml px-2.5 py-1 rounded-full bg-[#EDF3F8] dark:bg-[#293138] text-[#0A66C2] dark:text-[#70B5F9] font-semibold">
            89.75% 5-Fold CV • In-House DL
          </span>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-2.5">
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Tanyakan kebutuhan Anda: mis. 'cari backend Laravel', 'estimasi web company profile', 'cara kerja CNN'..."
            className="flex-1 h-11 px-4 rounded-full bg-[#F4F2EE] dark:bg-[#293138] border border-[#E0DFDC] dark:border-[#38434F] focus:border-[#0A66C2] dark:focus:border-[#70B5F9] text-sm text-[#191919] dark:text-white placeholder:text-[#666666] dark:placeholder:text-zinc-400 focus:outline-none transition"
          />
          <button
            type="submit"
            disabled={isLoading || !query.trim()}
            className="h-11 px-6 rounded-full bg-[#0A66C2] hover:bg-[#004182] disabled:opacity-50 disabled:cursor-not-allowed text-white font-semibold text-sm transition shrink-0 cursor-pointer"
          >
            {isLoading ? "Analyzing..." : "Analyze Match"}
          </button>
        </form>

        {/* Quick Prompt Chips */}
        <div className="mt-3.5 flex flex-wrap items-center gap-2">
          <span className="text-[11px] font-medium text-[#666666] dark:text-zinc-400">
            Saran cepat:
          </span>
          {activeConfig.prompts.map((sample) => (
            <button
              key={sample}
              type="button"
              onClick={() => {
                setQuery(sample);
                void triggerRecommendation(sample);
              }}
              className="text-xs px-3 py-1 rounded-full bg-[#F4F2EE] dark:bg-[#293138] hover:bg-[#EDF3F8] dark:hover:bg-[#323C46] border border-[#E0DFDC] dark:border-[#38434F] hover:border-[#0A66C2] text-[#191919] dark:text-zinc-200 transition cursor-pointer"
            >
              &ldquo;{sample}&rdquo;
            </button>
          ))}
        </div>

        {/* Result Panel */}
        <AnimatePresence mode="wait">
          {aiResult && (
            <motion.div
              key={aiResult.headline + query}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.3 }}
              className="mt-5 pt-5 border-t border-[#E0DFDC] dark:border-[#38434F]"
            >
              <div className="flex flex-wrap items-center gap-2 mb-2">
                <span className="px-2.5 py-0.5 rounded-full bg-[#057642]/12 text-[#057642] dark:text-emerald-400 text-xs font-bold">
                  {aiResult.matchScore}% Match
                </span>
                <span className="px-2.5 py-0.5 rounded-full bg-[#0A66C2] text-white text-[10px] font-bold uppercase tracking-wider">
                  {aiResult.badge}
                </span>
                <span className="text-[11px] text-[#666666] dark:text-zinc-400 font-mono-ml sm:ml-auto">
                  {aiResult.mlTelemetry.confidence}% conf •{" "}
                  {aiResult.mlTelemetry.cvAccuracy}% CV •{" "}
                  {viewer.name.split(" ")[0]} mode
                </span>
              </div>

              <h4 className="text-lg font-bold text-[#191919] dark:text-white mt-1.5">
                {aiResult.headline}
              </h4>
              <p className="text-sm text-[#4B5563] dark:text-zinc-300 mt-1.5 leading-relaxed">
                {aiResult.summary}
              </p>

              {/* Softmax 8-Class Telemetry + Entities + TF-IDF Features */}
              <div className="mt-4 p-4 rounded-xl bg-[#F9FAFB] dark:bg-[#23282E] border border-[#E0DFDC] dark:border-[#38434F] space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-mono-ml uppercase tracking-wider text-[#666666] dark:text-zinc-400">
                    Softmax Intent Probabilities ({aiResult.mlTelemetry.probabilities.length} Classes)
                  </span>
                  <button
                    type="button"
                    onClick={() => setShowAllProbs((prev) => !prev)}
                    className="text-[11px] font-semibold text-[#0A66C2] dark:text-[#70B5F9] hover:underline cursor-pointer"
                  >
                    {showAllProbs ? "Tampilkan Top 4" : "Lihat Semua 8 Kelas"}
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-5 gap-y-2.5">
                  {visibleProbs.map((p) => {
                    const pct = Math.round(p.probability * 100);
                    const isTop =
                      p.intent === aiResult.mlTelemetry.predictedIntent;
                    return (
                      <div key={p.intent} className="space-y-1">
                        <div className="flex items-center justify-between text-xs">
                          <span
                            className={
                              isTop
                                ? "text-[#191919] dark:text-white font-semibold truncate"
                                : "text-[#666666] dark:text-zinc-400 truncate"
                            }
                          >
                            {p.label}
                          </span>
                          <span
                            className={`font-mono-ml ${
                              isTop
                                ? "text-[#057642] dark:text-emerald-400 font-bold"
                                : "text-[#666666] dark:text-zinc-400"
                            }`}
                          >
                            {pct}%
                          </span>
                        </div>
                        <div className="h-1.5 rounded-full bg-[#E0DFDC] dark:bg-[#38434F] overflow-hidden">
                          <div
                            className={`h-full rounded-full transition-all duration-500 ${
                              isTop ? "bg-[#0A66C2]" : "bg-[#9CA3AF] dark:bg-zinc-600"
                            }`}
                            style={{ width: `${Math.max(4, pct)}%` }}
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>

                {(aiResult.mlTelemetry.matchedEntities.length > 0 ||
                  aiResult.mlTelemetry.matchedTokens.length > 0) && (
                  <div className="flex flex-wrap items-center gap-1.5 pt-2.5 border-t border-[#E0DFDC] dark:border-[#38434F]">
                    {aiResult.mlTelemetry.matchedEntities.map((ent) => (
                      <span
                        key={ent}
                        className="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-[#EDF3F8] dark:bg-[#2C3A47] text-[#0A66C2] dark:text-[#70B5F9]"
                      >
                        ✦ {ent}
                      </span>
                    ))}
                    {aiResult.mlTelemetry.matchedTokens.map((tok) => (
                      <span
                        key={tok}
                        className="text-[11px] font-mono-ml px-2 py-0.5 rounded bg-white dark:bg-[#1B1F23] border border-[#E0DFDC] dark:border-[#38434F] text-[#666666] dark:text-zinc-300"
                      >
                        {tok}
                      </span>
                    ))}
                  </div>
                )}
              </div>

              {/* Relevant Jump Highlights */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mt-4">
                {aiResult.highlights.map((item, i) => (
                  <a
                    key={i}
                    href={item.href}
                    className="flex items-center justify-between p-3 rounded-xl bg-white dark:bg-[#1B1F23] hover:bg-[#EDF3F8] dark:hover:bg-[#232D38] border border-[#E0DFDC] dark:border-[#38434F] hover:border-[#0A66C2] transition"
                  >
                    <div className="min-w-0 pr-2">
                      <span className="block text-[10px] text-[#0A66C2] dark:text-[#70B5F9] font-bold uppercase tracking-wider">
                        {item.tag}
                      </span>
                      <span className="text-xs font-semibold text-[#191919] dark:text-white truncate block">
                        {item.title}
                      </span>
                    </div>
                    <span className="text-[#0A66C2] dark:text-[#70B5F9] text-sm shrink-0">
                      →
                    </span>
                  </a>
                ))}
              </div>

              {/* Action CTA + Feedback Loop */}
              <div className="mt-5 pt-4 border-t border-[#E0DFDC] dark:border-[#38434F] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex flex-wrap items-center gap-2.5">
                  <a
                    href={aiResult.ctaHref}
                    onClick={handleCtaClick}
                    className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-[#0A66C2] hover:bg-[#004182] text-white text-xs sm:text-sm font-semibold transition shadow-xs cursor-pointer"
                  >
                    {aiResult.ctaText}
                  </a>
                  {aiResult.secondaryCta && (
                    <a
                      href={aiResult.secondaryCta.href}
                      onClick={(e) => {
                        if (aiResult.secondaryCta?.href === "#kontak") {
                          e.preventDefault();
                          onPrefillContact(
                            aiResult.prefillMessage,
                            `AI Match (${aiResult.badge})`,
                          );
                          document
                            .getElementById("kontak")
                            ?.scrollIntoView({ behavior: "smooth" });
                        }
                      }}
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-[#0A66C2] text-[#0A66C2] dark:text-[#70B5F9] hover:bg-[#0A66C2]/8 text-xs sm:text-sm font-semibold transition"
                    >
                      {aiResult.secondaryCta.text}
                    </a>
                  )}
                </div>

                {/* Feedback Loop UI */}
                <div className="flex flex-wrap items-center gap-2 text-xs">
                  {feedbackState === "idle" && (
                    <>
                      <span className="text-[#666666] dark:text-zinc-400">
                        Sesuai?
                      </span>
                      <button
                        type="button"
                        onClick={() => void handleIntentFeedback(true)}
                        className="px-2.5 py-1 rounded-full border border-[#E0DFDC] dark:border-[#38434F] hover:border-[#057642] hover:text-[#057642] transition cursor-pointer"
                      >
                        👍 Ya
                      </button>
                      <button
                        type="button"
                        onClick={() => setFeedbackState("correcting")}
                        className="px-2.5 py-1 rounded-full border border-[#E0DFDC] dark:border-[#38434F] hover:border-amber-500 hover:text-amber-600 transition cursor-pointer"
                      >
                        👎 Koreksi
                      </button>
                    </>
                  )}
                  {feedbackState === "correcting" && (
                    <div className="flex flex-wrap items-center gap-1.5">
                      <select
                        value={correctedLabel}
                        onChange={(e) =>
                          setCorrectedLabel(e.target.value as IntentClass)
                        }
                        className="text-xs px-2 py-1 rounded-lg bg-[#F4F2EE] dark:bg-[#293138] border border-[#E0DFDC] dark:border-[#38434F] text-[#191919] dark:text-white"
                      >
                        {INTENT_OPTIONS.map((opt) => (
                          <option key={opt.id} value={opt.id}>
                            {opt.label}
                          </option>
                        ))}
                      </select>
                      <button
                        type="button"
                        onClick={() =>
                          void handleIntentFeedback(false, correctedLabel)
                        }
                        className="px-2.5 py-1 rounded-full bg-[#0A66C2] text-white font-semibold cursor-pointer"
                      >
                        Simpan
                      </button>
                    </div>
                  )}
                  {(feedbackState === "helpful" ||
                    feedbackState === "submitted") && (
                    <span className="text-[#057642] dark:text-emerald-400 font-semibold">
                      ✓ Terima kasih! Feedback disimpan untuk re-training.
                    </span>
                  )}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
