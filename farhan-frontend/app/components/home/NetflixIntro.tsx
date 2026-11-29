"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";

export interface ViewerProfile {
  id: string;
  name: string;
  role: string;
  avatar: string;
  accent: string;
}

export const VIEWER_PROFILES: ViewerProfile[] = [
  {
    id: "recruiter",
    name: "Recruiter / HR",
    role: "Hiring Mode",
    avatar: "/img/911.png",
    accent: "group-hover:border-[#E50914]",
  },
  {
    id: "client",
    name: "Client / Partner",
    role: "Project Inquiry",
    avatar: "/img/ironman.png",
    accent: "group-hover:border-red-500",
  },
  {
    id: "developer",
    name: "Tech Explorer",
    role: "Code & Stack",
    avatar: "/img/people.png",
    accent: "group-hover:border-zinc-200",
  },
];

interface NetflixIntroProps {
  onComplete: (profile: ViewerProfile) => void;
}

export default function NetflixIntro({ onComplete }: NetflixIntroProps) {
  const [stage, setStage] = useState<"tudum" | "profiles">("tudum");

  // Synthesized subtle cinematic bass chord menggunakan Web Audio API
  const playCinemaSound = () => {
    try {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext })
          .webkitAudioContext;
      const ctx = new AudioCtx();
      const now = ctx.currentTime;

      const osc1 = ctx.createOscillator();
      const osc2 = ctx.createOscillator();
      const gain = ctx.createGain();

      osc1.type = "triangle";
      osc2.type = "sine";
      osc1.frequency.setValueAtTime(65.41, now); // C2 deep bass
      osc1.frequency.exponentialRampToValueAtTime(130.81, now + 0.35);
      osc2.frequency.setValueAtTime(196.0, now + 0.15); // G3

      gain.gain.setValueAtTime(0.001, now);
      gain.gain.exponentialRampToValueAtTime(0.25, now + 0.08);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 1.4);

      osc1.connect(gain);
      osc2.connect(gain);
      gain.connect(ctx.destination);

      osc1.start(now);
      osc2.start(now + 0.15);
      osc1.stop(now + 1.45);
      osc2.stop(now + 1.45);
    } catch {
      // Abaikan jika browser memblokir audio sebelum interaksi
    }
  };

  useEffect(() => {
    const timer = setTimeout(() => {
      setStage("profiles");
    }, 3100);
    return () => clearTimeout(timer);
  }, []);

  const handleSelectProfile = (profile: ViewerProfile) => {
    playCinemaSound();
    onComplete(profile);
  };

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.06 }}
      transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
      className="fixed inset-0 z-100 flex items-center justify-center bg-black overflow-hidden select-none"
    >
      <AnimatePresence mode="wait">
        {stage === "tudum" ? (
          <motion.div
            key="tudum-stage"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, scale: 3.2, filter: "blur(12px)" }}
            transition={{ duration: 0.7, ease: [0.4, 0, 0.2, 1] }}
            className="relative flex flex-col items-center justify-center w-full h-full"
          >
            {/* Efek Spektrum Garis Cahaya Vertikal Khas Netflix */}
            <motion.div
              initial={{ opacity: 0, scaleY: 0 }}
              animate={{ opacity: [0, 0.7, 0], scaleY: [0.2, 1.4, 1.8] }}
              transition={{
                duration: 2.6,
                times: [0, 0.5, 1],
                ease: "easeInOut",
              }}
              className="absolute inset-0 flex items-center justify-center pointer-events-none"
            >
              <div className="w-72 h-full bg-linear-to-t from-transparent via-[#E50914]/35 to-transparent blur-3xl" />
              <div className="w-2 h-full bg-[#E50914]/60 blur-sm mx-1" />
              <div className="w-1 h-full bg-amber-400/40 blur-xs mx-2" />
              <div className="w-3 h-full bg-red-600/50 blur-md mx-1" />
            </motion.div>

            {/* Animasi Logo FARHAN */}
            <motion.div
              initial={{ scale: 0.6, opacity: 0, letterSpacing: "0.02em" }}
              animate={{
                scale: [0.6, 1, 1.08],
                opacity: [0, 1, 1],
                letterSpacing: ["0.02em", "0.18em", "0.24em"],
              }}
              transition={{ duration: 2.4, ease: [0.16, 1, 0.3, 1] }}
              className="relative z-10 flex flex-col items-center"
            >
              <span className="font-bebas text-6xl sm:text-8xl md:text-9xl text-[#E50914] drop-shadow-[0_0_45px_rgba(229,9,20,0.85)]">
                FARHAN
              </span>
              <motion.div
                initial={{ width: 0, opacity: 0 }}
                animate={{ width: "100%", opacity: 1 }}
                transition={{ delay: 0.7, duration: 1.1, ease: "easeOut" }}
                className="h-1 bg-linear-to-r from-transparent via-[#E50914] to-transparent mt-1"
              />
              <motion.p
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.1, duration: 0.6 }}
                className="mt-4 text-xs sm:text-sm uppercase tracking-[0.4em] text-zinc-400 font-medium"
              >
                A Full-Stack Original
              </motion.p>
            </motion.div>

            <button
              type="button"
              onClick={() => setStage("profiles")}
              className="absolute bottom-10 right-8 text-xs uppercase tracking-widest text-zinc-500 hover:text-white border border-zinc-800 hover:border-zinc-500 px-4 py-2 rounded transition"
            >
              Skip Intro
            </button>
          </motion.div>
        ) : (
          <motion.div
            key="profiles-stage"
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="flex flex-col items-center justify-center px-6 text-center max-w-4xl w-full"
          >
            <motion.h1
              initial={{ opacity: 0, y: -16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="text-3xl sm:text-5xl font-medium text-white tracking-tight mb-10 sm:mb-12"
            >
              Who&apos;s watching?
            </motion.h1>

            <div className="flex flex-wrap items-center justify-center gap-6 sm:gap-10">
              {VIEWER_PROFILES.map((profile, idx) => (
                <motion.button
                  key={profile.id}
                  type="button"
                  initial={{ opacity: 0, y: 25 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    delay: idx * 0.12,
                    type: "spring",
                    stiffness: 160,
                    damping: 18,
                  }}
                  whileHover={{ y: -6, scale: 1.05 }}
                  whileTap={{ scale: 0.96 }}
                  onClick={() => handleSelectProfile(profile)}
                  className="group flex flex-col items-center focus:outline-none cursor-pointer"
                >
                  <div
                    className={`relative w-28 h-28 sm:w-36 sm:h-36 rounded-md overflow-hidden bg-zinc-900 border-2 border-transparent ${profile.accent} transition-all duration-300 shadow-2xl group-hover:shadow-[0_0_30px_rgba(229,9,20,0.3)]`}
                  >
                    <Image
                      src={profile.avatar}
                      alt={profile.name}
                      fill
                      sizes="144px"
                      className="object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-linear-to-t from-black/70 via-transparent to-transparent" />
                    <span className="absolute bottom-2 left-2 right-2 text-[10px] uppercase tracking-widest text-zinc-300 bg-black/60 backdrop-blur-xs py-0.5 px-1.5 rounded">
                      {profile.role}
                    </span>
                  </div>
                  <span className="mt-3 text-sm sm:text-base text-zinc-400 group-hover:text-white font-medium transition-colors">
                    {profile.name}
                  </span>
                </motion.button>
              ))}
            </div>

            <motion.button
              type="button"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              onClick={() => handleSelectProfile(VIEWER_PROFILES[0])}
              className="mt-14 px-6 py-2 border border-zinc-600 text-zinc-400 hover:text-white hover:border-white text-xs sm:text-sm uppercase tracking-[0.2em] transition duration-300 cursor-pointer"
            >
              Enter Direct to Home
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
