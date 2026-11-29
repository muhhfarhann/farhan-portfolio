"use client";

import {
  motion,
  AnimatePresence,
  useMotionValue,
  useTransform,
  useSpring,
} from "framer-motion";
import { useRef } from "react";
import Image from "next/image";

interface Parameter {
  index: number;
  text: string[];
  viewerName?: string;
}

export default function Hero({
  index,
  text,
  viewerName = "Recruiter",
}: Parameter) {
  const cardRef = useRef<HTMLDivElement>(null);
  const dragX = useMotionValue(0);
  const dragY = useMotionValue(0);
  const springX = useSpring(dragX, { stiffness: 320, damping: 18, mass: 0.6 });
  const springY = useSpring(dragY, { stiffness: 320, damping: 18, mass: 0.6 });
  const rotateX = useTransform(springY, [-150, 150], [20, -20]);
  const rotateY = useTransform(springX, [-150, 150], [-20, 20]);
  const stringPath = useTransform([springX, springY], (latest: number[]) => {
    const x = latest[0];
    const y = latest[1];
    const controlX = 100 + x * 0.4;
    const controlY = 40 + Math.abs(y) * 0.4;
    return `M100 0 Q ${controlX} ${controlY}, ${100 + x} ${95 + y}`;
  });

  return (
    <section
      id="beranda"
      className="relative w-full min-h-screen flex items-center pt-28 pb-20 overflow-hidden"
    >
      {/* Background Cinematic Backdrop + Vignette Bawah */}
      <div className="absolute inset-0 -z-10 bg-[url('https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=2560&auto=format&fit=crop')] bg-cover bg-center opacity-25 scale-105" />
      <div className="absolute inset-0 -z-10 bg-linear-to-r from-[#141414] via-[#141414]/85 to-transparent" />
      <div className="absolute inset-0 -z-10 bg-linear-to-t from-[#141414] via-transparent to-black/60" />

      <div className="max-w-7xl w-full mx-auto px-5 sm:px-12">
        <div className="flex flex-col-reverse lg:flex-row items-center justify-between gap-12">
          {/* LEFT: NETFLIX BILLBOARD DETAILS */}
          <motion.div
            initial={{ opacity: 0, x: -35 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="w-full lg:w-3/5 z-10"
          >
            {/* F SERIES Label */}
            <div className="flex items-center gap-2.5 mb-3">
              <span className="font-bebas text-2xl text-[#E50914] leading-none">
                F
              </span>
              <span className="text-xs font-bold tracking-[0.35em] text-zinc-300 uppercase">
                SERIES • FOR {viewerName.toUpperCase()}
              </span>
            </div>

            {/* Giant Title */}
            <h1 className="font-bebas text-6xl sm:text-7xl md:text-8xl text-white leading-[0.95] drop-shadow-2xl">
              MUHAMMAD FARHAN
            </h1>

            {/* Metadata Row ala Netflix */}
            <div className="flex flex-wrap items-center gap-3 mt-4 text-xs sm:text-sm font-semibold">
              <span className="text-[#46d369] font-bold">99% Match</span>
              <span className="text-zinc-400">2026</span>
              <span className="px-1.5 py-0.5 border border-zinc-500 text-zinc-200 text-[11px] leading-none">
                FULL-STACK
              </span>
              <span className="text-zinc-300">3 Seasons</span>
              <span className="px-1.5 py-0.5 rounded-xs border border-zinc-600 text-[10px] text-zinc-300">
                4K HDR
              </span>
            </div>

            {/* Top #1 Badge + Rotating Tech Subtitle */}
            <div className="mt-5 flex items-center gap-3">
              <div className="flex flex-col items-center justify-center bg-[#E50914] text-white font-bebas px-2 py-0.5 rounded-xs leading-none">
                <span className="text-[9px] tracking-wider">TOP</span>
                <span className="text-base">10</span>
              </div>

              <div className="h-8 overflow-hidden flex items-center">
                <AnimatePresence mode="wait">
                  <motion.span
                    key={text[index]}
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -16 }}
                    transition={{ duration: 0.35, ease: "easeOut" }}
                    className="text-base sm:text-lg font-bold text-white"
                  >
                    #1 in {text[index]} Today
                  </motion.span>
                </AnimatePresence>
              </div>
            </div>

            {/* Synopsis */}
            <p className="mt-4 text-zinc-300 text-sm sm:text-base max-w-xl leading-relaxed">
              Dari fondasi akademik Teknologi Informasi hingga pengalaman nyata
              di Kementerian Dalam Negeri dan spesialisasi MERN Stack. Siap
              merancang aplikasi web modern yang cepat, skalabel, dan berkelas
              produksi.
            </p>

            {/* Netflix Action Buttons */}
            <div className="mt-8 flex flex-wrap items-center gap-3 sm:gap-4">
              <motion.a
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.97 }}
                href="#kontak"
                className="inline-flex items-center gap-2.5 px-7 py-3 bg-white hover:bg-zinc-200 text-black font-bold text-sm sm:text-base rounded transition shadow-lg"
              >
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  className="fill-current"
                >
                  <path d="M5 3l14 9-14 9V3z" />
                </svg>
                Hire Me
              </motion.a>

              <motion.a
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.97 }}
                href="#tentang"
                className="inline-flex items-center gap-2.5 px-7 py-3 bg-zinc-600/70 hover:bg-zinc-600/50 backdrop-blur-md text-white font-semibold text-sm sm:text-base rounded transition"
              >
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                >
                  <circle cx="12" cy="12" r="10" />
                  <line x1="12" y1="16" x2="12" y2="12" />
                  <line x1="12" y1="8" x2="12.01" y2="8" />
                </svg>
                More Info
              </motion.a>
            </div>
          </motion.div>

          {/* RIGHT: DRAGGABLE 3D NETFLIX STUDIO VIP LANYARD */}
          <motion.div
            initial={{ opacity: 0, y: -30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.2 }}
            className="relative w-full lg:w-2/5 flex justify-center items-center"
          >
            <motion.svg
              className="absolute top-0"
              width="200"
              height="200"
              viewBox="0 0 200 200"
            >
              <motion.path
                d={stringPath}
                stroke="#E50914"
                strokeWidth="3.5"
                fill="transparent"
                strokeLinecap="round"
              />
            </motion.svg>

            <motion.div
              ref={cardRef}
              drag
              dragMomentum={false}
              style={{
                x: springX,
                y: springY,
                rotateX,
                rotateY,
                transformStyle: "preserve-3d",
              }}
              onDrag={(_, info) => {
                dragX.set(info.offset.x);
                dragY.set(info.offset.y);
              }}
              onDragEnd={() => {
                dragX.set(0);
                dragY.set(0);
              }}
              whileHover={{ scale: 1.04 }}
              className="relative mt-16 w-64 bg-[#181818] rounded-2xl border border-zinc-700/90 p-6 shadow-[0_25px_60px_rgba(0,0,0,0.85)] hover:border-[#E50914]/70 cursor-grab active:cursor-grabbing transition-colors"
            >
              {/* Lanyard Hole */}
              <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 w-7 h-3.5 bg-zinc-900 rounded-full border-2 border-[#E50914]" />

              <div className="flex items-center justify-between text-[10px] font-bold uppercase tracking-widest text-zinc-400 mb-4">
                <span className="text-[#E50914] font-bebas text-lg tracking-wider">
                  FARHAN
                </span>
                <span className="px-2 py-0.5 bg-zinc-800 rounded text-zinc-300">
                  ALL ACCESS
                </span>
              </div>

              <div className="w-28 h-28 mx-auto rounded-md overflow-hidden border-2 border-[#E50914] shadow-lg bg-zinc-900">
                <Image
                  src="/img/911.png"
                  alt="Muhammad Farhan"
                  width={300}
                  height={300}
                  className="object-cover w-full h-full pointer-events-none"
                />
              </div>

              <div className="text-center mt-4">
                <h2 className="font-bebas text-2xl text-white tracking-wider">
                  MUHAMMAD FARHAN
                </h2>
                <p className="text-xs text-[#E50914] font-semibold uppercase tracking-widest mt-0.5">
                  Full-Stack Showrunner
                </p>
                <div className="mt-4 pt-3 border-t border-zinc-800 flex items-center justify-between text-[10px] text-zinc-500 font-mono">
                  <span>SINCE 2022</span>
                  <span>DRAG PASS ✦</span>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
