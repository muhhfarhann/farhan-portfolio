import { ReactNode } from "react";

interface Parameter {
  isScroll: boolean;
  children: ReactNode;
}

export default function ContainerHeader({ isScroll, children }: Parameter) {
  return (
    <div
      className={`w-full bg-white/95 dark:bg-[#1B1F23]/95 backdrop-blur-md border-b border-[#E0DFDC] dark:border-[#38434F] transition-shadow duration-300 ${
        isScroll ? "shadow-md shadow-black/5 dark:shadow-black/40" : ""
      }`}
    >
      <div className="max-w-6xl mx-auto px-4 h-14 flex items-center justify-between gap-3">
        {children}
      </div>
    </div>
  );
}
