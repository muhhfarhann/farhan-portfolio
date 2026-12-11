"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ContactDraft, useContact } from "../../hooks/useContact";
import { ViewerProfile } from "./ProfileIntro";

interface ContactProps {
  viewer: ViewerProfile;
  draftMessage?: ContactDraft | null;
}

export default function Contact({ viewer, draftMessage }: ContactProps) {
  const {
    formData,
    status,
    isNotif,
    isLoading,
    activeDraftSource,
    clearDraft,
    handleChange,
    handleSubmit,
  } = useContact(draftMessage);

  return (
    <section id="kontak" className="w-full">
      {isNotif && (
        <motion.div
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          className="fixed top-20 left-1/2 -translate-x-1/2 z-50 flex items-center gap-3 bg-white dark:bg-[#1B1F23] border border-[#057642] text-[#191919] dark:text-white px-5 py-3 rounded-xl shadow-2xl"
        >
          <Image
            width={20}
            height={20}
            src="/img/check.png"
            alt="Success"
            className="w-5 h-5"
          />
          <p className="text-sm font-semibold">Pesan terkirim ke Muhammad Farhan!</p>
        </motion.div>
      )}

      <div className="li-card p-5 sm:p-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b border-[#E0DFDC] dark:border-[#38434F]">
          <div>
            <span className="text-[11px] font-bold uppercase tracking-wider text-[#0A66C2] dark:text-[#70B5F9] block">
              Direct Message • {viewer.name}
            </span>
            <h2 className="text-lg sm:text-xl font-bold text-[#191919] dark:text-white">
              Kirim Pesan atau Undangan Interview
            </h2>
          </div>
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#057642] dark:text-emerald-400">
            <span className="w-2 h-2 rounded-full bg-[#057642]" />
            Fast Response
          </span>
        </div>

        <p className="text-xs sm:text-sm text-[#666666] dark:text-zinc-400 mt-3">
          Punya tawaran kerja, proyek website, atau diskusi teknis? Pesan
          tersimpan langsung melalui backend API ke Firestore.
        </p>

        {activeDraftSource && (
          <div className="mt-4 flex flex-wrap items-center justify-between gap-2 px-3.5 py-2.5 rounded-xl bg-[#EDF3F8] dark:bg-[#232D38] border border-[#D4E3F1] dark:border-[#38434F] text-xs">
            <span className="font-medium text-[#0A66C2] dark:text-[#70B5F9]">
              ✦ Draft pesan otomatis diisi dari: <strong>{activeDraftSource}</strong>
            </span>
            <button
              type="button"
              onClick={clearDraft}
              className="text-[11px] font-semibold text-[#666666] dark:text-zinc-300 hover:text-red-600 cursor-pointer"
            >
              Hapus Draft
            </button>
          </div>
        )}

        <form onSubmit={handleSubmit} className="mt-5 space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label
                htmlFor="name"
                className="block mb-1.5 text-xs font-semibold text-[#191919] dark:text-zinc-200"
              >
                Nama Anda
              </label>
              <input
                type="text"
                id="name"
                name="name"
                required
                placeholder="Nama lengkap / Perusahaan"
                autoComplete="off"
                value={formData.name}
                onChange={handleChange}
                className="w-full h-11 px-3.5 text-sm bg-[#F4F2EE] dark:bg-[#293138] text-[#191919] dark:text-white rounded-lg border border-[#E0DFDC] dark:border-[#38434F] focus:border-[#0A66C2] dark:focus:border-[#70B5F9] focus:outline-none transition placeholder:text-[#666666] dark:placeholder:text-zinc-400"
              />
            </div>

            <div>
              <label
                htmlFor="email"
                className="block mb-1.5 text-xs font-semibold text-[#191919] dark:text-zinc-200"
              >
                Alamat Email
              </label>
              <input
                type="email"
                id="email"
                name="email"
                required
                placeholder="recruiter@company.com"
                autoComplete="off"
                value={formData.email}
                onChange={handleChange}
                className="w-full h-11 px-3.5 text-sm bg-[#F4F2EE] dark:bg-[#293138] text-[#191919] dark:text-white rounded-lg border border-[#E0DFDC] dark:border-[#38434F] focus:border-[#0A66C2] dark:focus:border-[#70B5F9] focus:outline-none transition placeholder:text-[#666666] dark:placeholder:text-zinc-400"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="message"
              className="block mb-1.5 text-xs font-semibold text-[#191919] dark:text-zinc-200"
            >
              Detail Proyek atau Peluang Kerja
            </label>
            <textarea
              id="message"
              name="message"
              required
              placeholder="Ceritakan kebutuhan website, sistem, atau posisi yang ditawarkan..."
              rows={4}
              value={formData.message}
              onChange={handleChange}
              className="w-full p-3.5 text-sm bg-[#F4F2EE] dark:bg-[#293138] text-[#191919] dark:text-white rounded-lg border border-[#E0DFDC] dark:border-[#38434F] focus:border-[#0A66C2] dark:focus:border-[#70B5F9] focus:outline-none transition placeholder:text-[#666666] dark:placeholder:text-zinc-400 resize-none"
            />
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-1">
            <p
              className={`text-xs font-medium ${
                status.includes("berhasil")
                  ? "text-[#057642] dark:text-emerald-400"
                  : status.includes("Draft")
                    ? "text-[#0A66C2] dark:text-[#70B5F9]"
                    : status === "Silakan isi form"
                      ? "text-[#666666] dark:text-zinc-400"
                      : "text-red-600 dark:text-red-400"
              }`}
            >
              {status}
            </p>

            <button
              type="submit"
              disabled={isLoading}
              className="px-6 py-2.5 rounded-full bg-[#0A66C2] hover:bg-[#004182] text-white text-sm font-semibold transition shadow-xs disabled:opacity-60 disabled:cursor-not-allowed cursor-pointer shrink-0"
            >
              {isLoading ? "Sending Message..." : "Send Message"}
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}
