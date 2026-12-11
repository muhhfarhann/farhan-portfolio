"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import DigitCNNLab from "./DigitCNNLab";
import { ViewerProfile } from "./ProfileIntro";

interface TechItem {
  img?: string;
  name: string;
}

interface PortfolioProps {
  firstStack: TechItem[];
  viewer: ViewerProfile;
  onPrefillContact: (draftText: string, sourceLabel: string) => void;
  onFeedbackRecorded?: () => void;
}

interface ProjectItem {
  id: string;
  title: string;
  client: string;
  match: string;
  year: string;
  statusTag: string;
  badge: string;
  description: string;
  image: string;
  thumbnailMode: "dark-logo" | "classified-emblem" | "screenshot";
  isConfidential?: boolean;
  live?: string;
  repo?: string;
  draftInquiry: string;
  tech: TechItem[];
}

export default function Portfolio({
  firstStack,
  viewer,
  onPrefillContact,
  onFeedbackRecorded,
}: PortfolioProps) {
  const baseProjects: ProjectItem[] = [
    {
      id: "1ads",
      title: "1ADS — PT Riga Maju Bersama",
      client: "Client Production",
      match: "99% Match",
      year: "2026",
      statusTag: "LIVE PRODUCTION",
      badge: "CLIENT CASE STUDY",
      description:
        "Platform web korporat untuk PT Riga Maju Bersama (1ADS) yang menampilkan layanan Out-of-Home (OOH) Advertising, Transit Advertising, Vehicle Branding, dan Digital Printing.",
      image: "/img/1ads.PNG",
      thumbnailMode: "dark-logo",
      live: "https://www.1adsagency.com/",
      draftInquiry:
        "Halo Farhan, saya melihat proyek website korporat 1ADS (PT Riga Maju Bersama) dan tertarik berdiskusi mengenai proyek serupa.",
      tech: [
        { img: "/img/globe.svg", name: "Web Platform" },
        { name: "Modern UI/UX" },
        { name: "Responsive" },
        { name: "SEO Ready" },
      ],
    },
    {
      id: "kp2mi",
      title: "Internal Web System — KP2MI",
      client: "GovTech Internal",
      match: "99% Match",
      year: "2026",
      statusTag: "NDA / RESTRICTED",
      badge: "ENTERPRISE GOVTECH",
      isConfidential: true,
      description:
        "Pengembangan sistem aplikasi web internal di lingkungan Kementerian Pelindungan Pekerja Migran Indonesia (KP2MI) untuk mendukung efisiensi operasional dan pengelolaan data terpusat. Akses publik dan tangkapan layar dibatasi sesuai kebijakan NDA instansi.",
      image: "/img/kp2mi.png",
      thumbnailMode: "classified-emblem",
      draftInquiry:
        "Halo Farhan, saya ingin bertanya mengenai peran teknis dan arsitektur yang Anda kerjakan pada sistem internal KP2MI.",
      tech: [
        { name: "Full-Stack Web" },
        { name: "RESTful API" },
        { name: "MySQL" },
        { name: "Role-Based Auth" },
      ],
    },
    {
      id: "portfolio",
      title: "LinkedIn Portfolio & In-House ML Engine",
      client: "Original Engineering",
      match: "98% Match",
      year: "2026",
      statusTag: "NEXT.JS + NUMPY ML",
      badge: "CUSTOM ML & UI",
      description:
        "Aplikasi portofolio interaktif dengan Next.js App Router, TypeScript, Tailwind CSS, serta 2 model neural network buatan sendiri (Multi-Digit MNIST CNN & Word+Char4 NLP MLP) tanpa API pihak ketiga.",
      image: "/img/ss.png",
      thumbnailMode: "screenshot",
      live: "#ml-lab",
      repo: "https://github.com/muhhfarhann",
      draftInquiry:
        "Halo Farhan, saya tertarik membahas arsitektur Next.js TypeScript dan integrasi model Custom ML Pure NumPy di portofolio Anda.",
      tech: firstStack,
    },
  ];

  // Urutkan proyek sesuai kebutuhan profil pengunjung
  const orderMap: Record<ViewerProfile["id"], string[]> = {
    client: ["1ads", "kp2mi", "portfolio"],
    recruiter: ["kp2mi", "1ads", "portfolio"],
    developer: ["portfolio", "kp2mi", "1ads"],
  };

  const order = orderMap[viewer.id] ?? orderMap.recruiter;
  const projects = [...baseProjects].sort(
    (a, b) => order.indexOf(a.id) - order.indexOf(b.id),
  );

  const handleAskProject = (p: ProjectItem) => {
    onPrefillContact(p.draftInquiry, `Project: ${p.title}`);
    document.getElementById("kontak")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="portfolio" className="w-full space-y-5">
      <div className="li-card p-5 sm:p-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b border-[#E0DFDC] dark:border-[#38434F] mb-5">
          <div>
            <span className="text-[11px] font-bold uppercase tracking-wider text-[#0A66C2] dark:text-[#70B5F9] block">
              Featured Projects • Prioritized for {viewer.name}
            </span>
            <h2 className="text-lg sm:text-xl font-bold text-[#191919] dark:text-white">
              Proyek &amp; Rilis Produksi
            </h2>
          </div>
          <span className="text-xs font-medium text-[#666666] dark:text-zinc-400">
            {projects.length} Proyek Utama
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {projects.map((p, i) => {
            const isExternal = p.live?.startsWith("http");

            return (
              <motion.article
                key={p.id}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.35, delay: i * 0.08 }}
                className="group flex flex-col rounded-xl overflow-hidden bg-[#F9FAFB] dark:bg-[#23282E] border border-[#E0DFDC] dark:border-[#38434F] hover:border-[#0A66C2] dark:hover:border-[#70B5F9] transition-all"
              >
                {/* Thumbnail */}
                <div className="relative overflow-hidden aspect-16/10 bg-zinc-900 flex items-center justify-center">
                  {p.thumbnailMode === "classified-emblem" ? (
                    <div className="relative w-full h-full flex flex-col items-center justify-center bg-linear-to-br from-slate-900 via-[#1a222c] to-slate-950">
                      <div className="relative z-10 w-20 h-20 rounded-xl bg-white p-2.5 shadow-lg">
                        <div className="relative w-full h-full">
                          <Image
                            src={p.image}
                            alt={p.title}
                            fill
                            sizes="80px"
                            className="object-contain"
                          />
                        </div>
                      </div>
                      <span className="mt-2.5 inline-flex items-center gap-1 px-2 py-0.5 rounded bg-amber-500/15 border border-amber-400/40 text-[10px] font-mono-ml uppercase tracking-wider text-amber-300">
                        INTERNAL NETWORK ONLY
                      </span>
                    </div>
                  ) : (
                    <>
                      <Image
                        src={p.image}
                        alt={p.title}
                        fill
                        sizes="(max-width: 768px) 100vw, 33vw"
                        className={`transition-transform duration-500 group-hover:scale-105 ${
                          p.thumbnailMode === "dark-logo"
                            ? "object-contain p-4 bg-white"
                            : "object-cover"
                        }`}
                      />
                    </>
                  )}

                  <span className="absolute top-2.5 left-2.5 bg-white/95 dark:bg-[#1B1F23]/95 border border-[#E0DFDC] dark:border-[#38434F] text-[#0A66C2] dark:text-[#70B5F9] text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full shadow-xs">
                    {i === 0 ? `★ Top Pick • ${p.badge}` : p.badge}
                  </span>
                </div>

                {/* Body */}
                <div className="p-4 flex-1 flex flex-col">
                  <div className="flex items-center justify-between gap-2 text-[11px] mb-1.5">
                    <span className="font-bold text-[#057642] dark:text-emerald-400">
                      {p.match}
                    </span>
                    <span
                      className={`px-2 py-0.5 rounded text-[10px] font-semibold ${
                        p.isConfidential
                          ? "bg-amber-500/15 text-amber-700 dark:text-amber-300"
                          : "bg-[#EDF3F8] dark:bg-[#293138] text-[#0A66C2] dark:text-[#70B5F9]"
                      }`}
                    >
                      {p.statusTag}
                    </span>
                  </div>

                  <h3 className="text-sm font-bold text-[#191919] dark:text-white group-hover:text-[#0A66C2] dark:group-hover:text-[#70B5F9] transition-colors">
                    {p.title}
                  </h3>
                  <p className="text-xs text-[#666666] dark:text-zinc-400 mt-1.5 leading-relaxed flex-1">
                    {p.description}
                  </p>

                  {/* Tech Pills */}
                  <div className="mt-3 pt-3 border-t border-[#E0DFDC] dark:border-[#38434F] flex flex-wrap gap-1.5">
                    {p.tech.map((t, idx) => (
                      <span
                        key={idx}
                        className="inline-flex items-center gap-1 rounded-full bg-white dark:bg-[#1B1F23] border border-[#E0DFDC] dark:border-[#38434F] px-2 py-0.5 text-[10px] font-medium text-[#4B5563] dark:text-zinc-300"
                      >
                        {t.img && (
                          <Image
                            src={t.img}
                            alt={t.name}
                            width={12}
                            height={12}
                            className="rounded-xs"
                          />
                        )}
                        {t.name}
                      </span>
                    ))}
                  </div>

                  {/* Actions */}
                  <div className="mt-3.5 pt-3 border-t border-[#E0DFDC] dark:border-[#38434F] flex flex-wrap items-center gap-2">
                    {!p.isConfidential && p.live && (
                      <a
                        href={p.live}
                        target={isExternal ? "_blank" : undefined}
                        rel={isExternal ? "noopener noreferrer" : undefined}
                        className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-[#0A66C2] hover:bg-[#004182] text-white text-xs font-semibold transition"
                      >
                        {p.id === "portfolio" ? "Buka ML Lab" : "Live Site ↗"}
                      </a>
                    )}

                    {p.repo && (
                      <a
                        href={p.repo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center px-3 py-1.5 rounded-full border border-[#E0DFDC] dark:border-[#38434F] bg-white dark:bg-[#1B1F23] hover:border-[#0A66C2] text-[#191919] dark:text-zinc-200 text-xs font-semibold transition"
                      >
                        GitHub ↗
                      </a>
                    )}

                    <button
                      type="button"
                      onClick={() => handleAskProject(p)}
                      className="inline-flex items-center px-3 py-1.5 rounded-full border border-[#0A66C2] text-[#0A66C2] dark:text-[#70B5F9] hover:bg-[#0A66C2]/8 text-xs font-semibold transition cursor-pointer ml-auto"
                    >
                      Tanyakan Proyek
                    </button>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>

      {/* Live Multi-Digit Custom CNN OCR Lab */}
      <DigitCNNLab viewer={viewer} onFeedbackRecorded={onFeedbackRecorded} />
    </section>
  );
}
