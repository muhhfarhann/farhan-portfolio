import type { Metadata } from "next";
import { Bebas_Neue, Inter } from "next/font/google";
import "./globals.css";

const bebasNeue = Bebas_Neue({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-bebas",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "FARHAN | Full-Stack Developer — Netflix Style Portfolio",
  description:
    "Personal Portfolio of Muhammad Farhan built with Next.js, TypeScript, and Framer Motion.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="id"
      className={`${bebasNeue.variable} ${inter.variable} dark scroll-smooth`}
    >
      <body className="bg-[#141414] text-white antialiased selection:bg-[#E50914] selection:text-white font-sans overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}
