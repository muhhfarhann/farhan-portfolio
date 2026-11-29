"use client";

import { ReactNode } from "react";
import { motion } from "framer-motion";

interface Parameter {
  children: ReactNode;
}

export default function HeaderContainer({ children }: Parameter) {
  return (
    <motion.header
      initial={{ y: -40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="relative z-50"
    >
      {children}
    </motion.header>
  );
}
