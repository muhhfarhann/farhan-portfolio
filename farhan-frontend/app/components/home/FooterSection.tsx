export default function FooterSection() {
  return (
    <section
      id="footer"
      className="max-w-6xl mx-auto px-4 py-10 text-[#666666] dark:text-zinc-400"
    >
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-[#E0DFDC] dark:border-[#38434F]">
        <div className="flex items-center gap-2.5">
          <span className="w-7 h-7 rounded bg-[#0A66C2] text-white font-extrabold text-xs flex items-center justify-center">
            MF
          </span>
          <span className="text-sm font-bold text-[#191919] dark:text-white">
            Muhammad Farhan
          </span>
          <span className="text-xs">• Full-Stack &amp; Custom ML Portfolio</span>
        </div>

        <p className="text-xs">
          Pertanyaan atau rekrutmen?{" "}
          <a
            href="mailto:mf333285@gmail.com"
            className="font-semibold text-[#0A66C2] dark:text-[#70B5F9] hover:underline"
          >
            mf333285@gmail.com
          </a>
        </p>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 text-xs py-6">
        <ul className="space-y-2.5">
          <li>
            <a href="#beranda" className="hover:text-[#0A66C2] dark:hover:text-[#70B5F9] transition">
              Profile &amp; Summary
            </a>
          </li>
          <li>
            <a href="#ai-matcher" className="hover:text-[#0A66C2] dark:hover:text-[#70B5F9] transition">
              AI Career Matcher
            </a>
          </li>
          <li>
            <a href="#portfolio" className="hover:text-[#0A66C2] dark:hover:text-[#70B5F9] transition">
              Featured Projects
            </a>
          </li>
        </ul>
        <ul className="space-y-2.5">
          <li>
            <a href="#ml-lab" className="hover:text-[#0A66C2] dark:hover:text-[#70B5F9] transition">
              Live CNN OCR Lab
            </a>
          </li>
          <li>
            <a href="#tentang" className="hover:text-[#0A66C2] dark:hover:text-[#70B5F9] transition">
              Experience &amp; Education
            </a>
          </li>
          <li>
            <a href="#certif" className="hover:text-[#0A66C2] dark:hover:text-[#70B5F9] transition">
              Licenses &amp; Certifications
            </a>
          </li>
        </ul>
        <ul className="space-y-2.5">
          <li>
            <a
              href="https://github.com/muhhfarhann"
              target="_blank"
              rel="noreferrer"
              className="hover:text-[#0A66C2] dark:hover:text-[#70B5F9] transition"
            >
              GitHub
            </a>
          </li>
          <li>
            <a
              href="https://instagram.com/muhhfrhnnn"
              target="_blank"
              rel="noreferrer"
              className="hover:text-[#0A66C2] dark:hover:text-[#70B5F9] transition"
            >
              Instagram
            </a>
          </li>
          <li>
            <a
              href="https://wa.me/62895326257069"
              target="_blank"
              rel="noreferrer"
              className="hover:text-[#0A66C2] dark:hover:text-[#70B5F9] transition"
            >
              WhatsApp
            </a>
          </li>
        </ul>
        <ul className="space-y-2.5">
          <li>Jl. Poncol, Ciracas</li>
          <li>Jakarta Timur, Indonesia</li>
          <li>Next.js • TypeScript • Pure NumPy ML</li>
        </ul>
      </div>

      <p className="text-[11px] text-[#666666] dark:text-zinc-500">
        &copy; 2026 Muhammad Farhan. LinkedIn-Inspired Interactive Portfolio.
      </p>
    </section>
  );
}
