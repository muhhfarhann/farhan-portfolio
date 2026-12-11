import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
});

export const metadata: Metadata = {
  title: "Muhammad Farhan | Full-Stack Developer & Custom ML Portfolio",
  description:
    "LinkedIn-style interactive portfolio of Muhammad Farhan — Full-Stack Web Developer (Next.js, MERN, PHP/Laravel) & Custom ML/DL Engineer.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="id"
      className={`${inter.variable} ${jetbrainsMono.variable} scroll-smooth`}
    >
      <body className="bg-[#F4F2EE] dark:bg-[#0B0E11] text-[#191919] dark:text-[#E9E9E9] antialiased selection:bg-[#0A66C2] selection:text-white font-sans overflow-x-hidden transition-colors duration-200">
        {children}
      </body>
    </html>
  );
}
