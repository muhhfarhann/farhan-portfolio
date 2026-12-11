export default function Logo() {
  return (
    <a
      href="#beranda"
      aria-label="Muhammad Farhan Home"
      className="inline-flex items-center gap-2 group shrink-0"
    >
      <span className="w-9 h-9 rounded-md bg-[#0A66C2] group-hover:bg-[#004182] text-white font-extrabold text-lg tracking-tight flex items-center justify-center shadow-xs transition-colors">
        MF
      </span>
      <span className="hidden xl:inline-block text-sm font-bold text-[#191919] dark:text-white tracking-tight">
        Farhan<span className="text-[#0A66C2] dark:text-[#70B5F9]">.in</span>
      </span>
    </a>
  );
}
