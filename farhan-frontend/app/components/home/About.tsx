"use client";

import { motion, Variants } from "framer-motion";

export default function About() {
  const journey = [
    {
      ep: "01",
      year: "2022 — 2026",
      duration: "GPA 3.58 • 4 Seasons",
      title: "The Academic Foundation",
      subtitle: "Universitas Bina Sarana Informatika",
      desc: "Memulai perjalanan formal di program studi S1 Teknologi Informasi (GPA 3.58). Membangun fondasi logika pemrograman, basis data, dan rekayasa perangkat lunak menggunakan PHP Native, Bootstrap, dan MySQL.",
      progress: "w-full",
    },
    {
      ep: "02",
      year: "Internship Experience",
      duration: "GovTech • Real-World System",
      title: "IT Support & Web Developer",
      subtitle: "Ministry of Home Affairs (Ditjen Bina Bangda)",
      desc: "Terjun langsung ke dunia profesional di instansi pemerintahan. Bertanggung jawab memelihara aplikasi web, memberikan dukungan teknis IT, serta menerapkan solusi teknologi dalam skala birokrasi nyata.",
      progress: "w-full",
    },
    {
      ep: "03",
      year: "Bootcamp & Specialization",
      duration: "MERN Stack • Capstone",
      title: "Full-Stack Web Developer",
      subtitle: "Dicoding x DBS Foundation",
      desc: "Fokus mendalami ekosistem MERN Stack modern. Berkontribusi penuh sebagai Backend Developer dalam proyek Capstone, merancang RESTful API tangguh, dan mengintegrasikan sistem secara end-to-end.",
      progress: "w-11/12",
    },
  ];

  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2 },
    },
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 35 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
    },
  };

  return (
    <section id="tentang" className="relative w-full py-24 overflow-hidden">
      <div className="max-w-7xl mx-auto px-5 sm:px-12">
        {/* Header ala Netflix Season Selector */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          variants={itemVariants}
          className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12 border-b border-zinc-800 pb-6"
        >
          <div>
            <span className="text-xs font-bold uppercase tracking-[0.3em] text-[#E50914] block mb-2">
              BIOGRAPHY • LIMITED SERIES
            </span>
            <h2 className="font-bebas text-4xl sm:text-5xl text-white tracking-wide">
              Episodes: My Journey
            </h2>
          </div>
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-[#242424] border border-zinc-700 rounded text-sm font-medium text-zinc-200 w-fit">
            <span>Season 1: Career &amp; Education</span>
            <span className="text-zinc-400 text-xs">(3 Episodes)</span>
          </div>
        </motion.div>

        {/* Episode Cards */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
          className="space-y-5"
        >
          {journey.map((item) => (
            <motion.article
              key={item.ep}
              variants={itemVariants}
              whileHover={{ scale: 1.012, x: 6 }}
              transition={{ type: "spring", stiffness: 260, damping: 22 }}
              className="group relative flex flex-col md:flex-row items-start md:items-center gap-6 bg-[#181818] hover:bg-[#222222] border border-zinc-800/90 hover:border-zinc-600 rounded-lg p-6 sm:p-8 transition-colors"
            >
              {/* Nomor Episode Besar ala Netflix Top 10 */}
              <div className="flex items-center gap-5 shrink-0">
                <span className="font-bebas text-6xl sm:text-7xl text-zinc-700 group-hover:text-[#E50914] transition-colors leading-none w-14 text-center">
                  {item.ep}
                </span>

                {/* Thumbnail Episode Simbolis + Progress Bar Merah */}
                <div className="relative w-36 h-22 rounded overflow-hidden bg-zinc-900 border border-zinc-800 flex flex-col items-center justify-center shrink-0">
                  <div className="w-9 h-9 rounded-full bg-black/70 border border-white/60 flex items-center justify-center group-hover:scale-110 group-hover:border-[#E50914] transition">
                    <svg
                      width="14"
                      height="14"
                      viewBox="0 0 24 24"
                      className="fill-white ml-0.5"
                    >
                      <path d="M5 3l14 9-14 9V3z" />
                    </svg>
                  </div>
                  <span className="text-[10px] text-zinc-400 mt-1.5 font-mono">
                    {item.year}
                  </span>
                  {/* Netflix Watched Red Bar */}
                  <div className="absolute bottom-0 left-0 right-0 h-1 bg-zinc-700">
                    <div className={`h-full bg-[#E50914] ${item.progress}`} />
                  </div>
                </div>
              </div>

              {/* Detail Episode */}
              <div className="flex-1">
                <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5">
                  <h3 className="text-xl sm:text-2xl font-bold text-white group-hover:text-[#E50914] transition-colors">
                    {item.title}
                  </h3>
                  <span className="text-xs font-semibold text-zinc-400 bg-zinc-900 px-3 py-1 rounded">
                    {item.duration}
                  </span>
                </div>
                <h4 className="text-sm font-semibold text-[#46d369] mb-3">
                  {item.subtitle}
                </h4>
                <p className="text-zinc-400 text-sm sm:text-base leading-relaxed">
                  {item.desc}
                </p>
              </div>
            </motion.article>
          ))}
        </motion.div>

        {/* Social Media Connect ala Tombol Bulat Action Netflix */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={itemVariants}
          className="mt-16 pt-10 border-t border-zinc-800/80 flex flex-col sm:flex-row items-center justify-between gap-6"
        >
          <div>
            <h3 className="text-lg font-bold text-white">
              Connect with the Creator
            </h3>
            <p className="text-sm text-zinc-400">
              Ikuti update terbaru atau mulai diskusi langsung.
            </p>
          </div>

          <div className="flex items-center gap-3">
            {[
              {
                label: "Instagram",
                href: "https://instagram.com/muhhfrhnnn",
                svg: "M7.0301.084c-1.2768.0602-2.1487.264-2.911.5634-.7888.3075-1.4575.72-2.1228 1.3877-.6652.6677-1.075 1.3368-1.3802 2.127-.2954.7638-.4956 1.6365-.552 2.914-.0564 1.2775-.0689 1.6882-.0626 4.947.0062 3.2586.0206 3.6671.0825 4.9473.061 1.2765.264 2.1482.5635 2.9107.308.7889.72 1.4573 1.388 2.1228.6679.6655 1.3365 1.0743 2.1285 1.38.7632.295 1.6361.4961 2.9134.552 1.2773.056 1.6884.069 4.9462.0627 3.2578-.0062 3.668-.0207 4.9478-.0814 1.28-.0607 2.147-.2652 2.9098-.5633.7889-.3086 1.4578-.72 2.1228-1.3881.665-.6682 1.0745-1.3378 1.3795-2.1284.2957-.7632.4966-1.636.552-2.9124.056-1.2809.0692-1.6898.063-4.948-.0063-3.2583-.021-3.6668-.0817-4.9465-.0607-1.2797-.264-2.1487-.5633-2.9117-.3084-.7889-.72-1.4568-1.3876-2.1228C21.2982 1.33 20.628.9208 19.8378.6165 19.074.321 18.2017.1197 16.9244.0645 15.6471.0093 15.236-.005 11.977.0014 8.718.0076 8.31.0215 7.0301.0839m8.9699 11.916A4 4 0 1 1 8 12a4 4 0 0 1 8 0Z",
              },
              {
                label: "WhatsApp",
                href: "https://wa.me/62895326257069",
                svg: "M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z",
              },
              {
                label: "GitHub",
                href: "https://github.com/muhhfarhann",
                svg: "M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12",
              },
              {
                label: "Email",
                href: "mailto:mf333285@gmail.com",
                svg: "M2.229 22.844H24V10.501l-8.628 5.882c-.613.419-1.226-.003-1.226-.003L0 6.646v13.969s0 2.229 2.229 2.229m12.558-9.273L24 7.261V1.156H2.229S0 1.156 0 3.384v.06l14.787 10.127Z",
              },
            ].map((soc) => (
              <motion.a
                key={soc.label}
                whileHover={{ scale: 1.12, y: -3 }}
                whileTap={{ scale: 0.95 }}
                href={soc.href}
                target="_blank"
                rel="noreferrer"
                aria-label={soc.label}
                className="w-11 h-11 rounded-full bg-[#232323] border-2 border-zinc-500 hover:border-white hover:bg-[#E50914] text-zinc-200 hover:text-white flex items-center justify-center transition-colors"
              >
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  className="fill-current"
                >
                  <path d={soc.svg} />
                </svg>
              </motion.a>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
