"use client";

import AIRecommendation from "./components/home/AIRecommendation";
import { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import HeaderContainer from "./components/home/Header";
import ContainerHeader from "./components/home/ContainerHeader";
import Logo from "./components/home/Logo";
import MenuButton from "./components/home/MenuButton";
import Main from "./components/home/Main";
import ContainerMain from "./components/home/ContainerMain";
import Hero from "./components/home/Hero";
import About from "./components/home/About";
import Portfolio from "./components/home/Portfolio";
import Client from "./components/home/Client";
import Contact from "./components/home/Contact";
import Footer from "./components/home/Footer";
import Navbar from "./components/home/Navbar";
import FooterSection from "./components/home/FooterSection";
import Certification from "./components/home/Certification";
import ParallaxBackground from "./components/home/ParallaxBackground";
import NetflixIntro, {
  VIEWER_PROFILES,
  ViewerProfile,
} from "./components/home/NetflixIntro";

const text = [
  "Full-Stack Web Developer",
  "MERN Stack Specialist",
  "PHP & Laravel Engineer",
  "RESTful API & MySQL",
];

const firstStack = [
  { img: "/img/stack/vite.png", name: "vite" },
  { img: "/img/stack/mongo.png", name: "mongo" },
  { img: "/img/stack/ex.png", name: "express" },
  { img: "/img/stack/react.png", name: "reactjs" },
  { img: "/img/stack/node.png", name: "nodejs" },
];

export default function Home() {
  const [showIntro, setShowIntro] = useState(true);
  const [viewer, setViewer] = useState<ViewerProfile>(VIEWER_PROFILES[0]);
  const [isScroll, setIsScroll] = useState(false);
  const [click, setClick] = useState(false);
  const [index, setIndex] = useState(0);
  const [activeSection, setActiveSection] = useState("beranda");

  // Cek sessionStorage agar saat refresh tidak perlu mengulang intro kecuali diklik manual
  useEffect(() => {
    const savedProfileId = sessionStorage.getItem("farhanflix_profile");
    if (savedProfileId) {
      const found = VIEWER_PROFILES.find((p) => p.id === savedProfileId);
      if (found) setViewer(found);
      setShowIntro(false);
    }
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      setIsScroll(scrollY > 40);

      if (scrollY < 500) setActiveSection("beranda");
      else if (scrollY >= 500 && scrollY < 1500) setActiveSection("tentang");
      else if (scrollY >= 1500 && scrollY < 2300) setActiveSection("portfolio");
      else if (scrollY >= 2300 && scrollY < 3000) setActiveSection("certif");
      else if (scrollY >= 3000 && scrollY < 3600) setActiveSection("clients");
      else setActiveSection("kontak");
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const intervalId = setInterval(
      () => setIndex((i) => (i + 1) % text.length),
      2400,
    );
    return () => clearInterval(intervalId);
  }, []);

  const handleIntroComplete = (selectedProfile: ViewerProfile) => {
    setViewer(selectedProfile);
    sessionStorage.setItem("farhanflix_profile", selectedProfile.id);
    setShowIntro(false);
  };

  const handleReplayIntro = () => {
    sessionStorage.removeItem("farhanflix_profile");
    setShowIntro(true);
  };

  const handleClick = () => {
    setClick((prev) => !prev);
  };

  return (
    <>
      <AnimatePresence mode="wait">
        {showIntro && <NetflixIntro onComplete={handleIntroComplete} />}
      </AnimatePresence>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: showIntro ? 0 : 1 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      >
        <ParallaxBackground />

        <HeaderContainer>
          <ContainerHeader isScroll={isScroll}>
            <div className="flex items-center gap-8">
              <Logo />
              <Navbar click={click} activeSection={activeSection} />
            </div>

            <div className="ml-auto flex items-center gap-3 sm:gap-4">
              {/* Badge Status Open to Work ala Live Streaming */}
              <a
                href="#kontak"
                className="hidden md:inline-flex items-center gap-2 px-3 py-1 rounded bg-zinc-900/90 border border-zinc-700 text-xs font-medium text-zinc-200 hover:border-[#E50914] transition"
              >
                <span className="w-2 h-2 rounded-full bg-[#E50914] animate-ping" />
                <span>AVAILABLE</span>
              </a>

              {/* Tombol Avatar Profil Netflix (Klik untuk ganti profil / replay intro) */}
              <button
                type="button"
                onClick={handleReplayIntro}
                title="Switch Profile / Replay Intro"
                className="group flex items-center gap-2 focus:outline-none cursor-pointer"
              >
                <div className="relative w-8 h-8 rounded overflow-hidden border border-zinc-600 group-hover:border-[#E50914] transition">
                  <Image
                    src={viewer.avatar}
                    alt={viewer.name}
                    fill
                    sizes="32px"
                    className="object-cover"
                  />
                </div>
                <span className="hidden lg:inline-block text-xs text-zinc-300 group-hover:text-white transition">
                  {viewer.name.split(" ")[0]}
                </span>
              </button>

              <MenuButton click={click} handleClick={handleClick} />
            </div>
          </ContainerHeader>
        </HeaderContainer>

        <Main>
          <ContainerMain>
            <Hero index={index} text={text} viewerName={viewer.name} />
            <AIRecommendation
              viewer={viewer}
              onSelectViewer={(selected) => {
                setViewer(selected);
                sessionStorage.setItem("farhanflix_profile", selected.id);
              }}
            />
            <About />
            <Portfolio firstStack={firstStack} />
            <Certification />
            <Client />
            <Contact />
          </ContainerMain>
        </Main>

        <Footer>
          <FooterSection />
        </Footer>
      </motion.div>
    </>
  );
}
