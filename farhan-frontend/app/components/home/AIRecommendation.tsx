"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { VIEWER_PROFILES, ViewerProfile } from "./NetflixIntro";

export interface RecommendHighlight {
  title: string;
  tag: string;
  href: string;
}

export interface AIRecommendationResult {
  matchScore: number;
  badge: string;
  headline: string;
  summary: string;
  highlights: RecommendHighlight[];
  ctaText: string;
  ctaHref: string;
  source: "gemini-ai" | "smart-engine";
}

interface AIRecommendationProps {
  viewer: ViewerProfile;
  onSelectViewer: (profile: ViewerProfile) => void;
}

interface PresetPick {
  match: string;
  tag: string;
  title: string;
  desc: string;
  href: string;
}

const PROFILE_PICKS: Record<
  string,
  { subtitle: string; prompts: string[]; picks: PresetPick[] }
> = {
  recruiter: {
    subtitle: "Dikurasi otomatis untuk Tim HR, Tech Lead & Hiring Manager",
    prompts: [
      "Cari Full-Stack Developer React & Node.js siap kerja",
      "Apakah punya pengalaman kerja di instansi / tim nyata?",
      "Kuat di Backend API & Database MySQL/Laravel?",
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
      "Butuh pembuatan sistem web internal kantor yang aman",
      "Bagaimana cara mulai diskusi proyek website baru?",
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
        title: "Konsultasi Langsung Tanpa Perantara",
        desc: "Komunikasi transparan dari tahap perancangan UI/UX, pengembangan backend, hingga website tayang.",
        href: "#kontak",
      },
    ],
  },
  developer: {
    subtitle: "Dikurasi otomatis untuk Sesama Engineer & Kolaborator Teknis",
    prompts: [
      "Tech stack apa saja yang paling dikuasai Farhan?",
      "Bagaimana arsitektur Next.js & MERN yang digunakan?",
      "Tertarik kolaborasi proyek open-source / capstone?",
    ],
    picks: [
      {
        match: "99% Match",
        tag: "MODERN FRONTEND",
        title: "Next.js App Router + TypeScript",
        desc: "Implementasi animasi fisika Framer Motion, komponen modular, serta styling responsif Tailwind CSS.",
        href: "#beranda",
      },
      {
        match: "98% Match",
        tag: "BACKEND ARCHITECTURE",
        title: "MERN Stack, Laravel & Relational DB",
        desc: "Perancangan RESTful API end-to-end, autentikasi berbasis peran, serta pengelolaan MongoDB & MySQL.",
        href: "#tentang",
      },
      {
        match: "96% Match",
        tag: "GITHUB & NETWORK",
        title: "Eksplorasi Repositori & Koneksi",
        desc: "Terhubung langsung lewat GitHub untuk melihat gaya penulisan kode dan riwayat kontribusi.",
        href: "#tentang",
      },
    ],
  },
};

// Mesin pencocok pintar di sisi browser (aktif otomatis jika /api/recommend 404 atau statis)
function getLocalSmartMatch(
  query: string,
  viewerRole: string,
): AIRecommendationResult {
  const q = query.toLowerCase();

  if (
    q.includes("instansi") ||
    q.includes("pemerintah") ||
    q.includes("internal") ||
    q.includes("sistem") ||
    q.includes("kantor") ||
    q.includes("aman")
  ) {
    return {
      matchScore: 99,
      badge: "GOVTECH VERIFIED",
      headline: "Teruji Menangani Sistem Internal Instansi & Keamanan Data",
      summary:
        "Muhammad Farhan memiliki rekam jejak langsung di lingkungan pemerintahan, mulai dari pengembangan sistem web internal di KP2MI (berstatus NDA) hingga pengalaman di Ditjen Bina Bangda Kemendagri.",
      highlights: [
        {
          title: "Internal Web System — KP2MI",
          tag: "GovTech • NDA",
          href: "#portfolio",
        },
        { title: "Kemendagri Internship", tag: "Episode 02", href: "#tentang" },
        {
          title: "Zahir Database Certification",
          tag: "Basis Data",
          href: "#certif",
        },
      ],
      ctaText: "Diskusikan Kebutuhan Sistem",
      ctaHref: "#kontak",
      source: "smart-engine",
    };
  }

  if (
    q.includes("company") ||
    q.includes("bisnis") ||
    q.includes("1ads") ||
    q.includes("website") ||
    q.includes("proyek") ||
    viewerRole === "client"
  ) {
    return {
      matchScore: 99,
      badge: "CLIENT READY",
      headline: "Siap Membangun Website Korporat Cepat, Modern & SEO-Ready",
      summary:
        "Terbukti lewat rilis produksi 1ADS (PT Riga Maju Bersama), Farhan terbiasa menerjemahkan identitas bisnis menjadi website profesional yang cepat dan responsif di semua layar.",
      highlights: [
        {
          title: "1ADS — PT Riga Maju Bersama",
          tag: "Live Production",
          href: "#portfolio",
        },
        {
          title: "Official Studio Partners",
          tag: "Swasta & Pemerintah",
          href: "#clients",
        },
        {
          title: "Direct Project Inquiry",
          tag: "Fast Response",
          href: "#kontak",
        },
      ],
      ctaText: "Mulai Konsultasi Proyek",
      ctaHref: "#kontak",
      source: "smart-engine",
    };
  }

  if (
    q.includes("laravel") ||
    q.includes("php") ||
    q.includes("mysql") ||
    q.includes("backend") ||
    q.includes("api") ||
    q.includes("stack") ||
    q.includes("arsitektur")
  ) {
    return {
      matchScore: 98,
      badge: "TECH & BACKEND MATCH",
      headline: "Kuat di Ekosistem Next.js/MERN Sekaligus PHP, Laravel & MySQL",
      summary:
        "Selain membangun frontend modern berbasis Next.js & TypeScript, Farhan berperan sebagai Backend Developer di Capstone Dicoding x DBS Foundation serta menguasai perancangan RESTful API & relasi database.",
      highlights: [
        {
          title: "Full-Stack Bootcamp Capstone",
          tag: "Backend Role",
          href: "#tentang",
        },
        {
          title: "Internal System KP2MI",
          tag: "RESTful API & MySQL",
          href: "#portfolio",
        },
        {
          title: "Dicoding & Zahir Credentials",
          tag: "Verified Track",
          href: "#certif",
        },
      ],
      ctaText: "Hubungi untuk Diskusi Teknis",
      ctaHref: "#kontak",
      source: "smart-engine",
    };
  }

  return {
    matchScore: 99,
    badge: "TOP TALENT PICK",
    headline: "Full-Stack Developer Adaptif untuk Tim Engineering Modern",
    summary:
      "Menggabungkan penguasaan ekosistem React, Next.js, TypeScript, dan MERN Stack dengan pengalaman kerja nyata di sektor swasta (PT Riga Maju Bersama) maupun instansi pemerintah (KP2MI & Kemendagri).",
    highlights: [
      {
        title: "Featured Releases Catalog",
        tag: "3 Production Titles",
        href: "#portfolio",
      },
      {
        title: "Academic & Bootcamp Journey",
        tag: "GPA 3.58 • Dicoding",
        href: "#tentang",
      },
      {
        title: "4 Industry Certifications",
        tag: "2024 — 2025",
        href: "#certif",
      },
    ],
    ctaText: "Jadwalkan Interview / Kontak",
    ctaHref: "#kontak",
    source: "smart-engine",
  };
}

export default function AIRecommendation({
  viewer,
  onSelectViewer,
}: AIRecommendationProps) {
  const [query, setQuery] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [aiResult, setAiResult] = useState<AIRecommendationResult | null>(null);

  const activeConfig = PROFILE_PICKS[viewer.id] ?? PROFILE_PICKS.recruiter;

  const triggerRecommendation = async (customQuery: string) => {
    const finalQuery = customQuery.trim();
    if (!finalQuery) return;

    setIsLoading(true);
    try {
      const res = await fetch("/api/recommend", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          query: finalQuery,
          viewerRole: viewer.id,
        }),
      });

      if (!res.ok) {
        // Jika /api/recommend 404, jalankan pencocokan lokal dengan jeda halus
        await new Promise((resolve) => setTimeout(resolve, 350));
        setAiResult(getLocalSmartMatch(finalQuery, viewer.id));
        return;
      }

      const data = (await res.json()) as AIRecommendationResult;
      setAiResult(data);
    } catch {
      await new Promise((resolve) => setTimeout(resolve, 350));
      setAiResult(getLocalSmartMatch(finalQuery, viewer.id));
    } finally {
      setIsLoading(false);
    }
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    void triggerRecommendation(query);
  };

  return (
    <section className="relative w-full py-16 border-b border-zinc-900/90">
      <div className="max-w-7xl mx-auto px-5 sm:px-12">
        {/* Header Bar + Switcher Tipe Pengunjung */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
          <div>
            <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded bg-[#E50914]/15 border border-[#E50914]/40 mb-2.5">
              <span className="w-2 h-2 rounded-full bg-[#E50914] animate-pulse" />
              <span className="text-[11px] font-bold uppercase tracking-[0.25em] text-[#E50914]">
                FARHANFLIX AI ENGINE
              </span>
            </div>
            <h2 className="font-bebas text-4xl sm:text-5xl text-white tracking-wide">
              Top Picks For {viewer.name}
            </h2>
            <p className="text-sm text-zinc-400 mt-1">
              {activeConfig.subtitle}
            </p>
          </div>

          {/* Filter Cepat Ganti Peran Pengunjung */}
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs text-zinc-500 mr-1">Viewing as:</span>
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
                  className={`px-3.5 py-1.5 rounded text-xs font-semibold transition cursor-pointer ${
                    active
                      ? "bg-[#E50914] text-white shadow-lg shadow-[#E50914]/25"
                      : "bg-[#1f1f1f] text-zinc-400 hover:text-white border border-zinc-800"
                  }`}
                >
                  {p.name}
                </button>
              );
            })}
          </div>
        </div>

        {/* 3 Kartu Rekomendasi Otomatis Berdasarkan Profil */}
        <AnimatePresence mode="wait">
          <motion.div
            key={viewer.id}
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.35 }}
            className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-10"
          >
            {activeConfig.picks.map((pick, idx) => (
              <motion.a
                key={pick.title}
                href={pick.href}
                whileHover={{ y: -6, scale: 1.015 }}
                transition={{ type: "spring", stiffness: 280, damping: 20 }}
                className="group relative flex flex-col justify-between rounded-lg bg-[#181818] hover:bg-[#222222] border border-zinc-800 hover:border-zinc-600 p-6 transition-colors"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="text-xs font-bold text-[#46d369]">
                      {pick.match}
                    </span>
                    <span className="text-[10px] font-bold tracking-widest uppercase px-2 py-0.5 rounded bg-zinc-900 border border-zinc-700 text-zinc-300">
                      #{idx + 1} {pick.tag}
                    </span>
                  </div>
                  <h3 className="text-lg font-bold text-white group-hover:text-[#E50914] transition-colors mb-2">
                    {pick.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed">
                    {pick.desc}
                  </p>
                </div>

                <div className="mt-5 pt-3 border-t border-zinc-800/80 flex items-center justify-between text-xs font-semibold text-zinc-300 group-hover:text-white">
                  <span>Jump to Section</span>
                  <span className="group-hover:translate-x-1 transition-transform text-[#E50914]">
                    →
                  </span>
                </div>
              </motion.a>
            ))}
          </motion.div>
        </AnimatePresence>

        {/* Kotak Interaktif: Ask FarhanFlix AI Matchmaker */}
        <div className="rounded-xl bg-linear-to-br from-[#1b1b1b] via-[#151515] to-[#201012] border border-zinc-800 p-6 sm:p-8 shadow-2xl">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-5">
            <div>
              <h3 className="text-lg sm:text-xl font-bold text-white flex items-center gap-2">
                <span className="text-[#E50914]">✦</span> Ask FarhanFlix AI
                Concierge
              </h3>
              <p className="text-xs sm:text-sm text-zinc-400 mt-0.5">
                Ceritakan posisi yang sedang kamu rekrut atau proyek website
                yang ingin dibuat—AI akan mencocokkannya dengan portofolio
                Farhan.
              </p>
            </div>
          </div>

          {/* Form Input Prompt */}
          <form
            onSubmit={handleSubmit}
            className="flex flex-col sm:flex-row gap-3"
          >
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Contoh: Saya cari developer untuk sistem internal kantor / website perusahaan..."
              className="flex-1 h-12 px-4 rounded bg-black/70 border border-zinc-700 focus:border-[#E50914] text-sm text-white placeholder:text-zinc-500 focus:outline-none transition"
            />
            <button
              type="submit"
              disabled={isLoading || !query.trim()}
              className="h-12 px-7 rounded bg-[#E50914] hover:bg-[#f6121d] disabled:opacity-50 disabled:cursor-not-allowed text-white font-bold text-sm transition shrink-0 cursor-pointer"
            >
              {isLoading ? "Analyzing Match..." : "Analyze Match"}
            </button>
          </form>

          {/* Quick Prompt Chips */}
          <div className="mt-4 flex flex-wrap items-center gap-2">
            <span className="text-[11px] text-zinc-500 uppercase tracking-wider mr-1">
              Try asking:
            </span>
            {activeConfig.prompts.map((sample) => (
              <button
                key={sample}
                type="button"
                onClick={() => {
                  setQuery(sample);
                  void triggerRecommendation(sample);
                }}
                className="text-xs px-3 py-1.5 rounded-full bg-zinc-900 hover:bg-zinc-800 border border-zinc-700 hover:border-zinc-500 text-zinc-300 transition cursor-pointer"
              >
                &ldquo;{sample}&rdquo;
              </button>
            ))}
          </div>

          {/* Hasil Analisis AI */}
          <AnimatePresence mode="wait">
            {aiResult && (
              <motion.div
                key={aiResult.headline + query}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.4 }}
                className="mt-6 pt-6 border-t border-zinc-800"
              >
                <div className="flex flex-wrap items-center gap-3 mb-2">
                  <span className="px-2.5 py-0.5 rounded bg-[#46d369]/15 border border-[#46d369]/40 text-[#46d369] text-xs font-extrabold">
                    {aiResult.matchScore}% Match
                  </span>
                  <span className="px-2.5 py-0.5 rounded bg-[#E50914] text-white text-[10px] font-bold uppercase tracking-widest">
                    {aiResult.badge}
                  </span>
                  <span className="text-[11px] text-zinc-500 ml-auto">
                    {aiResult.source === "gemini-ai"
                      ? "Powered by Gemini AI"
                      : "Instant Smart Match"}
                  </span>
                </div>

                <h4 className="text-xl sm:text-2xl font-bold text-white mt-2">
                  {aiResult.headline}
                </h4>
                <p className="text-sm text-zinc-300 mt-2 leading-relaxed max-w-3xl">
                  {aiResult.summary}
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mt-5">
                  {aiResult.highlights?.map((item, i) => (
                    <a
                      key={i}
                      href={item.href}
                      className="flex items-center justify-between p-3.5 rounded bg-black/60 hover:bg-zinc-900 border border-zinc-800 hover:border-[#E50914]/60 transition"
                    >
                      <div>
                        <span className="block text-[10px] text-[#E50914] font-bold uppercase tracking-wider">
                          {item.tag}
                        </span>
                        <span className="text-xs sm:text-sm font-semibold text-white">
                          {item.title}
                        </span>
                      </div>
                      <span className="text-zinc-400 text-sm">→</span>
                    </a>
                  ))}
                </div>

                <div className="mt-5">
                  <a
                    href={aiResult.ctaHref}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded bg-white hover:bg-zinc-200 text-black text-xs sm:text-sm font-bold transition"
                  >
                    <svg
                      width="14"
                      height="14"
                      viewBox="0 0 24 24"
                      className="fill-current"
                    >
                      <path d="M5 3l14 9-14 9V3z" />
                    </svg>
                    {aiResult.ctaText}
                  </a>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
