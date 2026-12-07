'use client';

import Image from 'next/image';
import { motion, Variants } from 'framer-motion';
import DigitCNNLab from './DigitCNNLab';

interface TechItem {
  img?: string;
  name: string;
}

interface PortfolioProps {
  firstStack: TechItem[];
}

interface ProjectItem {
  title: string;
  client: string;
  match: string;
  year: string;
  rating: string;
  badge: string;
  description: string;
  image: string;
  thumbnailMode: 'dark-logo' | 'classified-emblem' | 'screenshot';
  isConfidential?: boolean;
  live?: string;
  repo?: string;
  tech: TechItem[];
}

export default function Portfolio({ firstStack }: PortfolioProps) {
  const projects: ProjectItem[] = [
    {
      title: '1ADS — PT Riga Maju Bersama',
      client: 'Client Production',
      match: '99% Match',
      year: '2026',
      rating: 'PRODUCTION',
      badge: 'TOP #1 RELEASE',
      description:
        'Platform web korporat untuk PT Riga Maju Bersama (1ADS) yang menampilkan layanan Out-of-Home (OOH) Advertising, Transit Advertising, Vehicle Branding, dan Digital Printing.',
      image: '/img/1ads.jpg',
      thumbnailMode: 'dark-logo',
      live: 'https://www.1adsagency.com/',
      tech: [
        { img: '/img/globe.svg', name: 'Web Platform' },
        { name: 'Modern UI/UX' },
        { name: 'Responsive' },
        { name: 'SEO Ready' },
      ],
    },
    {
      title: 'Internal Web System — KP2MI',
      client: 'GovTech Internal',
      match: '99% Match',
      year: '2026',
      rating: 'NDA / RESTRICTED',
      badge: 'CLASSIFIED',
      isConfidential: true,
      description:
        'Pengembangan sistem aplikasi web internal di lingkungan Kementerian Pelindungan Pekerja Migran Indonesia (KP2MI) untuk mendukung efisiensi operasional dan pengelolaan data terpusat. Akses publik dan tangkapan layar dibatasi sesuai kebijakan kerahasiaan instansi.',
      image: '/img/kp2mi.png',
      thumbnailMode: 'classified-emblem',
      // Sesuaikan daftar tech stack di bawah dengan teknologi yang kamu pakai di KP2MI
      tech: [
        { name: 'Full-Stack Web' },
        { name: 'RESTful API' },
        { name: 'MySQL' },
        { name: 'Role-Based Auth' },
      ],
    },
    {
      title: 'Personal Portfolio',
      client: 'Farhan Original',
      match: '98% Match',
      year: '2026',
      rating: 'NEXT.JS',
      badge: 'ORIGINAL',
      description:
        'Website portofolio interaktif bergaya sinematik dengan Next.js, TypeScript, Tailwind CSS, dan Framer Motion yang terintegrasi langsung dengan layanan kontak.',
      image: '/img/ss.png',
      thumbnailMode: 'screenshot',
      live: '#beranda',
      repo: 'https://github.com/muhhfarhann',
      tech: firstStack,
    },
  ];

  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.18 } },
  };

  const cardVariants: Variants = {
    hidden: { opacity: 0, y: 40, scale: 0.96 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
    },
  };

  return (
    <section id="portfolio" className="w-full py-20">
      <div className="max-w-7xl mx-auto px-5 sm:px-12">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.5 }}
          className="mb-8 flex items-end justify-between"
        >
          <div>
            <span className="text-xs font-bold uppercase tracking-[0.3em] text-[#E50914] block mb-1">
              FARHAN ORIGINALS &amp; PRODUCTIONS
            </span>
            <h2 className="font-bebas text-4xl sm:text-5xl text-white tracking-wide">
              Featured Releases
            </h2>
          </div>
          <span className="hidden sm:inline-block text-xs text-zinc-400 uppercase tracking-widest">
            {projects.length} Titles in Catalog
          </span>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7"
        >
          {projects.map((p, i) => {
            const isExternal = p.live?.startsWith('http');

            return (
              <motion.article
                key={i}
                variants={cardVariants}
                whileHover={{ y: -10, scale: 1.02 }}
                transition={{ type: 'spring', stiffness: 260, damping: 20 }}
                className="group relative flex flex-col rounded-lg overflow-hidden bg-[#181818] border border-zinc-800 hover:border-zinc-500 shadow-xl hover:shadow-[0_20px_50px_rgba(0,0,0,0.9)] transition-colors"
              >
                {/* Widescreen Thumbnail */}
                <div className="relative overflow-hidden aspect-16/10 bg-black flex items-center justify-center">
                  {p.thumbnailMode === 'classified-emblem' ? (
                    /* Tampilan Khusus Project Internal / Rahasia (Tanpa Screenshot UI) */
                    <div className="relative w-full h-full flex flex-col items-center justify-center bg-linear-to-br from-zinc-950 via-[#1a150e] to-zinc-950">
                      <div className="absolute inset-0 bg-radial from-amber-500/15 via-transparent to-transparent opacity-80 group-hover:opacity-100 transition-opacity duration-500" />

                      {/* Emblem Logo KP2MI */}
                      <div className="relative z-10 w-24 h-24 rounded-2xl bg-white p-3 shadow-[0_0_35px_rgba(245,158,11,0.22)] transition-transform duration-500 group-hover:scale-108">
                        <div className="relative w-full h-full">
                          <Image
                            src={p.image}
                            alt={p.title}
                            fill
                            sizes="96px"
                            className="object-contain"
                          />
                        </div>
                      </div>

                      {/* Pita Restricted Access */}
                      <div className="relative z-10 mt-3 inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded bg-amber-500/10 border border-amber-500/30 text-[10px] font-mono uppercase tracking-widest text-amber-300">
                        <svg
                          width="11"
                          height="11"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2.2"
                        >
                          <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                          <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                        </svg>
                        INTERNAL NETWORK ONLY
                      </div>
                    </div>
                  ) : (
                    /* Tampilan Project Publik & Original */
                    <>
                      {p.thumbnailMode === 'dark-logo' && (
                        <div className="absolute inset-0 bg-radial from-sky-500/15 via-transparent to-transparent opacity-70 group-hover:opacity-100 transition-opacity duration-500" />
                      )}
                      <Image
                        src={p.image}
                        alt={p.title}
                        fill
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                        className={`transition-transform duration-700 group-hover:scale-108 ${
                          p.thumbnailMode === 'dark-logo' ? 'object-contain p-8' : 'object-cover'
                        }`}
                      />
                    </>
                  )}

                  <div className="absolute inset-0 bg-linear-to-t from-[#181818] via-transparent to-transparent pointer-events-none" />

                  {/* Badge Pojok Kiri Atas */}
                  <div className="absolute top-3 left-3 flex items-center gap-1.5 bg-black/80 backdrop-blur-xs border border-zinc-800 px-2.5 py-1 rounded">
                    <span className="font-bebas text-lg text-[#E50914] leading-none">F</span>
                    <span className="text-[10px] font-bold tracking-widest text-white">
                      {p.badge}
                    </span>
                  </div>

                  {/* Kategori Klien Pojok Kanan Atas */}
                  <span className="absolute top-3 right-3 bg-black/75 border border-zinc-700 text-zinc-300 text-[10px] font-semibold uppercase tracking-wider px-2.5 py-1 rounded">
                    {p.client}
                  </span>
                </div>

                {/* Card Body */}
                <div className="p-6 flex-1 flex flex-col">
                  {/* Action Row */}
                  <div className="flex items-center justify-between gap-3 mb-4">
                    <div className="flex flex-wrap items-center gap-2">
                      {p.isConfidential ? (
                        <>
                          <span
                            title="Akses dibatasi khusus jaringan internal instansi"
                            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded bg-zinc-900 border border-amber-500/40 text-amber-400 text-xs font-semibold select-none cursor-not-allowed"
                          >
                            <svg
                              width="13"
                              height="13"
                              viewBox="0 0 24 24"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="2.2"
                            >
                              <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                              <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                            </svg>
                            Internal Only
                          </span>
                          <a
                            href="#kontak"
                            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded bg-[#2a2a2a] hover:bg-zinc-700 border border-zinc-600 text-white text-xs font-medium transition"
                          >
                            Ask Role
                          </a>
                        </>
                      ) : (
                        <>
                          <a
                            href={p.live}
                            target={isExternal ? '_blank' : undefined}
                            rel={isExternal ? 'noopener noreferrer' : undefined}
                            className="inline-flex items-center gap-2 px-4 py-2 rounded bg-white hover:bg-zinc-200 text-black text-xs font-bold transition"
                          >
                            <svg width="14" height="14" viewBox="0 0 24 24" className="fill-current">
                              <path d="M5 3l14 9-14 9V3z" />
                            </svg>
                            Live Site
                          </a>

                          {p.repo ? (
                            <a
                              href={p.repo}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded bg-[#2a2a2a] hover:bg-zinc-700 border border-zinc-600 text-white text-xs font-medium transition"
                            >
                              Code
                            </a>
                          ) : (
                            <span className="inline-flex items-center px-3 py-2 rounded bg-zinc-900 border border-zinc-800 text-zinc-400 text-xs font-medium">
                              Client Web
                            </span>
                          )}
                        </>
                      )}
                    </div>

                    <div className="text-right shrink-0">
                      <span className="block text-xs font-bold text-[#46d369]">{p.match}</span>
                      <span className="block text-[10px] text-zinc-500 font-mono">{p.year}</span>
                    </div>
                  </div>

                  {/* Title & Rating */}
                  <div className="flex flex-wrap items-center gap-2 mb-2">
                    <h3 className="text-lg sm:text-xl font-bold text-white group-hover:text-[#E50914] transition-colors">
                      {p.title}
                    </h3>
                    <span
                      className={`text-[10px] px-1.5 py-0.5 border font-semibold ${
                        p.isConfidential
                          ? 'border-amber-500/50 text-amber-300 bg-amber-500/10'
                          : 'border-zinc-600 text-zinc-300'
                      }`}
                    >
                      {p.rating}
                    </span>
                  </div>

                  <p className="text-sm text-zinc-400 leading-relaxed flex-1">{p.description}</p>

                  {/* Tech Stack Tags */}
                  <div className="mt-5 pt-4 border-t border-zinc-800 flex flex-wrap items-center gap-2">
                    {p.tech.map((t, idx) => (
                      <span
                        key={idx}
                        className="inline-flex items-center gap-1.5 rounded bg-zinc-900 border border-zinc-800 px-2.5 py-1 text-xs text-zinc-300"
                      >
                        {t.img && (
                          <Image
                            src={t.img}
                            alt={t.name}
                            width={14}
                            height={14}
                            className="rounded-xs"
                          />
                        )}
                        {t.name}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.article>
            );
          })}
        </motion.div>

        <DigitCNNLab />
      </div>
    </section>
  );
}