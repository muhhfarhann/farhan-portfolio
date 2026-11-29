"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, Variants } from "framer-motion";

const images = [
  {
    img: "/img/zahir.png",
    title: "zahir",
    name: "Zahir International",
    topic: "Basis Data",
    materi: "Database Architecture",
    year: "2024",
  },
  {
    img: "/img/bsi.png",
    title: "bsi",
    name: "Universitas Bina Sarana Informatika",
    topic: "Software Development",
    materi: "Fullstack Web Developer",
    year: "2024",
  },
  {
    img: "/img/dicoding.png",
    title: "dicoding",
    name: "Dicoding Indonesia",
    topic: "Front & Backend",
    materi: "Fullstack Web Developer",
    year: "2025",
  },
  {
    img: "/img/dicoding.png",
    title: "IdCamp",
    name: "IDCamp x Dicoding",
    topic: "Front & Backend",
    materi: "Fullstack Web Developer",
    year: "2024",
  },
];

export default function Certification() {
  const sliderRef = useRef<HTMLDivElement>(null);

  const scrollCarousel = (dir: "left" | "right") => {
    if (!sliderRef.current) return;
    const offset = dir === "left" ? -360 : 360;
    sliderRef.current.scrollBy({ left: offset, behavior: "smooth" });
  };

  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.14 } },
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, x: 40 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] },
    },
  };

  return (
    <section id="certif" className="w-full py-20 overflow-hidden">
      <div className="max-w-7xl mx-auto px-5 sm:px-12">
        {/* Row Header + Tombol Panah Geser */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          className="flex items-end justify-between mb-8"
        >
          <div>
            <span className="text-xs font-bold uppercase tracking-[0.3em] text-[#E50914] block mb-1">
              CRITICALLY ACCLAIMED
            </span>
            <h2 className="font-bebas text-4xl sm:text-5xl text-white tracking-wide">
              Certificates &amp; Achievements
            </h2>
          </div>

          <div className="hidden sm:flex items-center gap-2">
            <button
              type="button"
              onClick={() => scrollCarousel("left")}
              aria-label="Scroll Left"
              className="w-10 h-10 rounded-full bg-zinc-900 border border-zinc-700 hover:border-white text-white flex items-center justify-center transition cursor-pointer"
            >
              ‹
            </button>
            <button
              type="button"
              onClick={() => scrollCarousel("right")}
              aria-label="Scroll Right"
              className="w-10 h-10 rounded-full bg-zinc-900 border border-zinc-700 hover:border-white text-white flex items-center justify-center transition cursor-pointer"
            >
              ›
            </button>
          </div>
        </motion.div>

        {/* Horizontal Carousel */}
        <motion.div
          ref={sliderRef}
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-40px" }}
          className="flex gap-5 overflow-x-auto no-scrollbar snap-x snap-mandatory py-4"
        >
          {images.map((item, i) => (
            <motion.article
              key={i}
              variants={itemVariants}
              whileHover={{ y: -8, scale: 1.04 }}
              transition={{ type: "spring", stiffness: 280, damping: 20 }}
              className="group relative snap-start shrink-0 w-80 sm:w-88 rounded-md bg-[#181818] border border-zinc-800 hover:border-[#E50914]/80 p-6 shadow-lg hover:shadow-[0_16px_40px_rgba(229,9,20,0.18)] transition-colors"
            >
              {/* Top Ribbon */}
              <div className="flex items-center justify-between mb-5">
                <span className="px-2 py-0.5 bg-[#E50914] text-white text-[10px] font-bold uppercase tracking-widest rounded-xs">
                  CERTIFIED
                </span>
                <span className="text-xs font-mono text-zinc-400">
                  {item.year}
                </span>
              </div>

              <div className="flex items-center gap-4">
                <div className="relative w-14 h-14 rounded-md bg-white p-1.5 shrink-0 overflow-hidden">
                  <Image
                    src={item.img}
                    alt={item.title}
                    fill
                    sizes="56px"
                    className="object-contain p-1"
                  />
                </div>
                <div className="min-w-0">
                  <h3 className="text-white font-bold text-base truncate group-hover:text-[#E50914] transition-colors">
                    {item.name}
                  </h3>
                  <p className="text-[#46d369] text-xs font-semibold mt-0.5">
                    {item.topic}
                  </p>
                </div>
              </div>

              <p className="mt-5 text-sm text-zinc-400">
                Track:{" "}
                <span className="text-zinc-200 font-medium">{item.materi}</span>
              </p>

              <div className="mt-6 pt-4 border-t border-zinc-800 flex items-center justify-between">
                <button
                  type="button"
                  disabled
                  className="inline-flex items-center gap-1.5 rounded bg-zinc-800 px-3.5 py-1.5 text-xs font-semibold text-zinc-400 cursor-not-allowed"
                >
                  Credential Soon
                </button>
                <span className="text-[11px] text-zinc-500 uppercase tracking-wider">
                  Verified
                </span>
              </div>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
