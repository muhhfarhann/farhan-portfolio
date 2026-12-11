import { ReactNode } from "react";

interface Parameter {
  children: ReactNode;
}

export default function Footer({ children }: Parameter) {
  return (
    <footer className="mt-10 w-full border-t border-[#E0DFDC] dark:border-[#38434F] bg-white dark:bg-[#1B1F23]">
      {children}
    </footer>
  );
}
