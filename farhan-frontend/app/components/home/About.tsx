"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ViewerProfile } from "./ProfileIntro";

interface AboutProps {
  viewer: ViewerProfile;
}

export default function About({ viewer }: AboutProps) {
  const experiences = [
    {
      id: "kp2mi",
      role: "Web Developer — Internal System (NDA)",
      org: "Kementerian Pelindungan Pekerja Migran Indonesia (KP2MI)",
      period: "2025 — 2026",
      badge: "GovTech • Restricted",
      logo: "/img/kp2mi.png",
      desc: "Mengembangkan aplikasi web internal untuk efisiensi operasional dan pengelolaan data terpusat dengan kontrol akses berbasis peran (RBAC) serta kepatuhan standar kerahasiaan instansi.",
      skills: ["Full-Stack Web", "RESTful API", "MySQL", "Role-Based Auth"],
    },
    {
      id: "kemendagri",
      role: "IT Support & Web Developer (Internship)",
      org: "Ministry of Home Affairs (Ditjen Bina Bangda Kemendagri)",
      period: "Internship Track",
      badge: "GovTech • Real-World",
      logo: null,
      desc: "Terjun langsung ke lingkungan profesional instansi pemerintahan. Bertanggung jawab memelihara aplikasi web, memberikan dukungan teknis IT, serta menerapkan solusi teknologi dalam skala birokrasi nyata.",
      skills: ["Web Maintenance", "IT Support", "PHP", "MySQL"],
    },
    {
      id: "dicoding",
      role: "Full-Stack Web Developer (Backend Lead Capstone)",
      org: "Dicoding x DBS Foundation Coding Camp",
      period: "2024 — 2025",
      badge: "MERN Stack • Capstone",
      logo: "/img/dicoding.png",
      desc: "Mendalami ekosistem MERN Stack modern dan berperan sebagai Backend Developer utama dalam proyek Capstone—merancang RESTful API tangguh dan mengintegrasikan sistem secara end-to-end.",
      skills: ["Node.js", "Express.js", "MongoDB", "React.js"],
    },
  ];

  const roleHighlightNote: Record<ViewerProfile["id"], string> = {
    recruiter:
      "Ringkasan untuk HR & Tech Lead: Terbukti siap kerja di lingkungan tim maupun instansi dengan fondasi akademik kuat (GPA 3.58).",
    client:
      "Ringkasan untuk Klien: Berpengalaman menangani sistem rahasia kementerian hingga website komersial swasta yang tayang produksi.",
    developer:
      "Ringkasan untuk Engineer: Transisi mulus dari PHP/MySQL klasik ke ekosistem TypeScript, Next.js App Router, Express, dan Pure NumPy ML.",
  };

  return (
    <section id="tentang" className="w-full space-y-5">
      {/* Experience Card */}
      <div className="li-card p-5 sm:p-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b border-[#E0DFDC] dark:border-[#38434F]">
          <div>
            <span className="text-[11px] font-bold uppercase tracking-wider text-[#0A66C2] dark:text-[#70B5F9] block">
              Career &amp; Engineering Track
            </span>
            <h2 className="text-lg sm:text-xl font-bold text-[#191919] dark:text-white">
              Experience
            </h2>
          </div>
          <span className="text-xs font-medium px-3 py-1 rounded-full bg-[#EDF3F8] dark:bg-[#293138] text-[#0A66C2] dark:text-[#70B5F9] w-fit">
            Since 2022 • 3 Key Roles
          </span>
        </div>

        <p className="mt-3 text-xs text-[#4B5563] dark:text-zinc-300 bg-[#F9FAFB] dark:bg-[#23282E] border border-[#E0DFDC] dark:border-[#38434F] rounded-lg px-3.5 py-2.5">
          {roleHighlightNote[viewer.id]}
        </p>

        <div className="mt-5 divide-y divide-[#E0DFDC] dark:divide-[#38434F]">
          {experiences.map((exp, idx) => (
            <motion.article
              key={exp.id}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.35, delay: idx * 0.08 }}
              className="py-5 first:pt-1 last:pb-1 flex items-start gap-4"
            >
              {/* Organization Emblem */}
              <div className="w-12 h-12 rounded-lg bg-white border border-[#E0DFDC] dark:border-[#38434F] flex items-center justify-center p-1.5 shrink-0 overflow-hidden">
                {exp.logo ? (
                  <div className="relative w-full h-full">
                    <Image
                      src={exp.logo}
                      alt={exp.org}
                      fill
                      sizes="48px"
                      className="object-contain"
                    />
                  </div>
                ) : (
                  <span className="text-xs font-extrabold text-[#0A66C2]">
                    GOV
                  </span>
                )}
              </div>

              <div className="flex-1 min-w-0">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="text-sm sm:text-base font-bold text-[#191919] dark:text-white">
                    {exp.role}
                  </h3>
                  <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-[#057642]/10 text-[#057642] dark:text-emerald-400">
                    {exp.badge}
                  </span>
                </div>
                <p className="text-xs sm:text-sm font-medium text-[#191919] dark:text-zinc-200 mt-0.5">
                  {exp.org}
                </p>
                <p className="text-xs text-[#666666] dark:text-zinc-400 mt-0.5">
                  {exp.period}
                </p>
                <p className="text-xs sm:text-sm text-[#4B5563] dark:text-zinc-300 mt-2.5 leading-relaxed">
                  {exp.desc}
                </p>

                <div className="mt-3 flex flex-wrap gap-1.5">
                  {exp.skills.map((skill) => (
                    <span
                      key={skill}
                      className="px-2.5 py-0.5 rounded-full bg-[#F4F2EE] dark:bg-[#293138] border border-[#E0DFDC] dark:border-[#38434F] text-[11px] font-medium text-[#191919] dark:text-zinc-300"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      {/* Education Card */}
      <div className="li-card p-5 sm:p-6">
        <div className="pb-3 border-b border-[#E0DFDC] dark:border-[#38434F]">
          <h2 className="text-lg sm:text-xl font-bold text-[#191919] dark:text-white">
            Education
          </h2>
        </div>

        <div className="pt-4 flex items-start gap-4">
          <div className="w-12 h-12 rounded-lg bg-white border border-[#E0DFDC] dark:border-[#38434F] flex items-center justify-center p-1.5 shrink-0 overflow-hidden">
            <div className="relative w-full h-full">
              <Image
                src="/img/bsi.png"
                alt="Universitas Bina Sarana Informatika"
                fill
                sizes="48px"
                className="object-contain"
              />
            </div>
          </div>

          <div className="flex-1 min-w-0">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="text-sm sm:text-base font-bold text-[#191919] dark:text-white">
                Universitas Bina Sarana Informatika
              </h3>
              <span className="text-xs font-bold text-[#057642] dark:text-emerald-400">
                GPA 3.58 / 4.00
              </span>
            </div>
            <p className="text-xs sm:text-sm font-medium text-[#191919] dark:text-zinc-200 mt-0.5">
              Sarjana (S1) Teknologi Informasi
            </p>
            <p className="text-xs text-[#666666] dark:text-zinc-400 mt-0.5">
              2022 — 2026
            </p>
            <p className="text-xs sm:text-sm text-[#4B5563] dark:text-zinc-300 mt-2 leading-relaxed">
              Membangun fondasi logika pemrograman, perancangan basis data
              relasional, dan rekayasa perangkat lunak web dengan PHP Native,
              Laravel, Bootstrap, dan MySQL.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
