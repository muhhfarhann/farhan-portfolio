"use client";

import Image from "next/image";
import { motion } from "framer-motion";

interface ClientProps {
  onPrefillContact: (draftText: string, sourceLabel: string) => void;
}

interface ClientItem {
  id: string;
  name: string;
  shortName: string;
  sector: string;
  logo: string;
  url: string;
}

const clients: ClientItem[] = [
  {
    id: "riga-maju-bersama",
    name: "PT Riga Maju Bersama (1ADS)",
    shortName: "1ADS Agency",
    sector: "OOH Advertising & Digital Printing",
    logo: "/img/1ads.PNG",
    url: "https://www.1adsagency.com/",
  },
  {
    id: "kp2mi",
    name: "KP2MI",
    shortName: "Kementerian Pelindungan Pekerja Migran Indonesia",
    sector: "Instansi Pemerintah Republik Indonesia",
    logo: "/img/kp2mi.png",
    url: "https://www.kp2mi.go.id/",
  },
];

export default function Client({ onPrefillContact }: ClientProps) {
  const handleStartPartner = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    onPrefillContact(
      "Halo Farhan, perusahaan/instansi kami tertarik berkolaborasi untuk pengembangan website atau sistem web kustom.",
      "Partner Collaboration",
    );
    document.getElementById("kontak")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="clients" className="w-full">
      <div className="li-card p-5 sm:p-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b border-[#E0DFDC] dark:border-[#38434F]">
          <div>
            <span className="text-[11px] font-bold uppercase tracking-wider text-[#0A66C2] dark:text-[#70B5F9] block">
              Organizations &amp; Partners
            </span>
            <h2 className="text-lg sm:text-xl font-bold text-[#191919] dark:text-white">
              Dipercaya Swasta &amp; Instansi
            </h2>
          </div>
          <span className="text-xs text-[#666666] dark:text-zinc-400">
            Trusted Collaborations
          </span>
        </div>

        <div className="mt-4 grid grid-cols-1 md:grid-cols-3 gap-4">
          {clients.map((client, idx) => (
            <motion.a
              key={client.id}
              href={client.url}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.35, delay: idx * 0.08 }}
              className="group flex flex-col justify-between rounded-xl bg-[#F9FAFB] dark:bg-[#23282E] border border-[#E0DFDC] dark:border-[#38434F] hover:border-[#0A66C2] dark:hover:border-[#70B5F9] p-4 transition-all"
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-[#057642] dark:text-emerald-400">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#057642]" />
                    Partner 0{idx + 1}
                  </span>
                  <span className="text-xs text-[#666666] dark:text-zinc-400 group-hover:text-[#0A66C2]">
                    ↗
                  </span>
                </div>

                <div className="relative w-full h-24 rounded-lg bg-white border border-[#E0DFDC] dark:border-[#38434F] flex items-center justify-center p-3 overflow-hidden mb-3">
                  <div className="relative w-full h-full">
                    <Image
                      src={client.logo}
                      alt={client.name}
                      fill
                      sizes="(max-width: 768px) 80vw, 240px"
                      className="object-contain transition-transform duration-300 group-hover:scale-105"
                    />
                  </div>
                </div>

                <h3 className="text-sm font-bold text-[#191919] dark:text-white group-hover:text-[#0A66C2] dark:group-hover:text-[#70B5F9] transition-colors">
                  {client.name}
                </h3>
                <p className="text-xs text-[#4B5563] dark:text-zinc-300 mt-0.5">
                  {client.shortName}
                </p>
              </div>

              <div className="mt-3 pt-2.5 border-t border-[#E0DFDC] dark:border-[#38434F] text-[11px] text-[#666666] dark:text-zinc-400 truncate">
                {client.sector}
              </div>
            </motion.a>
          ))}

          {/* Slot 3: Next Collaboration */}
          <a
            href="#kontak"
            onClick={handleStartPartner}
            className="group flex flex-col justify-between rounded-xl bg-[#EDF3F8]/70 dark:bg-[#232D38] border border-dashed border-[#0A66C2]/50 hover:border-[#0A66C2] p-4 transition-all"
          >
            <div>
              <span className="inline-block px-2 py-0.5 bg-[#0A66C2] text-white text-[10px] font-bold uppercase tracking-wider rounded-full mb-3">
                OPEN FOR COLLAB
              </span>
              <div className="w-full h-24 rounded-lg bg-white/80 dark:bg-[#1B1F23] border border-[#D4E3F1] dark:border-[#38434F] flex flex-col items-center justify-center mb-3">
                <span className="text-lg font-extrabold text-[#0A66C2] dark:text-[#70B5F9]">
                  + Your Brand
                </span>
                <span className="text-[11px] text-[#666666] dark:text-zinc-400">
                  Next Digital Project
                </span>
              </div>
              <h3 className="text-sm font-bold text-[#191919] dark:text-white">
                Become the Next Partner
              </h3>
              <p className="text-xs text-[#4B5563] dark:text-zinc-300 mt-1 leading-relaxed">
                Siap membangun website korporat, portal instansi, atau sistem web
                kustom berikutnya.
              </p>
            </div>

            <div className="mt-3 pt-2.5 border-t border-[#D4E3F1] dark:border-[#38434F] flex items-center justify-between text-xs font-semibold text-[#0A66C2] dark:text-[#70B5F9]">
              <span>Mulai Diskusi</span>
              <span className="group-hover:translate-x-1 transition-transform">
                →
              </span>
            </div>
          </a>
        </div>
      </div>
    </section>
  );
}
