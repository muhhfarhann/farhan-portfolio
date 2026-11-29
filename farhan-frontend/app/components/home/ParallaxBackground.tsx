"use client";

import { useEffect } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useMotionValue,
  useSpring,
} from "framer-motion";

export default function ParallaxBackground() {
  const { scrollYProgress } = useScroll();
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.18]);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springConfig = { damping: 30, stiffness: 90, mass: 0.6 };
  const smoothMouseX = useSpring(mouseX, springConfig);
  const smoothMouseY = useSpring(mouseY, springConfig);

  const glowX = useTransform(smoothMouseX, [-1, 1], ["-5%", "5%"]);
  const glowY = useTransform(smoothMouseY, [-1, 1], ["-5%", "5%"]);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const x = (e.clientX / window.innerWidth) * 2 - 1;
      const y = (e.clientY / window.innerHeight) * 2 - 1;
      mouseX.set(x);
      mouseY.set(y);
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, [mouseX, mouseY]);

  return (
    <div className="fixed inset-0 w-screen h-screen -z-50 bg-[#141414] overflow-hidden pointer-events-none">
      <motion.div style={{ scale }} className="absolute inset-0 w-full h-full">
        {/* Ambient Red Spotlight khas Cinema Netflix */}
        <motion.div
          style={{ x: glowX, y: glowY }}
          className="absolute -top-24 left-1/4 w-96 h-96 bg-[#E50914]/12 rounded-full blur-3xl"
        />
        <motion.div
          style={{ x: glowX, y: glowY }}
          className="absolute bottom-10 right-10 w-80 h-80 bg-red-900/10 rounded-full blur-3xl"
        />
      </motion.div>
      {/* Vignette sinematik di pinggir layar */}
      <div className="absolute inset-0 bg-radial from-transparent via-[#141414]/60 to-black/90" />
    </div>
  );
}
