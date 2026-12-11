import { ReactNode } from "react";

interface Parameter {
  children: ReactNode;
}

export default function Main({ children }: Parameter) {
  return (
    <main className="w-full max-w-6xl mx-auto px-4 py-5 sm:py-6 overflow-x-clip">
      {children}
    </main>
  );
}
