"use client";

import Image from "next/image";
import { motion, Variants } from "framer-motion";

interface ClientItem {
  id: string;
  name: string;
  shortName: string;
  sector: string;
  logo: string;
  logoBg: string;
  url: string;
}

const clients: ClientItem[] = [
  {
    id: "riga-maju-bersama",
    name: "PT Riga Maju Bersama (1ADS)",
    shortName: "1ADS Agency",
    sector: "OOH Advertising & Digital Printing",
    logo: "/img/1ads.jpg",
    logoBg: "bg-black border-zinc-800",
    url: "https://www.1adsagency.com/",
  },
  {
    id: "kp2mi",
    name: "KP2MI",
    shortName: "Kementerian Pelindungan Pekerja Migran Indonesia",
    sector: "Instansi Pemerintah Republik Indonesia",
    logo: "/img/kp2mi.png",
    logoBg: "bg-white border-zinc-200",
    url: "https://www.kp2mi.go.id/",
  },
];

export default function Client() {
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.18 },
    },
  };

  const cardVariants: Variants = {
    hidden: { opacity: 0, y: 30, scale: 0.96 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] },
    },
  };

  return (
    <section id="clients" className="w-full py-20 border-y border-zinc-900">
      <div className="max-w-7xl mx-auto px-5 sm:px-12">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10"
        >
          <div>
            <span className="text-xs font-bold uppercase tracking-[0.3em] text-[#E50914] block mb-1">
              STUDIO CO-PRODUCTIONS
            </span>
            <h2 className="font-bebas text-4xl sm:text-5xl text-white tracking-wide">
              Partners &amp; Clients
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-zinc-400 max-w-md">
            Dipercaya oleh perusahaan swasta dan instansi pemerintah dalam
            pengembangan solusi digital.
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-40px" }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6"
        >
          {clients.map((client, idx) => (
            <motion.a
              key={client.id}
              href={client.url}
              target="_blank"
              rel="noopener noreferrer"
              variants={cardVariants}
              whileHover={{ y: -8, scale: 1.02 }}
              transition={{ type: "spring", stiffness: 260, damping: 20 }}
              className="group relative flex flex-col justify-between rounded-lg bg-[#181818] hover:bg-[#202020] border border-zinc-800 hover:border-[#E50914]/80 p-6 shadow-lg hover:shadow-[0_18px_45px_rgba(229,9,20,0.16)] transition-colors"
            >
              <div>
                {/* Header Label */}
                <div className="flex items-center justify-between mb-6">
                  <span className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-widest text-[#46d369]">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#46d369]" />
                    OFFICIAL PARTNER 0{idx + 1}
                  </span>
                  <span className="text-xs text-zinc-500 group-hover:text-white transition">
                    ↗
                  </span>
                </div>

                {/* Logo Showcase Frame */}
                <div
                  className={`relative w-full h-36 rounded-md border ${client.logoBg} flex items-center justify-center p-5 overflow-hidden mb-6`}
                >
                  <div className="relative w-full h-full">
                    <Image
                      src={client.logo}
                      alt={client.name}
                      fill
                      sizes="(max-width: 768px) 80vw, 300px"
                      className="object-contain transition-transform duration-500 group-hover:scale-108"
                    />
                  </div>
                </div>

                {/* Client Details */}
                <h3 className="text-lg sm:text-xl font-bold text-white group-hover:text-[#E50914] transition-colors">
                  {client.name}
                </h3>
                <p className="text-xs font-medium text-zinc-300 mt-1">
                  {client.shortName}
                </p>
              </div>

              <div className="mt-5 pt-4 border-t border-zinc-800/90 flex items-center justify-between text-xs text-zinc-400">
                <span className="truncate">{client.sector}</span>
              </div>
            </motion.a>
          ))}

          {/* Slot ke-3: Call to Action untuk Calon Client Berikutnya */}
          <motion.a
            href="#kontak"
            variants={cardVariants}
            whileHover={{ y: -6 }}
            className="group flex flex-col justify-between rounded-lg bg-linear-to-br from-[#181818] via-[#1f1214] to-[#141414] border border-dashed border-zinc-700 hover:border-[#E50914] p-6 transition-colors"
          >
            <div>
              <span className="inline-block px-2 py-0.5 bg-[#E50914] text-white text-[10px] font-bold uppercase tracking-widest rounded-xs mb-5">
                OPEN CASTING
              </span>
              <div className="w-full h-36 rounded-md bg-black/40 border border-zinc-800/80 flex flex-col items-center justify-center mb-6">
                <span className="font-bebas text-4xl text-zinc-500 group-hover:text-[#E50914] transition-colors">
                  + YOUR BRAND
                </span>
                <span className="text-[11px] text-zinc-500">
                  Next Co-Production
                </span>
              </div>
              <h3 className="text-lg sm:text-xl font-bold text-white">
                Become Our Next Partner
              </h3>
              <p className="text-xs text-zinc-400 mt-1 leading-relaxed">
                Siap berkolaborasi membangun website korporat, portal instansi,
                atau sistem kustom berikutnya.
              </p>
            </div>

            <div className="mt-5 pt-4 border-t border-zinc-800/90 flex items-center justify-between text-xs font-semibold text-[#E50914]">
              <span>Start a Project</span>
              <span className="group-hover:translate-x-1 transition-transform">
                →
              </span>
            </div>
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
}
