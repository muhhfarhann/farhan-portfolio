"use client";

import { useRef } from "react";
import Image from "next/image";
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
} from "framer-motion";
import { ViewerProfile, VIEWER_PROFILES } from "./ProfileIntro";

interface ProfileSidebarProps {
  viewer: ViewerProfile;
  onSelectViewer: (profile: ViewerProfile) => void;
  feedbackCount: number;
}

const SKILLS_BY_ROLE: Record<ViewerProfile["id"], string[]> = {
  recruiter: [
    "Full-Stack Web",
    "Next.js & React",
    "TypeScript",
    "PHP & Laravel",
    "Node.js & Express",
    "MySQL & MongoDB",
    "RESTful API",
    "Git Workflow",
    "Python NumPy ML",
  ],
  client: [
    "Company Profile",
    "SEO Ready Web",
    "Responsive UI/UX",
    "Internal Portal",
    "NDA Compliance",
    "REST API & DB",
    "Next.js Speed",
    "Mini-OCR AI",
    "Production Deploy",
  ],
  developer: [
    "Next.js App Router",
    "TypeScript 5",
    "React 18",
    "Tailwind CSS v4",
    "Pure NumPy CNN/MLP",
    "TF-IDF + Char4",
    "Framer Motion",
    "Express & Firebase",
    "Laravel & MySQL",
  ],
};

export default function ProfileSidebar({
  viewer,
  onSelectViewer,
  feedbackCount,
}: ProfileSidebarProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const dragX = useMotionValue(0);
  const dragY = useMotionValue(0);
  const springX = useSpring(dragX, { stiffness: 320, damping: 20, mass: 0.6 });
  const springY = useSpring(dragY, { stiffness: 320, damping: 20, mass: 0.6 });
  const rotateX = useTransform(springY, [-120, 120], [16, -16]);
  const rotateY = useTransform(springX, [-120, 120], [-16, 16]);
  const stringPath = useTransform([springX, springY], (latest: number[]) => {
    const x = latest[0];
    const y = latest[1];
    const controlX = 90 + x * 0.4;
    const controlY = 26 + Math.abs(y) * 0.35;
    return `M90 0 Q ${controlX} ${controlY}, ${90 + x} ${52 + y}`;
  });

  const skills = SKILLS_BY_ROLE[viewer.id] ?? SKILLS_BY_ROLE.recruiter;

  return (
    <aside className="space-y-4 lg:sticky lg:top-20">
      {/* 1. Viewing Perspective Switcher */}
      <div className="li-card p-4">
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-sm font-bold text-[#191919] dark:text-white">
            Sudut Pandang Profil
          </h2>
          <span className="text-[10px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded-full bg-[#EDF3F8] dark:bg-[#293138] text-[#0A66C2] dark:text-[#70B5F9]">
            Live Sync
          </span>
        </div>
        <div className="space-y-2">
          {VIEWER_PROFILES.map((p) => {
            const active = p.id === viewer.id;
            return (
              <button
                key={p.id}
                type="button"
                onClick={() => onSelectViewer(p)}
                className={`w-full flex items-center gap-3 p-2.5 rounded-lg border text-left transition cursor-pointer ${
                  active
                    ? "bg-[#EDF3F8] dark:bg-[#232D38] border-[#0A66C2] dark:border-[#70B5F9]"
                    : "bg-transparent border-[#E0DFDC] dark:border-[#38434F] hover:bg-[#F4F2EE] dark:hover:bg-[#252B31]"
                }`}
              >
                <div className="relative w-9 h-9 rounded-full overflow-hidden border border-[#E0DFDC] dark:border-[#38434F] shrink-0">
                  <Image
                    src={p.avatar}
                    alt={p.name}
                    fill
                    sizes="36px"
                    className="object-cover"
                  />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="text-xs font-bold text-[#191919] dark:text-white truncate">
                    {p.name}
                  </div>
                  <div className="text-[11px] text-[#666666] dark:text-zinc-400 truncate">
                    {p.role}
                  </div>
                </div>
                {active && (
                  <span className="w-2 h-2 rounded-full bg-[#0A66C2] dark:bg-[#70B5F9] shrink-0" />
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* 2. Draggable Digital LinkedIn Member Badge */}
      <div className="li-card p-5 flex flex-col items-center overflow-hidden">
        <div className="w-full flex items-center justify-between mb-1">
          <span className="text-xs font-bold text-[#191919] dark:text-white">
            Interactive Member Pass
          </span>
          <span className="text-[10px] font-mono-ml text-[#666666] dark:text-zinc-400">
            Drag me ✦
          </span>
        </div>

        <div className="relative w-full flex justify-center pt-10 pb-2">
          <motion.svg
            className="absolute top-0"
            width="180"
            height="90"
            viewBox="0 0 180 90"
          >
            <motion.path
              d={stringPath}
              stroke="#0A66C2"
              strokeWidth="3"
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
            whileHover={{ scale: 1.03 }}
            className="relative w-56 rounded-xl bg-linear-to-br from-white via-[#F9FAFB] to-[#EDF3F8] dark:from-[#232930] dark:via-[#1B1F23] dark:to-[#18222D] border border-[#D4E3F1] dark:border-[#38434F] p-4 shadow-md hover:border-[#0A66C2] cursor-grab active:cursor-grabbing transition-colors"
          >
            <div className="absolute -top-2.5 left-1/2 -translate-x-1/2 w-6 h-3 rounded-full bg-white dark:bg-[#1B1F23] border-2 border-[#0A66C2]" />

            <div className="flex items-center justify-between text-[10px] font-bold uppercase tracking-wider text-[#666666] dark:text-zinc-400 mb-3">
              <span className="text-[#0A66C2] dark:text-[#70B5F9] font-extrabold">
                MF • VERIFIED
              </span>
              <span className="px-1.5 py-0.5 rounded bg-[#057642]/12 text-[#057642] dark:text-emerald-400">
                2026
              </span>
            </div>

            <div className="w-20 h-20 mx-auto rounded-full overflow-hidden border-2 border-[#0A66C2] shadow-sm">
              <Image
                src="/img/911.png"
                alt="Muhammad Farhan"
                width={160}
                height={160}
                className="object-cover w-full h-full pointer-events-none"
              />
            </div>

            <div className="text-center mt-3">
              <p className="text-sm font-bold text-[#191919] dark:text-white">
                Muhammad Farhan
              </p>
              <p className="text-[11px] font-medium text-[#0A66C2] dark:text-[#70B5F9]">
                Full-Stack &amp; Custom ML
              </p>
              <div className="mt-3 pt-2 border-t border-[#E0DFDC] dark:border-[#38434F] flex items-center justify-between text-[10px] font-mono-ml text-[#666666] dark:text-zinc-400">
                <span>JKT-ID</span>
                <span>GPA 3.58</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* 3. In-House ML Telemetry Card */}
      <div className="li-card p-4 space-y-3">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-bold text-[#191919] dark:text-white">
            In-House ML Engine
          </h3>
          <span className="text-[10px] font-mono-ml px-2 py-0.5 rounded bg-[#057642]/12 text-[#057642] dark:text-emerald-400 font-semibold">
            Pure NumPy → TS
          </span>
        </div>

        <div className="space-y-2 text-xs">
          <div className="p-2.5 rounded-lg bg-[#F9FAFB] dark:bg-[#23282E] border border-[#E0DFDC] dark:border-[#38434F]">
            <div className="flex items-center justify-between font-semibold text-[#191919] dark:text-white">
              <span>NLP Intent MLP v2</span>
              <span className="text-[#057642] dark:text-emerald-400 font-mono-ml">
                89.75% CV
              </span>
            </div>
            <p className="text-[11px] text-[#666666] dark:text-zinc-400 mt-0.5">
              8 Intents • Word+Char4 TF-IDF • 115,088 Params
            </p>
          </div>

          <div className="p-2.5 rounded-lg bg-[#F9FAFB] dark:bg-[#23282E] border border-[#E0DFDC] dark:border-[#38434F]">
            <div className="flex items-center justify-between font-semibold text-[#191919] dark:text-white">
              <span>Multi-Digit MNIST CNN</span>
              <span className="text-[#057642] dark:text-emerald-400 font-mono-ml">
                98.45% Test
              </span>
            </div>
            <p className="text-[11px] text-[#666666] dark:text-zinc-400 mt-0.5">
              2× Conv2D+MaxPool • 10,918 Params • Browser OCR
            </p>
          </div>
        </div>

        {feedbackCount > 0 && (
          <div className="text-[11px] font-medium text-[#0A66C2] dark:text-[#70B5F9] pt-1">
            ✓ {feedbackCount} feedback ML tercatat di sesi ini
          </div>
        )}
      </div>

      {/* 4. Top Skills Card (Ordered by Viewer Role) */}
      <div className="li-card p-4">
        <h3 className="text-sm font-bold text-[#191919] dark:text-white mb-2.5">
          Top Skills ({viewer.name.split(" ")[0]})
        </h3>
        <div className="flex flex-wrap gap-1.5">
          {skills.map((skill) => (
            <span
              key={skill}
              className="px-2.5 py-1 rounded-full bg-[#F4F2EE] dark:bg-[#293138] border border-[#E0DFDC] dark:border-[#38434F] text-[11px] font-medium text-[#191919] dark:text-zinc-200"
            >
              {skill}
            </span>
          ))}
        </div>
      </div>

      {/* 5. Quick Connect Links */}
      <div className="li-card p-4">
        <h3 className="text-sm font-bold text-[#191919] dark:text-white mb-2.5">
          Tautan Langsung
        </h3>
        <div className="grid grid-cols-2 gap-2 text-xs">
          <a
            href="https://github.com/muhhfarhann"
            target="_blank"
            rel="noreferrer"
            className="flex items-center justify-between px-3 py-2 rounded-lg border border-[#E0DFDC] dark:border-[#38434F] hover:border-[#0A66C2] hover:text-[#0A66C2] dark:hover:text-[#70B5F9] transition font-medium"
          >
            <span>GitHub</span>
            <span>↗</span>
          </a>
          <a
            href="https://wa.me/62895326257069"
            target="_blank"
            rel="noreferrer"
            className="flex items-center justify-between px-3 py-2 rounded-lg border border-[#E0DFDC] dark:border-[#38434F] hover:border-[#057642] hover:text-[#057642] dark:hover:text-emerald-400 transition font-medium"
          >
            <span>WhatsApp</span>
            <span>↗</span>
          </a>
          <a
            href="https://instagram.com/muhhfrhnnn"
            target="_blank"
            rel="noreferrer"
            className="flex items-center justify-between px-3 py-2 rounded-lg border border-[#E0DFDC] dark:border-[#38434F] hover:border-[#0A66C2] hover:text-[#0A66C2] dark:hover:text-[#70B5F9] transition font-medium"
          >
            <span>Instagram</span>
            <span>↗</span>
          </a>
          <a
            href="mailto:mf333285@gmail.com"
            className="flex items-center justify-between px-3 py-2 rounded-lg border border-[#E0DFDC] dark:border-[#38434F] hover:border-[#0A66C2] hover:text-[#0A66C2] dark:hover:text-[#70B5F9] transition font-medium"
          >
            <span>Email</span>
            <span>↗</span>
          </a>
        </div>
      </div>
    </aside>
  );
}
