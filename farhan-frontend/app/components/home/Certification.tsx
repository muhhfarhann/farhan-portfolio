"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ViewerProfile } from "./ProfileIntro";

interface CertificationProps {
  viewer: ViewerProfile;
}

const CERTIFICATES = [
  {
    id: "dicoding",
    img: "/img/dicoding.png",
    title: "dicoding",
    name: "Dicoding Indonesia",
    topic: "Front & Backend",
    materi: "Fullstack Web Developer",
    year: "2025",
    highlightFor: ["recruiter", "developer"],
  },
  {
    id: "zahir",
    img: "/img/zahir.png",
    title: "zahir",
    name: "Zahir International",
    topic: "Basis Data",
    materi: "Database Architecture",
    year: "2024",
    highlightFor: ["recruiter", "client"],
  },
  {
    id: "bsi",
    img: "/img/bsi.png",
    title: "bsi",
    name: "Universitas Bina Sarana Informatika",
    topic: "Software Development",
    materi: "Fullstack Web Developer",
    year: "2024",
    highlightFor: ["recruiter"],
  },
  {
    id: "idcamp",
    img: "/img/dicoding.png",
    title: "IdCamp",
    name: "IDCamp x Dicoding",
    topic: "Front & Backend",
    materi: "Fullstack Web Developer",
    year: "2024",
    highlightFor: ["developer", "client"],
  },
];

export default function Certification({ viewer }: CertificationProps) {
  return (
    <section id="certif" className="w-full">
      <div className="li-card p-5 sm:p-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b border-[#E0DFDC] dark:border-[#38434F]">
          <div>
            <span className="text-[11px] font-bold uppercase tracking-wider text-[#0A66C2] dark:text-[#70B5F9] block">
              Verified Credentials
            </span>
            <h2 className="text-lg sm:text-xl font-bold text-[#191919] dark:text-white">
              Licenses &amp; Certifications
            </h2>
          </div>
          <span className="text-xs font-medium text-[#666666] dark:text-zinc-400">
            {CERTIFICATES.length} Sertifikasi Industri
          </span>
        </div>

        <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-3.5">
          {CERTIFICATES.map((item, i) => {
            const isHighlighted = item.highlightFor.includes(viewer.id);
            return (
              <motion.article
                key={item.id}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.35, delay: i * 0.06 }}
                className={`flex items-start gap-3.5 p-4 rounded-xl border transition ${
                  isHighlighted
                    ? "bg-[#EDF3F8]/60 dark:bg-[#232D38] border-[#0A66C2]/40 dark:border-[#70B5F9]/40"
                    : "bg-[#F9FAFB] dark:bg-[#23282E] border-[#E0DFDC] dark:border-[#38434F]"
                }`}
              >
                <div className="relative w-12 h-12 rounded-lg bg-white border border-[#E0DFDC] dark:border-[#38434F] p-1.5 shrink-0 overflow-hidden">
                  <Image
                    src={item.img}
                    alt={item.title}
                    fill
                    sizes="48px"
                    className="object-contain p-1"
                  />
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="text-sm font-bold text-[#191919] dark:text-white leading-snug">
                      {item.materi}
                    </h3>
                    <span className="text-[11px] font-mono-ml text-[#666666] dark:text-zinc-400 shrink-0">
                      {item.year}
                    </span>
                  </div>
                  <p className="text-xs font-medium text-[#4B5563] dark:text-zinc-300 mt-0.5">
                    {item.name}
                  </p>
                  <div className="mt-2 flex flex-wrap items-center gap-2">
                    <span className="text-[11px] font-semibold text-[#057642] dark:text-emerald-400">
                      ✓ {item.topic}
                    </span>
                    {isHighlighted && (
                      <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-white dark:bg-[#1B1F23] border border-[#D4E3F1] dark:border-[#38434F] text-[#0A66C2] dark:text-[#70B5F9]">
                        Relevan untuk Anda
                      </span>
                    )}
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
