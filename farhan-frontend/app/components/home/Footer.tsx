import { ReactNode } from "react";

interface Parameter {
  children: ReactNode;
}

export default function Footer({ children }: Parameter) {
  return (
    <footer className="mt-14 flex flex-col sm:flex-row sm:justify-center box-border w-full">
      {children}
    </footer>
  );
}
