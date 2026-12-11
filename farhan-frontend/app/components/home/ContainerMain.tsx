import { ReactNode } from "react";

interface Parameter {
  children: ReactNode;
}

export default function ContainerMain({ children }: Parameter) {
  return (
    <div
      className="w-full grid grid-cols-1 lg:grid-cols-12 gap-5 items-start"
      id="container-main"
    >
      {children}
    </div>
  );
}
