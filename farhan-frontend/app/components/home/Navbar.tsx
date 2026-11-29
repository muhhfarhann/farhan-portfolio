"use client";

import { motion } from "framer-motion";

interface Parameter {
  click: boolean;
  activeSection: string;
}

export default function Navbar({ click, activeSection }: Parameter) {
  const navItems = [
    { id: "beranda", label: "Home", href: "#beranda" },
    { id: "tentang", label: "My Journey", href: "#tentang" },
    { id: "portfolio", label: "Originals", href: "#portfolio" },
    { id: "certif", label: "Credentials", href: "#certif" },
    { id: "clients", label: "Partners", href: "#clients" },
    { id: "kontak", label: "Hire Me", href: "#kontak" },
  ];

  return (
    <nav
      className={`${
        click
          ? "absolute right-5 top-16 flex flex-col p-5 bg-[#141414]/95 backdrop-blur-xl border border-zinc-800 rounded-md shadow-2xl min-w-48"
          : "hidden"
      } sm:relative sm:top-0 sm:right-0 sm:flex sm:flex-row sm:items-center sm:gap-6 sm:p-0 sm:bg-transparent sm:border-none sm:shadow-none z-50`}
    >
      {navItems.map((item, index) => {
        const isActive = activeSection === item.id;
        return (
          <motion.a
            key={item.id}
            href={item.href}
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: 0.1 + index * 0.06 }}
            className={`relative text-sm transition-colors py-1.5 sm:py-0 ${
              isActive
                ? "text-white font-semibold"
                : "text-zinc-300 hover:text-zinc-100 font-normal"
            }`}
          >
            {item.label}
            {isActive && (
              <motion.span
                layoutId="netflixNavIndicator"
                className="hidden sm:block absolute -bottom-1.5 left-0 right-0 h-0.5 bg-[#E50914]"
              />
            )}
          </motion.a>
        );
      })}
    </nav>
  );
}
