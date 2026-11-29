"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { useContact } from "../../hooks/useContact";

export default function Contact() {
  const { formData, status, isNotif, isLoading, handleChange, handleSubmit } =
    useContact();

  return (
    <section id="kontak" className="relative w-full py-24 overflow-hidden">
      <div className="max-w-4xl mx-auto px-5">
        {isNotif && (
          <motion.div
            initial={{ opacity: 0, y: -40 }}
            animate={{ opacity: 1, y: 0 }}
            className="fixed top-24 left-1/2 -translate-x-1/2 z-50 flex items-center gap-3 bg-[#181818] border-l-4 border-[#46d369] text-white px-6 py-3.5 rounded shadow-2xl"
          >
            <Image
              width={20}
              height={20}
              src="/img/check.png"
              alt="Success"
              className="w-5 h-5"
            />
            <p className="text-sm font-semibold">Message Sent to Studio!</p>
          </motion.div>
        )}

        <motion.div
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.6 }}
          className="w-full max-w-xl mx-auto bg-black/80 backdrop-blur-md border border-zinc-800 p-8 sm:p-14 rounded-lg shadow-[0_25px_70px_rgba(0,0,0,0.9)]"
        >
          <span className="text-xs font-bold uppercase tracking-[0.3em] text-[#E50914] block mb-2">
            DIRECT CASTING &amp; INQUIRY
          </span>
          <h2 className="font-bebas text-4xl sm:text-5xl text-white tracking-wide mb-2">
            Let&apos;s Work Together
          </h2>
          <p className="text-sm text-zinc-400 mb-8">
            Punya tawaran proyek, rekrutmen, atau diskusi teknis? Kirim pesan
            langsung di bawah ini.
          </p>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label
                htmlFor="name"
                className="block mb-1.5 text-xs font-semibold uppercase tracking-wider text-zinc-400"
              >
                Your Name
              </label>
              <input
                type="text"
                id="name"
                name="name"
                required
                placeholder="John Doe"
                autoComplete="off"
                value={formData.name}
                onChange={handleChange}
                className="w-full h-12 px-4 text-sm bg-[#333333] text-white rounded border border-transparent focus:border-[#E50914] focus:bg-[#3b3b3b] focus:outline-none transition placeholder:text-zinc-500"
              />
            </div>

            <div>
              <label
                htmlFor="email"
                className="block mb-1.5 text-xs font-semibold uppercase tracking-wider text-zinc-400"
              >
                Email Address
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
                className="w-full h-12 px-4 text-sm bg-[#333333] text-white rounded border border-transparent focus:border-[#E50914] focus:bg-[#3b3b3b] focus:outline-none transition placeholder:text-zinc-500"
              />
            </div>

            <div>
              <label
                htmlFor="message"
                className="block mb-1.5 text-xs font-semibold uppercase tracking-wider text-zinc-400"
              >
                Project / Opportunity Details
              </label>
              <textarea
                id="message"
                name="message"
                required
                placeholder="Ceritakan kebutuhan website atau posisi yang ditawarkan..."
                rows={4}
                value={formData.message}
                onChange={handleChange}
                className="w-full p-4 text-sm bg-[#333333] text-white rounded border border-transparent focus:border-[#E50914] focus:bg-[#3b3b3b] focus:outline-none transition placeholder:text-zinc-500 resize-none"
              />
            </div>

            <motion.button
              whileHover={{ scale: 1.01 }}
              whileTap={{ scale: 0.98 }}
              type="submit"
              disabled={isLoading}
              className="w-full py-3.5 bg-[#E50914] hover:bg-[#f6121d] text-white text-sm sm:text-base font-bold rounded transition shadow-lg shadow-[#E50914]/25 disabled:opacity-60 disabled:cursor-not-allowed cursor-pointer"
            >
              {isLoading ? "Sending Transmission..." : "Send Message"}
            </motion.button>

            <p
              className={`pt-2 text-center text-xs font-medium ${
                status.includes("berhasil")
                  ? "text-[#46d369]"
                  : status === "Silakan isi form"
                    ? "text-zinc-500"
                    : "text-[#E50914]"
              }`}
            >
              {status}
            </p>
          </form>
        </motion.div>
      </div>
    </section>
  );
}
