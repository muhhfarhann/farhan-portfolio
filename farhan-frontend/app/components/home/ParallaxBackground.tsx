"use client";

export default function ParallaxBackground() {
  return (
    <div className="fixed inset-0 w-screen h-screen -z-50 bg-[#F4F2EE] dark:bg-[#0B0E11] overflow-hidden pointer-events-none transition-colors duration-200">
      <div className="absolute -top-32 left-1/3 w-120 h-120 bg-[#0A66C2]/5 dark:bg-[#0A66C2]/10 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-[#057642]/4 dark:bg-[#70B5F9]/6 rounded-full blur-3xl" />
    </div>
  );
}
