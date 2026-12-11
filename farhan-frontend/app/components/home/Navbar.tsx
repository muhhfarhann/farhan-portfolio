"use client";

import { motion } from "framer-motion";

interface Parameter {
  click: boolean;
  activeSection: string;
  onItemClick?: () => void;
}

const NAV_ITEMS = [
  {
    id: "beranda",
    label: "Home",
    href: "#beranda",
    path: "M23 9v2h-2v7a3 3 0 01-3 3h-4v-6h-4v6H6a3 3 0 01-3-3v-7H1V9l11-7z",
  },
  {
    id: "ai-matcher",
    label: "AI Match",
    href: "#ai-matcher",
    path: "M12 2l2.39 7.26H22l-6.15 4.47 2.35 7.27L12 16.53 5.8 21l2.35-7.27L2 9.26h7.61z",
  },
  {
    id: "portfolio",
    label: "Projects",
    href: "#portfolio",
    path: "M17 6V5a3 3 0 00-3-3h-4a3 3 0 00-3 3v1H2v4a3 3 0 003 3h14a3 3 0 003-3V6zM9 5a1 1 0 011-1h4a1 1 0 011 1v1H9zm10 9a4 4 0 003-1.38V17a3 3 0 01-3 3H5a3 3 0 01-3-3v-4.38A4 4 0 005 14z",
  },
  {
    id: "ml-lab",
    label: "ML Lab",
    href: "#ml-lab",
    path: "M9 3h6v2l3.6 7.59A3 3 0 0115.88 17H8.12a3 3 0 01-2.72-4.41L9 5V3zm2 2v.47L7.21 13.4a1 1 0 00.91 1.6h7.76a1 1 0 00.91-1.6L13 5.47V5h-2z",
  },
  {
    id: "tentang",
    label: "Experience",
    href: "#tentang",
    path: "M3 5a2 2 0 012-2h14a2 2 0 012 2v14a2 2 0 01-2 2H5a2 2 0 01-2-2V5zm4 2v2h10V7H7zm0 4v2h10v-2H7zm0 4v2h6v-2H7z",
  },
  {
    id: "certif",
    label: "Licenses",
    href: "#certif",
    path: "M12 2a7 7 0 014.9 11.97L18 22l-6-3-6 3 1.1-8.03A7 7 0 0112 2zm0 2a5 5 0 100 10 5 5 0 000-10z",
  },
  {
    id: "kontak",
    label: "Message",
    href: "#kontak",
    path: "M16 4H8a7 7 0 000 14h4v4l8.16-5.39A6.78 6.78 0 0023 11a7 7 0 00-7-7z",
  },
];

export default function Navbar({ click, activeSection, onItemClick }: Parameter) {
  return (
    <nav
      className={`${
        click
          ? "absolute right-4 top-16 flex flex-col p-3 bg-white dark:bg-[#1B1F23] border border-[#E0DFDC] dark:border-[#38434F] rounded-xl shadow-xl min-w-52 gap-1"
          : "hidden"
      } md:relative md:top-0 md:right-0 md:flex md:flex-row md:items-center md:gap-1 lg:gap-2 md:p-0 md:bg-transparent md:border-none md:shadow-none z-50`}
    >
      {NAV_ITEMS.map((item) => {
        const isActive = activeSection === item.id;
        return (
          <a
            key={item.id}
            href={item.href}
            onClick={onItemClick}
            className={`relative flex md:flex-col items-center md:justify-center gap-3 md:gap-0.5 px-3 py-2 md:py-1.5 md:min-w-14 lg:min-w-16 rounded-lg md:rounded-none transition-colors ${
              isActive
                ? "text-[#191919] dark:text-white font-semibold bg-[#EDF3F8] md:bg-transparent dark:bg-[#293138] md:dark:bg-transparent"
                : "text-[#666666] dark:text-zinc-400 hover:text-[#191919] dark:hover:text-white hover:bg-[#F4F2EE] md:hover:bg-transparent dark:hover:bg-[#293138] md:dark:hover:bg-transparent"
            }`}
          >
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              className="fill-current shrink-0"
            >
              <path d={item.path} />
            </svg>
            <span className="text-xs md:text-[11px] leading-none whitespace-nowrap">
              {item.label}
            </span>
            {isActive && (
              <motion.span
                layoutId="linkedinNavIndicator"
                className="hidden md:block absolute -bottom-1.5 left-1 right-1 h-0.5 bg-[#191919] dark:bg-white rounded-full"
              />
            )}
          </a>
        );
      })}
    </nav>
  );
}
