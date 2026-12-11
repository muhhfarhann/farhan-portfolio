"use client";

import Image from "next/image";
import { motion } from "framer-motion";

export interface ViewerProfile {
  id: "recruiter" | "client" | "developer";
  name: string;
  role: string;
  description: string;
  avatar: string;
  accent: string;
}

export const VIEWER_PROFILES: ViewerProfile[] = [
  {
    id: "recruiter",
    name: "Recruiter / HR",
    role: "Hiring & Talent Mode",
    description:
      "Soroti pengalaman kerja (KP2MI, Kemendagri), pendidikan GPA 3.58, sertifikasi, dan ringkasan CV.",
    avatar: "/img/911.png",
    accent: "hover:border-[#0A66C2] dark:hover:border-[#70B5F9]",
  },
  {
    id: "client",
    name: "Client / Partner",
    role: "Project & Business Mode",
    description:
      "Soroti studi kasus produksi (1ADS), sistem web internal, estimasi proyek, dan konsultasi langsung.",
    avatar: "/img/ironman.png",
    accent: "hover:border-[#057642] dark:hover:border-emerald-400",
  },
  {
    id: "developer",
    name: "Tech Explorer",
    role: "Architecture & ML Lab",
    description:
      "Soroti arsitektur Next.js + TypeScript, Custom CNN Multi-Digit OCR, dan Neural Network Pure NumPy.",
    avatar: "/img/people.png",
    accent: "hover:border-[#0A66C2] dark:hover:border-[#70B5F9]",
  },
];

interface ProfileIntroProps {
  onComplete: (profile: ViewerProfile) => void;
}

export default function ProfileIntro({ onComplete }: ProfileIntroProps) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 0.98 }}
      transition={{ duration: 0.35, ease: "easeOut" }}
      className="fixed inset-0 z-100 flex items-center justify-center bg-[#F4F2EE]/95 dark:bg-[#0B0E11]/95 backdrop-blur-md p-4 overflow-y-auto"
    >
      <motion.div
        initial={{ opacity: 0, y: 18, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
        className="w-full max-w-3xl li-card p-6 sm:p-10 shadow-2xl"
      >
        {/* LinkedIn-style Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-[#E0DFDC] dark:border-[#38434F]">
          <div className="flex items-center gap-3.5">
            <div className="w-12 h-12 rounded-lg bg-[#0A66C2] text-white font-extrabold text-xl flex items-center justify-center shadow-sm shrink-0">
              MF
            </div>
            <div>
              <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-[#0A66C2] dark:text-[#70B5F9]">
                <span className="w-2 h-2 rounded-full bg-[#057642] animate-pulse" />
                Personalized Portfolio View
              </span>
              <h1 className="text-xl sm:text-2xl font-bold text-[#191919] dark:text-white tracking-tight">
                Selamat datang di profil Muhammad Farhan
              </h1>
            </div>
          </div>

          <button
            type="button"
            onClick={() => onComplete(VIEWER_PROFILES[0])}
            className="self-start sm:self-center text-xs font-semibold text-[#666666] dark:text-zinc-400 hover:text-[#0A66C2] dark:hover:text-[#70B5F9] px-3 py-1.5 rounded-full border border-[#E0DFDC] dark:border-[#38434F] hover:border-[#0A66C2] transition cursor-pointer"
          >
            Lewati &amp; Masuk →
          </button>
        </div>

        <p className="mt-5 text-sm text-[#666666] dark:text-zinc-400">
          Pilih peran Anda agar AI Neural Matcher, urutan proyek unggulan, dan
          rekomendasi konten di halaman ini otomatis menyesuaikan kebutuhan Anda:
        </p>

        {/* 3 LinkedIn Persona Cards */}
        <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-4">
          {VIEWER_PROFILES.map((profile, idx) => (
            <motion.button
              key={profile.id}
              type="button"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.08, duration: 0.35 }}
              whileHover={{ y: -4 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => onComplete(profile)}
              className={`group text-left rounded-xl border border-[#E0DFDC] dark:border-[#38434F] bg-[#F9FAFB] dark:bg-[#23282E] p-5 transition-all duration-200 hover:shadow-lg ${profile.accent} cursor-pointer flex flex-col justify-between`}
            >
              <div>
                <div className="flex items-center gap-3 mb-3.5">
                  <div className="relative w-12 h-12 rounded-full overflow-hidden border-2 border-white dark:border-[#1B1F23] shadow-sm shrink-0">
                    <Image
                      src={profile.avatar}
                      alt={profile.name}
                      fill
                      sizes="48px"
                      className="object-cover"
                    />
                  </div>
                  <div className="min-w-0">
                    <h2 className="text-sm font-bold text-[#191919] dark:text-white group-hover:text-[#0A66C2] dark:group-hover:text-[#70B5F9] transition-colors truncate">
                      {profile.name}
                    </h2>
                    <span className="text-[11px] font-medium text-[#057642] dark:text-emerald-400">
                      {profile.role}
                    </span>
                  </div>
                </div>
                <p className="text-xs text-[#666666] dark:text-zinc-400 leading-relaxed">
                  {profile.description}
                </p>
              </div>

              <div className="mt-4 pt-3 border-t border-[#E0DFDC] dark:border-[#38434F] flex items-center justify-between text-xs font-semibold text-[#0A66C2] dark:text-[#70B5F9]">
                <span>Pilih Mode Ini</span>
                <span className="group-hover:translate-x-1 transition-transform">
                  →
                </span>
              </div>
            </motion.button>
          ))}
        </div>
      </motion.div>
    </motion.div>
  );
}
