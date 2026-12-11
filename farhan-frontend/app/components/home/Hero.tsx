"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { ViewerProfile } from "./ProfileIntro";

interface HeroProps {
  index: number;
  text: string[];
  viewer: ViewerProfile;
  onPrefillContact: (draftText: string, sourceLabel: string) => void;
}

const ROLE_CONFIG: Record<
  ViewerProfile["id"],
  {
    headlineNote: string;
    primaryCta: string;
    primaryDraft: string;
    secondaryCta: string;
    secondaryHref: string;
    statusBoxTitle: string;
    statusBoxSubtitle: string;
    statusBoxTags: string[];
  }
> = {
  recruiter: {
    headlineNote:
      "Lulusan/Kandidat S1 Teknologi Informasi (GPA 3.58) dengan pengalaman produksi nyata di KP2MI, Kemendagri (Ditjen Bina Bangda), PT Riga Maju Bersama, serta Capstone Backend Dicoding x DBS Foundation.",
    primaryCta: "Undang Interview",
    primaryDraft:
      "Halo Farhan, kami melihat profil Anda (KP2MI, Kemendagri, MERN & Laravel) dan ingin mengundang untuk tahap interview / screening posisi Web Developer.",
    secondaryCta: "Lihat Pengalaman",
    secondaryHref: "#tentang",
    statusBoxTitle: "Open to work",
    statusBoxSubtitle:
      "Full-Stack Web Developer, Backend Engineer (Laravel / Node.js), Frontend Engineer (Next.js / TypeScript)",
    statusBoxTags: ["WFO Jakarta", "Hybrid", "Remote"],
  },
  client: {
    headlineNote:
      "Membantu perusahaan swasta, agensi, dan instansi membangun website korporat modern, cepat, SEO-ready (seperti 1ADS), serta sistem web internal yang aman dan terstruktur.",
    primaryCta: "Konsultasi Proyek",
    primaryDraft:
      "Halo Farhan, saya tertarik mendiskusikan kebutuhan pembuatan/pengembangan website atau sistem web kustom untuk bisnis/instansi kami.",
    secondaryCta: "Lihat Studi Kasus",
    secondaryHref: "#portfolio",
    statusBoxTitle: "Providing services",
    statusBoxSubtitle:
      "Company Profile & Landing Page, Custom Web Portal, RESTful API & Database Integration, Mini-OCR / AI Features",
    statusBoxTags: ["Live Production Ready", "Direct Communication", "NDA Friendly"],
  },
  developer: {
    headlineNote:
      "Membangun aplikasi web dengan Next.js App Router, TypeScript, MERN Stack, PHP/Laravel — plus merancang & melatih model Custom CNN (MNIST) & NLP MLP dari nol dengan Pure NumPy.",
    primaryCta: "Buka Live ML Lab",
    primaryDraft:
      "Halo Farhan, saya tertarik berdiskusi teknis seputar arsitektur Next.js, MERN/Laravel, dan implementasi Custom Neural Network Pure NumPy -> TypeScript.",
    secondaryCta: "Explore AI Matcher",
    secondaryHref: "#ai-matcher",
    statusBoxTitle: "Featured engineering build",
    statusBoxSubtitle:
      "2 In-House Neural Networks (Pure NumPy → TypeScript Inference) • Multi-Digit CNN Segmentation • Word+Char4 TF-IDF Classifier",
    statusBoxTags: ["98.45% MNIST Acc", "89.75% NLP CV", "Zero External AI API"],
  },
};

const CV_SUMMARY_TEXT = `MUHAMMAD FARHAN
Full-Stack Web Developer | MERN Stack & PHP/Laravel | Custom ML/DL
Domisili: Jl. Poncol, Ciracas, Jakarta Timur, ID
Email: mf333285@gmail.com | WhatsApp: +62 895-3262-57069
GitHub: https://github.com/muhhfarhann

RINGKASAN PROFIL
Developer dengan fondasi akademik S1 Teknologi Informasi (GPA 3.58) dan pengalaman implementasi nyata di sektor pemerintahan (KP2MI & Ditjen Bina Bangda Kemendagri) maupun klien swasta (PT Riga Maju Bersama / 1ADS).

PENGALAMAN & PROGRAM
1. IT Support & Web Developer — Kementerian Dalam Negeri (Ditjen Bina Bangda)
   Pemeliharaan aplikasi web, dukungan teknis IT, dan solusi sistem skala birokrasi.
2. Internal Web System Developer (NDA) — KP2MI
   Pengembangan sistem web internal terpusat dengan RESTful API, MySQL, dan Role-Based Auth.
3. Full-Stack Web Developer (Backend Lead Capstone) — Dicoding x DBS Foundation
   Perancangan RESTful API MERN Stack dan integrasi sistem end-to-end.
4. Corporate Web Production — PT Riga Maju Bersama (1ADS)
   Platform web korporat responsif, SEO-ready, dan live production (1adsagency.com).

PENDIDIKAN & SERTIFIKASI
- S1 Teknologi Informasi — Universitas Bina Sarana Informatika (2022–2026, GPA 3.58)
- Zahir International: Basis Data (Database Architecture, 2024)
- Dicoding Indonesia: Front & Backend Fullstack Web Developer (2025)
- IDCamp x Dicoding: Front & Backend Fullstack Web Developer (2024)
- Universitas Bina Sarana Informatika: Software Development Fullstack (2024)

KEAHLIAN UTAMA
Next.js, React.js, TypeScript, Tailwind CSS, Framer Motion, Node.js, Express.js, PHP, Laravel, MySQL, MongoDB, Firebase Firestore, Python (NumPy ML/CNN).`;

export default function Hero({
  index,
  text,
  viewer,
  onPrefillContact,
}: HeroProps) {
  const [showCvModal, setShowCvModal] = useState(false);
  const [copiedCv, setCopiedCv] = useState(false);
  const cfg = ROLE_CONFIG[viewer.id] ?? ROLE_CONFIG.recruiter;

  const handlePrimaryClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (viewer.id === "developer") return; // developer jumps directly to #ml-lab
    e.preventDefault();
    onPrefillContact(cfg.primaryDraft, `${viewer.name} Quick CTA`);
    document.getElementById("kontak")?.scrollIntoView({ behavior: "smooth" });
  };

  const handleCopyCv = async () => {
    try {
      await navigator.clipboard.writeText(CV_SUMMARY_TEXT);
      setCopiedCv(true);
      setTimeout(() => setCopiedCv(false), 2200);
    } catch {
      setCopiedCv(false);
    }
  };

  return (
    <section id="beranda" className="w-full">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
        className="li-card overflow-hidden"
      >
        {/* LinkedIn Cover Banner */}
        <div className="relative h-36 sm:h-48 w-full bg-linear-to-r from-[#004182] via-[#0A66C2] to-[#0077B5] overflow-hidden">
          <div
            className="absolute inset-0 opacity-20"
            style={{
              backgroundImage:
                "radial-gradient(circle at 1px 1px, rgba(255,255,255,0.45) 1px, transparent 0)",
              backgroundSize: "20px 20px",
            }}
          />
          <div className="absolute -right-12 -bottom-12 w-56 h-56 rounded-full bg-white/10 blur-2xl" />

          {/* Viewing Mode Pill in Banner */}
          <div className="absolute top-3.5 right-4 flex items-center gap-2">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-black/35 backdrop-blur-md border border-white/20 text-[11px] font-medium text-white">
              <span className="w-1.5 h-1.5 rounded-full bg-[#46d369]" />
              Viewing as: <strong>{viewer.name}</strong>
            </span>
          </div>
        </div>

        {/* Profile Body */}
        <div className="px-5 sm:px-7 pb-6">
          {/* Avatar + Top Right Institution Badges */}
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 -mt-16 sm:-mt-20 mb-4">
            <div className="relative w-28 h-28 sm:w-36 sm:h-36 rounded-full border-4 border-white dark:border-[#1B1F23] bg-[#F4F2EE] dark:bg-zinc-900 shadow-lg overflow-hidden shrink-0">
              <Image
                src="/img/911.png"
                alt="Muhammad Farhan"
                fill
                sizes="144px"
                className="object-cover"
                priority
              />
              {/* #OPENTOWORK LinkedIn Green Frame Arc */}
              <div className="absolute inset-x-0 bottom-0 bg-[#057642] text-white text-[9px] sm:text-[10px] font-extrabold tracking-wider text-center py-0.5 uppercase shadow-inner">
                #OPENTOWORK
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2 sm:pb-2">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-[#F4F2EE] dark:bg-[#293138] border border-[#E0DFDC] dark:border-[#38434F] text-xs font-medium text-[#191919] dark:text-zinc-200">
                <Image
                  src="/img/bsi.png"
                  alt="UBSI"
                  width={16}
                  height={16}
                  className="rounded-xs object-contain"
                />
                S1 TI • GPA 3.58
              </span>
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-[#F4F2EE] dark:bg-[#293138] border border-[#E0DFDC] dark:border-[#38434F] text-xs font-medium text-[#191919] dark:text-zinc-200">
                <Image
                  src="/img/dicoding.png"
                  alt="Dicoding"
                  width={16}
                  height={16}
                  className="rounded-xs object-contain"
                />
                Dicoding x DBS Alumni
              </span>
            </div>
          </div>

          {/* Name + Verified Badge + Rotating Headline */}
          <div className="flex flex-wrap items-center gap-2">
            <h1 className="text-2xl sm:text-3xl font-bold text-[#191919] dark:text-white tracking-tight">
              Muhammad Farhan
            </h1>
            <span
              title="Verified Portfolio Identity"
              className="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#0A66C2]/12 text-[#0A66C2] dark:text-[#70B5F9]"
            >
              <svg width="14" height="14" viewBox="0 0 24 24" className="fill-current">
                <path d="M12 2l2.39 1.65 2.86-.24 1.24 2.58 2.47 1.46-.45 2.84L22 12.8l-1.49 2.5.45 2.84-2.47 1.46-1.24 2.58-2.86-.24L12 22l-2.39-1.65-2.86.24-1.24-2.58-2.47-1.46.45-2.84L2 12.8l1.49-2.5-.45-2.84 2.47-1.46 1.24-2.58 2.86.24L12 2zm-1.1 13.4l5.2-5.2-1.4-1.4-3.8 3.8-1.8-1.8-1.4 1.4 3.2 3.2z" />
              </svg>
            </span>
            <span className="text-xs font-normal text-[#666666] dark:text-zinc-400">
              (He/Him)
            </span>
          </div>

          {/* Rotating Headline */}
          <div className="mt-1 min-h-6 flex flex-wrap items-center gap-x-2 text-sm sm:text-base font-medium text-[#191919] dark:text-zinc-100">
            <AnimatePresence mode="wait">
              <motion.span
                key={text[index]}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.28 }}
                className="text-[#0A66C2] dark:text-[#70B5F9] font-semibold"
              >
                {text[index]}
              </motion.span>
            </AnimatePresence>
            <span className="text-[#666666] dark:text-zinc-400">
              | Next.js, TypeScript, MERN, PHP/Laravel &amp; Custom ML
            </span>
          </div>

          {/* Personalized Bio */}
          <p className="mt-2.5 text-sm text-[#4B5563] dark:text-zinc-300 leading-relaxed max-w-3xl">
            {cfg.headlineNote}
          </p>

          {/* LinkedIn Location & Connections Row */}
          <div className="mt-2.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[#666666] dark:text-zinc-400">
            <span>Jakarta Timur, Indonesia</span>
            <span>•</span>
            <a
              href="#kontak"
              className="font-semibold text-[#0A66C2] dark:text-[#70B5F9] hover:underline"
            >
              Contact info
            </a>
            <span>•</span>
            <span className="font-semibold text-[#0A66C2] dark:text-[#70B5F9]">
              3 Production &amp; ML Releases
            </span>
          </div>

          {/* LinkedIn Action Pill Buttons */}
          <div className="mt-5 flex flex-wrap items-center gap-2.5">
            <a
              href={viewer.id === "developer" ? "#ml-lab" : "#kontak"}
              onClick={handlePrimaryClick}
              className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-[#0A66C2] hover:bg-[#004182] text-white text-sm font-semibold transition shadow-xs cursor-pointer"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" className="fill-current">
                <path d="M21 3L3 10.53v.98l6.84 2.65L12.48 21h.98L21 3z" />
              </svg>
              {cfg.primaryCta}
            </a>

            <a
              href={cfg.secondaryHref}
              className="inline-flex items-center gap-2 px-5 py-2 rounded-full border border-[#0A66C2] dark:border-[#70B5F9] text-[#0A66C2] dark:text-[#70B5F9] hover:bg-[#0A66C2]/8 dark:hover:bg-[#70B5F9]/10 text-sm font-semibold transition"
            >
              {cfg.secondaryCta}
            </a>

            <button
              type="button"
              onClick={() => setShowCvModal(true)}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-[#666666]/50 dark:border-zinc-600 text-[#4B5563] dark:text-zinc-300 hover:bg-[#F4F2EE] dark:hover:bg-[#293138] text-sm font-semibold transition cursor-pointer"
            >
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                <polyline points="14 2 14 8 20 8" />
                <line x1="16" y1="13" x2="8" y2="13" />
                <line x1="16" y1="17" x2="8" y2="17" />
              </svg>
              Ringkasan CV
            </button>
          </div>

          {/* LinkedIn #OpenToWork / Services Highlight Box */}
          <div className="mt-5 rounded-xl bg-[#EDF3F8] dark:bg-[#232A31] border border-[#D4E3F1] dark:border-[#38434F] p-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs font-bold text-[#191919] dark:text-white flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-[#057642]" />
                {cfg.statusBoxTitle}
              </span>
              <div className="flex flex-wrap gap-1.5">
                {cfg.statusBoxTags.map((tag) => (
                  <span
                    key={tag}
                    className="text-[11px] font-medium px-2 py-0.5 rounded-full bg-white dark:bg-[#1B1F23] border border-[#D4E3F1] dark:border-[#38434F] text-[#0A66C2] dark:text-[#70B5F9]"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
            <p className="mt-1.5 text-xs sm:text-sm text-[#4B5563] dark:text-zinc-300">
              {cfg.statusBoxSubtitle}
            </p>
          </div>
        </div>
      </motion.div>

      {/* Ringkasan CV Modal */}
      <AnimatePresence>
        {showCvModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-100 bg-black/55 backdrop-blur-xs flex items-center justify-center p-4"
            onClick={() => setShowCvModal(false)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-2xl li-card p-6 max-h-[85vh] flex flex-col shadow-2xl"
            >
              <div className="flex items-center justify-between pb-4 border-b border-[#E0DFDC] dark:border-[#38434F]">
                <div>
                  <h3 className="text-lg font-bold text-[#191919] dark:text-white">
                    Ringkasan CV — Muhammad Farhan
                  </h3>
                  <p className="text-xs text-[#666666] dark:text-zinc-400">
                    Siap disalin untuk kebutuhan screening HR atau evaluasi proyek
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setShowCvModal(false)}
                  className="w-8 h-8 rounded-full hover:bg-[#F4F2EE] dark:hover:bg-[#293138] flex items-center justify-center text-[#666666] dark:text-zinc-300 cursor-pointer"
                >
                  ✕
                </button>
              </div>

              <pre className="mt-4 flex-1 overflow-y-auto p-4 rounded-lg bg-[#F9FAFB] dark:bg-[#14171A] border border-[#E0DFDC] dark:border-[#38434F] text-xs text-[#191919] dark:text-zinc-200 whitespace-pre-wrap font-sans leading-relaxed">
                {CV_SUMMARY_TEXT}
              </pre>

              <div className="mt-4 pt-3 border-t border-[#E0DFDC] dark:border-[#38434F] flex flex-wrap items-center justify-end gap-2.5">
                <button
                  type="button"
                  onClick={handleCopyCv}
                  className="px-4 py-2 rounded-full bg-[#0A66C2] hover:bg-[#004182] text-white text-xs font-semibold transition cursor-pointer"
                >
                  {copiedCv ? "Tersalin ke Clipboard ✓" : "Salin Ringkasan CV"}
                </button>
                <a
                  href="#kontak"
                  onClick={() => {
                    setShowCvModal(false);
                    onPrefillContact(
                      "Halo Farhan, saya baru meninjau Ringkasan CV Anda dan ingin meminta jadwal interview / detail lengkap.",
                      "Ringkasan CV",
                    );
                  }}
                  className="px-4 py-2 rounded-full border border-[#0A66C2] text-[#0A66C2] dark:text-[#70B5F9] text-xs font-semibold hover:bg-[#0A66C2]/8 transition"
                >
                  Hubungi via Form
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
