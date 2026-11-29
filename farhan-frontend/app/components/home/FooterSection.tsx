export default function FooterSection() {
  return (
    <section
      id="footer"
      className="w-full bg-[#141414] pt-16 pb-12 border-t border-zinc-900 text-zinc-500"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-12">
        <p className="text-sm mb-8">
          Questions or Hiring Inquiries? Email{" "}
          <a
            href="mailto:mf333285@gmail.com"
            className="hover:underline text-zinc-300"
          >
            mf333285@gmail.com
          </a>
        </p>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 text-xs mb-10">
          <ul className="space-y-3">
            <li>
              <a href="#beranda" className="hover:underline">
                Home
              </a>
            </li>
            <li>
              <a href="#tentang" className="hover:underline">
                My Journey
              </a>
            </li>
            <li>
              <a href="#portfolio" className="hover:underline">
                Originals
              </a>
            </li>
          </ul>
          <ul className="space-y-3">
            <li>
              <a href="#certif" className="hover:underline">
                Credentials
              </a>
            </li>
            <li>
              <a href="#clients" className="hover:underline">
                Studio Partners
              </a>
            </li>
            <li>
              <a href="#kontak" className="hover:underline">
                Direct Contact
              </a>
            </li>
          </ul>
          <ul className="space-y-3">
            <li>
              <a
                href="https://github.com/muhhfarhann"
                target="_blank"
                rel="noreferrer"
                className="hover:underline"
              >
                GitHub
              </a>
            </li>
            <li>
              <a
                href="https://instagram.com/muhhfrhnnn"
                target="_blank"
                rel="noreferrer"
                className="hover:underline"
              >
                Instagram
              </a>
            </li>
            <li>
              <a
                href="https://wa.me/62895326257069"
                target="_blank"
                rel="noreferrer"
                className="hover:underline"
              >
                WhatsApp
              </a>
            </li>
          </ul>
          <ul className="space-y-3">
            <li>
              <span>Jl. Poncol, Ciracas</span>
            </li>
            <li>
              <span>Jakarta Timur, ID</span>
            </li>
            <li>
              <span>Next.js &amp; TypeScript</span>
            </li>
          </ul>
        </div>

        <div className="inline-block border border-zinc-700 px-3 py-1.5 text-xs text-zinc-400 mb-6">
          Service Code: JKT-FARHAN-2026
        </div>

        <p className="text-xs text-zinc-600">
          &copy; 2026 FARHAN ORIGINAL PORTFOLIO. Built with Next.js, TypeScript,
          Tailwind CSS &amp; Framer Motion.
        </p>
      </div>
    </section>
  );
}
