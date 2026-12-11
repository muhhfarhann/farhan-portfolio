"use client";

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
import AIRecommendation from "./components/home/AIRecommendation";
import About from "./components/home/About";
import Portfolio from "./components/home/Portfolio";
import Certification from "./components/home/Certification";
import Client from "./components/home/Client";
import Contact from "./components/home/Contact";
import Footer from "./components/home/Footer";
import Navbar from "./components/home/Navbar";
import FooterSection from "./components/home/FooterSection";
import ParallaxBackground from "./components/home/ParallaxBackground";
import ThemeToggle from "./components/home/ThemeToggle";
import ProfileSidebar from "./components/home/ProfileSidebar";
import ProfileIntro, {
  VIEWER_PROFILES,
  ViewerProfile,
} from "./components/home/ProfileIntro";
import type { ContactDraft } from "./hooks/useContact";

const text = [
  "Full-Stack Web Developer",
  "MERN Stack Specialist",
  "PHP & Laravel Engineer",
  "Custom ML & RESTful API",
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

  const [headerSearch, setHeaderSearch] = useState("");
  const [externalAiQuery, setExternalAiQuery] = useState<{
    text: string;
    key: number;
  } | null>(null);
  const [contactDraft, setContactDraft] = useState<ContactDraft | null>(null);
  const [feedbackCount, setFeedbackCount] = useState(0);

  useEffect(() => {
    const savedProfileId = sessionStorage.getItem("farhan_profile");
    if (savedProfileId) {
      const found = VIEWER_PROFILES.find((p) => p.id === savedProfileId);
      if (found) setViewer(found);
      setShowIntro(false);
    }
  }, []);

  useEffect(() => {
    const sectionIds = [
      "beranda",
      "ai-matcher",
      "portfolio",
      "ml-lab",
      "tentang",
      "certif",
      "clients",
      "kontak",
    ];

    const handleScroll = () => {
      setIsScroll(window.scrollY > 20);
      const scrollCenter = window.scrollY + 180;
      let current = "beranda";
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= scrollCenter) {
          current = id;
        }
      }
      setActiveSection(current === "clients" ? "certif" : current);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const intervalId = setInterval(
      () => setIndex((i) => (i + 1) % text.length),
      2600,
    );
    return () => clearInterval(intervalId);
  }, []);

  const handleIntroComplete = (selectedProfile: ViewerProfile) => {
    setViewer(selectedProfile);
    sessionStorage.setItem("farhan_profile", selectedProfile.id);
    setShowIntro(false);
  };

  const handleSelectViewer = (selected: ViewerProfile) => {
    setViewer(selected);
    sessionStorage.setItem("farhan_profile", selected.id);
  };

  const handleReplayIntro = () => {
    sessionStorage.removeItem("farhan_profile");
    setShowIntro(true);
  };

  const handlePrefillContact = (draftText: string, sourceLabel: string) => {
    setContactDraft({
      text: draftText,
      sourceLabel,
      key: Date.now(),
    });
  };

  const handleHeaderSearchSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const trimmed = headerSearch.trim();
    if (!trimmed) return;
    setExternalAiQuery({ text: trimmed, key: Date.now() });
    document.getElementById("ai-matcher")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      <AnimatePresence mode="wait">
        {showIntro && <ProfileIntro onComplete={handleIntroComplete} />}
      </AnimatePresence>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: showIntro ? 0 : 1 }}
        transition={{ duration: 0.45, ease: "easeOut" }}
      >
        <ParallaxBackground />

        <HeaderContainer>
          <ContainerHeader isScroll={isScroll}>
            {/* Left: Brand MF + LinkedIn-style Quick AI Search */}
            <div className="flex items-center gap-2.5 flex-1 md:flex-initial min-w-0">
              <Logo />

              <form
                onSubmit={handleHeaderSearchSubmit}
                className="relative hidden sm:flex items-center w-52 lg:w-64"
              >
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  className="absolute left-3 text-[#666666] dark:text-zinc-400 pointer-events-none"
                >
                  <circle cx="11" cy="11" r="8" />
                  <line x1="21" y1="21" x2="16.65" y2="16.65" />
                </svg>
                <input
                  type="text"
                  value={headerSearch}
                  onChange={(e) => setHeaderSearch(e.target.value)}
                  placeholder="Tanya AI (Laravel, CNN, CV)..."
                  className="w-full h-9 pl-9 pr-3 rounded-md bg-[#EDF3F8] dark:bg-[#293138] border border-transparent focus:border-[#0A66C2] text-xs text-[#191919] dark:text-white placeholder:text-[#666666] dark:placeholder:text-zinc-400 focus:outline-none transition"
                />
              </form>
            </div>

            {/* Center: LinkedIn Nav Tabs */}
            <Navbar
              click={click}
              activeSection={activeSection}
              onItemClick={() => setClick(false)}
            />

            {/* Right: Profile Pill + ThemeToggle + Mobile Menu */}
            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={handleReplayIntro}
                title="Ganti Profil Pengunjung"
                className="flex items-center gap-2 pl-1.5 pr-2.5 py-1 rounded-full bg-[#F4F2EE] dark:bg-[#293138] border border-[#E0DFDC] dark:border-[#38434F] hover:border-[#0A66C2] transition cursor-pointer"
              >
                <div className="relative w-6 h-6 rounded-full overflow-hidden border border-white dark:border-[#1B1F23]">
                  <Image
                    src={viewer.avatar}
                    alt={viewer.name}
                    fill
                    sizes="24px"
                    className="object-cover"
                  />
                </div>
                <span className="hidden lg:inline-block text-xs font-semibold text-[#191919] dark:text-zinc-200">
                  {viewer.name.split(" ")[0]}
                </span>
              </button>

              <ThemeToggle />
              <MenuButton
                click={click}
                handleClick={() => setClick((prev) => !prev)}
              />
            </div>
          </ContainerHeader>
        </HeaderContainer>

        <Main>
          <ContainerMain>
            {/* Left Main Profile Feed (8 cols) */}
            <div className="lg:col-span-8 space-y-5 min-w-0">
              <Hero
                index={index}
                text={text}
                viewer={viewer}
                onPrefillContact={handlePrefillContact}
              />
              <AIRecommendation
                viewer={viewer}
                onSelectViewer={handleSelectViewer}
                onPrefillContact={handlePrefillContact}
                externalQuery={externalAiQuery}
                onFeedbackRecorded={() => setFeedbackCount((c) => c + 1)}
              />
              <Portfolio
                firstStack={firstStack}
                viewer={viewer}
                onPrefillContact={handlePrefillContact}
                onFeedbackRecorded={() => setFeedbackCount((c) => c + 1)}
              />
              <About viewer={viewer} />
              <Certification viewer={viewer} />
              <Client onPrefillContact={handlePrefillContact} />
              <Contact viewer={viewer} draftMessage={contactDraft} />
            </div>

            {/* Right LinkedIn Sidebar (4 cols) */}
            <div className="lg:col-span-4 min-w-0">
              <ProfileSidebar
                viewer={viewer}
                onSelectViewer={handleSelectViewer}
                feedbackCount={feedbackCount}
              />
            </div>
          </ContainerMain>
        </Main>

        <Footer>
          <FooterSection />
        </Footer>
      </motion.div>
    </>
  );
}
