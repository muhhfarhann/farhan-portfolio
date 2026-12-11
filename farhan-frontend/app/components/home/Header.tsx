"use client";

import { ReactNode } from "react";
import { motion } from "framer-motion";

interface Parameter {
  children: ReactNode;
}

export default function HeaderContainer({ children }: Parameter) {
  return (
    <motion.header
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.35, ease: "easeOut" }}
      className="sticky top-0 z-50 w-full"
    >
      {children}
    </motion.header>
  );
}
