"use client";

import { useEffect, useState } from "react";

type Theme = "light" | "dark";

export default function ThemeToggle() {
  const [theme, setTheme] = useState<Theme>("light");

  useEffect(() => {
    const root = document.documentElement;
    const stored = localStorage.getItem("theme") as Theme | null;
    const initial: Theme = stored === "dark" ? "dark" : "light";
    setTheme(initial);
    root.classList.toggle("dark", initial === "dark");
  }, []);

  const toggle = () => {
    const next: Theme = theme === "dark" ? "light" : "dark";
    setTheme(next);
    document.documentElement.classList.toggle("dark", next === "dark");
    localStorage.setItem("theme", next);
  };

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label="Toggle dark mode"
      title={theme === "dark" ? "Switch to LinkedIn Light Mode" : "Switch to LinkedIn Dark Mode"}
      className="inline-flex items-center justify-center w-9 h-9 rounded-full border border-[#E0DFDC] dark:border-[#38434F] bg-[#F4F2EE] dark:bg-[#293138] text-[#666666] dark:text-zinc-200 hover:text-[#191919] dark:hover:text-white hover:bg-[#EAE6DF] dark:hover:bg-[#38434F] transition cursor-pointer"
    >
      {theme === "dark" ? (
        <svg width="17" height="17" viewBox="0 0 24 24" className="fill-current">
          <path d="M6.76 4.84l-1.8-1.79-1.41 1.41 1.79 1.8 1.42-1.42zm10.45 12.02l1.79 1.8 1.41-1.41-1.8-1.79-1.4 1.4zM12 4V1h-0v3h0zm0 19v-3h0v3h0zM4 12H1v0h3v0zm19 0h-3v0h3v0zM6.76 19.16l-1.42 1.42-1.79-1.8 1.41-1.41 1.8 1.79zM19.16 6.76l1.4-1.4-1.79-1.8-1.41 1.41 1.8 1.79zM12 7a5 5 0 100 10 5 5 0 000-10z" />
        </svg>
      ) : (
        <svg width="17" height="17" viewBox="0 0 24 24" className="fill-current">
          <path d="M21.75 15.5A9.75 9.75 0 0110.5 2.25 9 9 0 1021.75 15.5z" />
        </svg>
      )}
    </button>
  );
}
