import { NextResponse } from "next/server";

interface RecommendHighlight {
  title: string;
  tag: string;
  href: string;
}

interface AIRecommendationResult {
  matchScore: number;
  badge: string;
  headline: string;
  summary: string;
  highlights: RecommendHighlight[];
  ctaText: string;
  ctaHref: string;
  source: "gemini-ai" | "smart-engine";
}

interface RecommendRequest {
  query?: string;
  viewerRole?: string;
}

interface GeminiCandidate {
  content?: {
    parts?: { text?: string }[];
  };
}

interface GeminiApiResponse {
  candidates?: GeminiCandidate[];
}

const PORTFOLIO_CONTEXT = `
Nama: Muhammad Farhan
Peran: Full-Stack Web Developer (Sejak 2022, Jakarta Timur)
Pendidikan: S1 Teknologi Informasi, Universitas Bina Sarana Informatika (2022-2026), GPA 3.58.
Tech Stack: MERN Stack (MongoDB, Express.js, React.js, Node.js), Next.js, TypeScript, Tailwind CSS, PHP, Laravel, MySQL, RESTful API.
Proyek & Pengalaman:
1. 1ADS - PT Riga Maju Bersama (https://www.1adsagency.com/): Website korporat produksi nyata untuk OOH Advertising & Digital Printing.
2. Internal Web System - KP2MI: Sistem aplikasi web internal instansi pemerintah (GovTech, status NDA/Restricted).
3. Kemendagri (Ditjen Bina Bangda): Internship IT Support & Web Developer.
4. Dicoding x DBS Foundation Bootcamp: Full-Stack Web Developer (Backend Developer di Capstone Project).
5. Sertifikasi: Dicoding Indonesia (2025), IDCamp x Dicoding (2024), Zahir International Basis Data (2024), BSI Software Development (2024).
`;

function getSmartFallback(
  query: string,
  viewerRole: string,
): AIRecommendationResult {
  const q = query.toLowerCase();

  if (
    q.includes("instansi") ||
    q.includes("pemerintah") ||
    q.includes("internal") ||
    q.includes("sistem") ||
    q.includes("kantor")
  ) {
    return {
      matchScore: 99,
      badge: "GOVTECH VERIFIED",
      headline: "Teruji Menangani Sistem Internal Instansi & Keamanan Data",
      summary:
        "Muhammad Farhan memiliki rekam jejak langsung di lingkungan pemerintahan, mulai dari pengembangan sistem web internal di KP2MI (berstatus NDA) hingga pengalaman di Ditjen Bina Bangda Kemendagri.",
      highlights: [
        {
          title: "Internal Web System — KP2MI",
          tag: "GovTech • NDA",
          href: "#portfolio",
        },
        { title: "Kemendagri Internship", tag: "Episode 02", href: "#tentang" },
        {
          title: "Zahir Database Certification",
          tag: "Basis Data",
          href: "#certif",
        },
      ],
      ctaText: "Diskusikan Kebutuhan Sistem",
      ctaHref: "#kontak",
      source: "smart-engine",
    };
  }

  if (
    q.includes("company") ||
    q.includes("bisnis") ||
    q.includes("1ads") ||
    q.includes("website") ||
    viewerRole === "client"
  ) {
    return {
      matchScore: 99,
      badge: "CLIENT READY",
      headline: "Siap Membangun Website Korporat Cepat, Modern & SEO-Ready",
      summary:
        "Terbukti lewat rilis produksi 1ADS (PT Riga Maju Bersama), Farhan terbiasa menerjemahkan identitas bisnis menjadi website profesional yang responsif di semua perangkat.",
      highlights: [
        {
          title: "1ADS — PT Riga Maju Bersama",
          tag: "Live Production",
          href: "#portfolio",
        },
        {
          title: "Official Studio Partners",
          tag: "Swasta & Pemerintah",
          href: "#clients",
        },
        {
          title: "Direct Project Inquiry",
          tag: "Fast Response",
          href: "#kontak",
        },
      ],
      ctaText: "Mulai Konsultasi Proyek",
      ctaHref: "#kontak",
      source: "smart-engine",
    };
  }

  if (
    q.includes("laravel") ||
    q.includes("php") ||
    q.includes("mysql") ||
    q.includes("backend") ||
    q.includes("api")
  ) {
    return {
      matchScore: 98,
      badge: "BACKEND & DB MATCH",
      headline: "Fondasi Kuat di Arsitektur RESTful API, PHP/Laravel & MySQL",
      summary:
        "Selain menguasai PHP, Laravel, dan MySQL sejak bangku kuliah (GPA 3.58), Farhan juga berperan sebagai Backend Developer utama pada proyek Capstone Dicoding x DBS Foundation.",
      highlights: [
        {
          title: "Full-Stack Bootcamp Capstone",
          tag: "Backend Role",
          href: "#tentang",
        },
        {
          title: "Internal System KP2MI",
          tag: "RESTful API & MySQL",
          href: "#portfolio",
        },
        {
          title: "Dicoding & Zahir Credentials",
          tag: "Verified Track",
          href: "#certif",
        },
      ],
      ctaText: "Hubungi untuk Posisi Backend/Full-Stack",
      ctaHref: "#kontak",
      source: "smart-engine",
    };
  }

  return {
    matchScore: 99,
    badge: "TOP TALENT PICK",
    headline: "Full-Stack Developer Adaptif untuk Tim Engineering Modern",
    summary:
      "Menggabungkan penguasaan ekosistem React, Next.js, TypeScript, dan MERN Stack dengan pengalaman kerja nyata di sektor swasta (PT Riga Maju Bersama) maupun instansi pemerintah (KP2MI & Kemendagri).",
    highlights: [
      {
        title: "Featured Releases Catalog",
        tag: "3 Production Titles",
        href: "#portfolio",
      },
      {
        title: "Academic & Bootcamp Journey",
        tag: "GPA 3.58 • Dicoding",
        href: "#tentang",
      },
      {
        title: "4 Industry Certifications",
        tag: "2024 — 2025",
        href: "#certif",
      },
    ],
    ctaText: "Jadwalkan Interview / Kontak",
    ctaHref: "#kontak",
    source: "smart-engine",
  };
}

export async function POST(req: Request) {
  try {
    const body = (await req.json()) as RecommendRequest;
    const query = (body.query || "").trim();
    const viewerRole = body.viewerRole || "recruiter";

    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      return NextResponse.json(getSmartFallback(query, viewerRole));
    }

    const prompt = `
Kamu adalah "FarhanFlix AI Concierge", asisten rekomendasi pintar bergaya Netflix di website portofolio Muhammad Farhan.
Profil pengunjung saat ini: ${viewerRole}.
Pertanyaan pengunjung: "${query || "Rekomendasikan keunggulan utama Muhammad Farhan"}"

Data fakta:
${PORTFOLIO_CONTEXT}

Kembalikan HANYA JSON murni sesuai struktur berikut:
{
  "matchScore": 99,
  "badge": "TOP HIRING MATCH",
  "headline": "judul singkat 1 kalimat",
  "summary": "penjelasan 2 kalimat padat dalam Bahasa Indonesia",
  "highlights": [
    { "title": "nama proyek/pengalaman", "tag": "label singkat", "href": "#portfolio" }
  ],
  "ctaText": "teks tombol aksi singkat",
  "ctaHref": "#kontak"
}
Pastikan "highlights" berisi 3 item dan "href" hanya memilih dari: #portfolio, #tentang, #certif, #clients, #kontak.
`;

    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${apiKey}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          contents: [{ parts: [{ text: prompt }] }],
          generationConfig: {
            responseMimeType: "application/json",
            temperature: 0.4,
          },
        }),
      },
    );

    if (!response.ok) {
      return NextResponse.json(getSmartFallback(query, viewerRole));
    }

    const data = (await response.json()) as GeminiApiResponse;
    const rawText = data.candidates?.[0]?.content?.parts?.[0]?.text;

    if (!rawText) {
      return NextResponse.json(getSmartFallback(query, viewerRole));
    }

    const parsed = JSON.parse(rawText) as Omit<
      AIRecommendationResult,
      "source"
    >;
    return NextResponse.json({
      ...parsed,
      source: "gemini-ai",
    } satisfies AIRecommendationResult);
  } catch {
    return NextResponse.json(getSmartFallback("", "recruiter"));
  }
}
