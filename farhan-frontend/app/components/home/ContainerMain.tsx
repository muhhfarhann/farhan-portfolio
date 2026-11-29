import { ReactNode } from "react";

interface Parameter {
  children: ReactNode;
}

export default function ContainerMain({ children }: Parameter) {
  return (
    <div
      className="w-full flex flex-col items-start box-border"
      id="container-main"
    >
      {children}
    </div>
  );
}
