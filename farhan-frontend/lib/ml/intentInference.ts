import modelData from "./intent-model.json";

export type IntentClass =
  | "govtech"
  | "corporate_web"
  | "backend_api"
  | "frontend_ui"
  | "ml_ai"
  | "hiring_availability"
  | "pricing_timeline"
  | "fullstack_general";

export type ViewerRole = "recruiter" | "client" | "developer";

export interface RecommendHighlight {
  title: string;
  tag: string;
  href: string;
}

export interface IntentProbability {
  intent: IntentClass;
  label: string;
  probability: number;
}

export interface AIRecommendationResult {
  matchScore: number;
  badge: string;
  headline: string;
  summary: string;
  highlights: RecommendHighlight[];
  ctaText: string;
  ctaHref: string;
  secondaryCta?: { text: string; href: string };
  prefillMessage: string;
  source: "custom-mlp";
  mlTelemetry: {
    predictedIntent: IntentClass;
    viewerRole: ViewerRole;
    confidence: number;
    matchedTokens: string[];
    matchedEntities: string[];
    probabilities: IntentProbability[];
    architecture: string;
    cvAccuracy: number;
    totalParameters: number;
  };
}

interface IntentModelFile {
  modelName: string;
  architecture: string;
  charWeight?: number;
  classes: IntentClass[];
  vocab: string[];
  idf: number[];
  weights: {
    W1: number[][];
    b1: number[];
    W2: number[][];
    b2: number[];
    W3: number[][];
    b3: number[];
  };
  metrics: {
    datasetSamples: number;
    vocabSize: number;
    epochs: number;
    cvValidationAccuracy: number;
    trainAccuracy: number;
    finalLoss: number;
    totalParameters: number;
  };
}

const typedModel = modelData as IntentModelFile;

const vocabIndex = new Map<string, number>();
typedModel.vocab.forEach((tok, idx) => {
  vocabIndex.set(tok, idx);
});

export const INTENT_LABELS: Record<IntentClass, string> = {
  govtech: "GovTech & Sistem Internal",
  corporate_web: "Website Korporat & Bisnis",
  backend_api: "Backend API & Database",
  frontend_ui: "Frontend UI & Next.js",
  ml_ai: "Custom ML / Deep Learning",
  hiring_availability: "Rekrutmen, CV & Jadwal",
  pricing_timeline: "Biaya, Timeline & Scope",
  fullstack_general: "Full-Stack & Profil Umum",
};

const ROLE_PRIOR: Record<ViewerRole, Partial<Record<IntentClass, number>>> = {
  recruiter: {
    hiring_availability: 1.15,
    fullstack_general: 1.12,
    backend_api: 1.06,
    govtech: 1.04,
  },
  client: {
    corporate_web: 1.16,
    pricing_timeline: 1.16,
    govtech: 1.08,
  },
  developer: {
    ml_ai: 1.14,
    frontend_ui: 1.12,
    backend_api: 1.08,
    fullstack_general: 1.04,
  },
};

interface EntityRule {
  label: string;
  pattern: RegExp;
}

const ENTITY_RULES: EntityRule[] = [
  { label: "React / Next.js", pattern: /\b(react|reactjs|next|nextjs)\b/i },
  { label: "TypeScript", pattern: /\b(ts|typescript)\b/i },
  { label: "Tailwind CSS", pattern: /\b(tailwind|tailwindcss)\b/i },
  { label: "Framer Motion", pattern: /\b(framer|motion|animasi)\b/i },
  { label: "PHP / Laravel", pattern: /\b(php|laravel|eloquent)\b/i },
  { label: "Node.js / Express", pattern: /\b(node|nodejs|express|expressjs|mern)\b/i },
  { label: "MySQL / SQL", pattern: /\b(mysql|sql|erd|relasional)\b/i },
  { label: "MongoDB / Firebase", pattern: /\b(mongo|mongodb|mongoose|firebase|firestore|nosql)\b/i },
  { label: "KP2MI / Kemendagri", pattern: /\b(kp2mi|kemendagri|bangda|kementerian|pemerintah|govtech)\b/i },
  { label: "NDA & Security", pattern: /\b(nda|rahasia|keamanan|audit|rbac|jwt)\b/i },
  { label: "1ADS Production", pattern: /\b(1ads|1adsagency|riga)\b/i },
  { label: "SEO & Landing Page", pattern: /\b(seo|landing|company profile|branding)\b/i },
  { label: "CNN / NumPy / ML", pattern: /\b(cnn|mnist|mlp|numpy|ml|ai|ocr|neural|deep learning|machine learning)\b/i },
  { label: "CV & Interview", pattern: /\b(cv|resume|interview|wawancara|ipk|gpa|sertifikat)\b/i },
  { label: "WFO / Remote", pattern: /\b(wfo|wfh|remote|hybrid|onsite|jakarta)\b/i },
  { label: "Budget & Timeline", pattern: /\b(biaya|harga|tarif|budget|rate|timeline|estimasi|lama|berapa hari|minggu)\b/i },
];

function extractEntities(text: string): string[] {
  const found: string[] = [];
  for (const rule of ENTITY_RULES) {
    if (rule.pattern.test(text)) {
      found.push(rule.label);
    }
  }
  return found.slice(0, 5);
}

interface RoleVariant {
  badge: string;
  headline: string;
  summary: string;
  highlights: RecommendHighlight[];
  ctaText: string;
  ctaHref: string;
  secondaryCta?: { text: string; href: string };
  prefillMessage: string;
}

function buildIntentResponse(
  intent: IntentClass,
  role: ViewerRole,
  entities: string[],
  rawQuery: string,
): RoleVariant {
  const entityNote =
    entities.length > 0
      ? ` Topik spesifik terdeteksi: ${entities.join(", ")}.`
      : "";
  const queryPreview = rawQuery.trim() ? ` (Topik: "${rawQuery.trim()}")` : "";

  switch (intent) {
    case "govtech":
      if (role === "client") {
        return {
          badge: "GOVTECH & ENTERPRISE",
          headline: "Berpengalaman Menangani Sistem Internal Instansi & Kepatuhan NDA",
          summary:
            `Farhan teruji membangun sistem web internal di lingkungan KP2MI (berstatus NDA) serta berpengalaman di Ditjen Bina Bangda Kemendagri—siap menerapkan kontrol akses berbasis peran dan alur keamanan instansi.${entityNote}`,
          highlights: [
            { title: "Internal Web System — KP2MI", tag: "NDA • Restricted", href: "#portfolio" },
            { title: "Ditjen Bina Bangda Kemendagri", tag: "GovTech Experience", href: "#tentang" },
            { title: "Konsultasi Sistem Internal", tag: "Direct Inquiry", href: "#kontak" },
          ],
          ctaText: "Diskusikan Sistem Internal",
          ctaHref: "#kontak",
          prefillMessage: `Halo Farhan, kami membutuhkan pengembangan sistem web internal instansi/perusahaan dengan standar keamanan & NDA.${queryPreview}`,
        };
      }
      return {
        badge: "GOVTECH VERIFIED",
        headline: "Rekam Jejak Nyata di Lingkungan Kementerian & Sistem NDA",
        summary:
          `Teruji bekerja di sektor publik melalui pengembangan web internal KP2MI serta pengalaman IT Support & Web Developer di Kemendagri (Ditjen Bina Bangda), terbiasa dengan struktur data terpusat dan kebijakan kerahasiaan instansi.${entityNote}`,
        highlights: [
          { title: "Internal Web System — KP2MI", tag: "GovTech • NDA", href: "#portfolio" },
          { title: "Kemendagri Experience", tag: "Ditjen Bina Bangda", href: "#tentang" },
          { title: "Zahir Database Certification", tag: "Basis Data", href: "#certif" },
        ],
        ctaText: "Hubungi untuk Posisi / Diskusi",
        ctaHref: "#kontak",
        prefillMessage: `Halo Farhan, tim kami tertarik membahas pengalaman Anda menangani sistem internal instansi di KP2MI dan Kemendagri.${queryPreview}`,
      };

    case "corporate_web":
      if (role === "recruiter") {
        return {
          badge: "PRODUCTION DELIVERY",
          headline: "Terbukti Merilis Website Komersial Klien dari Konsep hingga Live",
          summary:
            `Melalui rilis produksi 1ADS (PT Riga Maju Bersama), Farhan membuktikan kemampuan menerjemahkan kebutuhan bisnis menjadi website responsif, SEO-ready, dan siap tayang di lingkungan produksi.${entityNote}`,
          highlights: [
            { title: "1ADS — PT Riga Maju Bersama", tag: "Live Production", href: "#portfolio" },
            { title: "Partners & Organizations", tag: "Swasta & Pemerintah", href: "#clients" },
            { title: "Full-Stack Web Experience", tag: "End-to-End", href: "#tentang" },
          ],
          ctaText: "Jadwalkan Screening / Kontak",
          ctaHref: "#kontak",
          prefillMessage: `Halo Farhan, kami melihat hasil rilis produksi website 1ADS dan ingin berdiskusi mengenai peluang posisi Web Developer.${queryPreview}`,
        };
      }
      return {
        badge: "CLIENT READY",
        headline: "Website Korporat Cepat, Modern, Responsif & SEO-Ready",
        summary:
          `Seperti yang telah rilis untuk 1ADS (PT Riga Maju Bersama), Farhan membangun website company profile dan katalog bisnis yang fokus pada performa mobile, kejelasan layanan, dan konversi leads langsung.${entityNote}`,
        highlights: [
          { title: "1ADS — PT Riga Maju Bersama", tag: "Live Case Study", href: "#portfolio" },
          { title: "Official Client Partners", tag: "Swasta & Instansi", href: "#clients" },
          { title: "Mulai Konsultasi Proyek", tag: "Fast Response", href: "#kontak" },
        ],
        ctaText: "Mulai Konsultasi Website",
        ctaHref: "#kontak",
        prefillMessage: `Halo Farhan, saya tertarik membuat/redesign website company profile atau landing page bisnis.${queryPreview}`,
      };

    case "backend_api":
      return {
        badge: "BACKEND & DB MATCH",
        headline:
          role === "client"
            ? "Arsitektur Server & Database Andal untuk Operasional Sistem Anda"
            : "Fondasi Kuat di RESTful API, PHP/Laravel, Node.js & MySQL",
        summary:
          `Berperan sebagai Backend Developer utama di Capstone Dicoding x DBS Foundation serta menguasai PHP, Laravel, Node.js/Express, MySQL, MongoDB, dan Firebase Admin—siap merancang API aman, tervalidasi, dan terstruktur.${entityNote}`,
        highlights: [
          { title: "Dicoding x DBS Capstone", tag: "Backend Developer", href: "#tentang" },
          { title: "Internal System KP2MI", tag: "RESTful API & MySQL", href: "#portfolio" },
          { title: "Zahir Database Certification", tag: "SQL & Architecture", href: "#certif" },
        ],
        ctaText: role === "client" ? "Diskusikan Sistem Backend" : "Kontak untuk Role Backend",
        ctaHref: "#kontak",
        prefillMessage: `Halo Farhan, kami ingin berdiskusi mengenai kebutuhan Backend API & perancangan database (Laravel/Node.js/MySQL).${queryPreview}`,
      };

    case "frontend_ui":
      return {
        badge: "FRONTEND & UI/UX",
        headline: "Antarmuka Modern dengan React, Next.js App Router & TypeScript",
        summary:
          `Menggabungkan Next.js, React 18, TypeScript, Tailwind CSS, dan Framer Motion untuk membangun antarmuka interaktif (termasuk kanvas ML real-time & layout responsif mobile-first) dengan struktur komponen yang modular.${entityNote}`,
        highlights: [
          { title: "Portfolio Interactive Architecture", tag: "Next.js • TypeScript", href: "#portfolio" },
          { title: "Live Deep Learning Canvas UI", tag: "Interactive Lab", href: "#ml-lab" },
          { title: "Dicoding & IDCamp Track", tag: "Front & Backend", href: "#certif" },
        ],
        ctaText: role === "developer" ? "Diskusi Arsitektur UI" : "Hubungi untuk Frontend Role",
        ctaHref: "#kontak",
        secondaryCta: { text: "Lihat Interactive Lab", href: "#ml-lab" },
        prefillMessage: `Halo Farhan, kami tertarik dengan implementasi React, Next.js, TypeScript, dan UI interaktif di portofolio Anda.${queryPreview}`,
      };

    case "ml_ai":
      return {
        badge: "CUSTOM ML / DEEP LEARNING",
        headline:
          role === "client"
            ? "Solusi AI & Mini-OCR Ringan Tanpa Ketergantungan API Berbayar"
            : "Neural Network & CNN Dirancang & Dilatih dari Nol (Pure NumPy)",
        summary:
          `Portofolio ini menjalankan 2 model buatan sendiri tanpa API LLM pihak ketiga: Custom CNN untuk pengenalan multi-digit MNIST (98,45% test accuracy, 10.918 parameter) dan Custom NLP Intent MLP (Word+Char4 TF-IDF) yang diekspor ke inferensi TypeScript real-time.${entityNote}`,
        highlights: [
          { title: "Live Multi-Digit CNN Lab", tag: "98.45% MNIST Acc", href: "#ml-lab" },
          { title: "Custom NLP Intent Engine", tag: "Pure NumPy → TS", href: "#portfolio" },
          { title: "Diskusi Implementasi AI", tag: "Custom Model", href: "#kontak" },
        ],
        ctaText: "Buka Live CNN Lab",
        ctaHref: "#ml-lab",
        secondaryCta: { text: "Diskusikan Proyek AI", href: "#kontak" },
        prefillMessage: `Halo Farhan, saya tertarik berdiskusi tentang model Custom CNN/NLP (Pure NumPy -> TypeScript) yang Anda bangun di portofolio ini.${queryPreview}`,
      };

    case "hiring_availability":
      return {
        badge: "OPEN TO WORK • 2026",
        headline: "Siap Bergabung (WFO Jakarta / Hybrid / Remote) & Siap Interview",
        summary:
          `Lulusan/kandidat S1 Teknologi Informasi Universitas Bina Sarana Informatika (GPA 3.58) berdomisili di Jakarta Timur, dilengkapi 4 sertifikasi industri (Dicoding, IDCamp, Zahir, BSI) serta pengalaman nyata di sektor swasta & kementerian.${entityNote}`,
        highlights: [
          { title: "Academic & Career Timeline", tag: "GPA 3.58 • 3 Tracks", href: "#tentang" },
          { title: "4 Verified Certifications", tag: "Dicoding • Zahir • BSI", href: "#certif" },
          { title: "Jadwalkan Interview", tag: "Fast Response", href: "#kontak" },
        ],
        ctaText: "Undang Interview / Minta CV",
        ctaHref: "#kontak",
        prefillMessage: `Halo Farhan, kami dari tim rekrutmen ingin mengundang Anda ke tahap interview / meminta CV terbaru.${queryPreview}`,
      };

    case "pricing_timeline":
      return {
        badge: "PROJECT INQUIRY & SCOPE",
        headline: "Alur Kerja Transparan, Estimasi Timeline Jelas & Konsultasi Langsung",
        summary:
          `Mulai dari diskusi brief kebutuhan, perancangan UI/UX & arsitektur database, pengembangan bertahap per milestone, hingga deploy ke production. Biaya dan durasi menyesuaikan kompleksitas fitur (Company Profile, Landing Page, maupun Sistem Web Kustom).${entityNote}`,
        highlights: [
          { title: "Kirim Brief & Minta Estimasi", tag: "Free Initial Consult", href: "#kontak" },
          { title: "1ADS Live Production", tag: "Corporate Benchmark", href: "#portfolio" },
          { title: "Client & Instansi Partners", tag: "Proven Track", href: "#clients" },
        ],
        ctaText: "Minta Estimasi Biaya & Waktu",
        ctaHref: "#kontak",
        prefillMessage: `Halo Farhan, saya ingin berkonsultasi mengenai estimasi biaya, timeline pengerjaan, dan alur kerja sama untuk proyek web kami.${queryPreview}`,
      };

    case "fullstack_general":
    default:
      return {
        badge: role === "developer" ? "ENGINEERING OVERVIEW" : "TOP TALENT PICK",
        headline: "Full-Stack Developer Adaptif: MERN Stack, Next.js & PHP/Laravel",
        summary:
          `Menggabungkan penguasaan frontend modern (React, Next.js, TypeScript, Tailwind) dan backend solid (Node.js/Express, PHP/Laravel, MySQL, MongoDB) dengan pengalaman produksi nyata di PT Riga Maju Bersama, KP2MI, dan Kemendagri.${entityNote}`,
        highlights: [
          { title: "Featured Production Releases", tag: "Web & ML Lab", href: "#portfolio" },
          { title: "Experience & Education", tag: "GPA 3.58 • Dicoding", href: "#tentang" },
          { title: "4 Industry Certifications", tag: "2024 — 2025", href: "#certif" },
        ],
        ctaText: role === "client" ? "Mulai Diskusi Proyek" : "Hubungi / Jadwalkan Interview",
        ctaHref: "#kontak",
        prefillMessage: `Halo Farhan, saya tertarik berdiskusi lebih lanjut mengenai kapabilitas Full-Stack Anda.${queryPreview}`,
      };
  }
}

function tokenize(text: string): string[] {
  const cleaned = text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
  if (!cleaned) return [];
  const words = cleaned.split(/\s+/).filter((w) => w.length >= 2);
  const bigrams: string[] = [];
  for (let i = 0; i < words.length - 1; i++) {
    bigrams.push(`${words[i]}_${words[i + 1]}`);
  }
  const charNgrams: string[] = [];
  for (const w of words) {
    if (w.length >= 4) {
      const padded = `^${w}$`;
      for (let i = 0; i <= padded.length - 4; i++) {
        charNgrams.push(`c4:${padded.slice(i, i + 4)}`);
      }
    }
  }
  return [...words, ...bigrams, ...charNgrams];
}

function softmax(logits: number[]): number[] {
  const maxVal = Math.max(...logits);
  const exps = logits.map((v) => Math.exp(v - maxVal));
  const sum = exps.reduce((acc, v) => acc + v, 0);
  return exps.map((v) => v / sum);
}

function normalizeRole(role?: string): ViewerRole {
  if (role === "client" || role === "developer" || role === "recruiter") {
    return role;
  }
  return "recruiter";
}

export function predictPortfolioIntent(
  query: string,
  viewerRoleInput = "recruiter",
): AIRecommendationResult {
  const viewerRole = normalizeRole(viewerRoleInput);
  const tokens = tokenize(query);
  const counts = new Map<number, number>();
  const tokenScores: { token: string; score: number }[] = [];
  const matchedEntities = extractEntities(query);
  const charWeight = typedModel.charWeight ?? 0.55;

  for (const tok of tokens) {
    const colIdx = vocabIndex.get(tok);
    if (colIdx !== undefined) {
      counts.set(colIdx, (counts.get(colIdx) ?? 0) + 1);
    }
  }

  let normSq = 0;
  const activeIndices: { idx: number; val: number }[] = [];

  counts.forEach((cnt, colIdx) => {
    const tok = typedModel.vocab[colIdx];
    const tf = 1.0 + Math.log(cnt);
    const weight = tok.startsWith("c4:") ? charWeight : 1.0;
    const tfidf = tf * typedModel.idf[colIdx] * weight;
    normSq += tfidf * tfidf;
    activeIndices.push({ idx: colIdx, val: tfidf });
    if (!tok.includes("_") && !tok.startsWith("c4:")) {
      tokenScores.push({ token: tok, score: tfidf });
    }
  });

  // Fallback gracefully if query has zero known vocabulary tokens
  if (activeIndices.length === 0) {
    const priorIntent: IntentClass =
      viewerRole === "client"
        ? "corporate_web"
        : viewerRole === "developer"
          ? "ml_ai"
          : "fullstack_general";
    const probs = typedModel.classes.map((cls) => ({
      intent: cls,
      label: INTENT_LABELS[cls],
      probability:
        cls === priorIntent ? 0.58 : 0.42 / Math.max(1, typedModel.classes.length - 1),
    }));
    const template = buildIntentResponse(priorIntent, viewerRole, matchedEntities, query);
    return {
      ...template,
      matchScore: 86,
      source: "custom-mlp",
      mlTelemetry: {
        predictedIntent: priorIntent,
        viewerRole,
        confidence: 58.0,
        matchedTokens: [],
        matchedEntities,
        probabilities: probs,
        architecture: typedModel.architecture,
        cvAccuracy: typedModel.metrics.cvValidationAccuracy,
        totalParameters: typedModel.metrics.totalParameters,
      },
    };
  }

  const norm = Math.sqrt(normSq);
  for (const item of activeIndices) {
    item.val /= norm;
  }

  const { W1, b1, W2, b2, W3, b3 } = typedModel.weights;
  const h1Dim = b1.length;
  const h2Dim = b2.length;
  const outDim = b3.length;

  // Layer 1: sparse input -> Dense(h1) + ReLU
  const a1 = new Array<number>(h1Dim);
  for (let j = 0; j < h1Dim; j++) {
    let sum = b1[j];
    for (const item of activeIndices) {
      sum += item.val * W1[item.idx][j];
    }
    a1[j] = sum > 0 ? sum : 0;
  }

  // Layer 2: Dense(h1 -> h2) + ReLU
  const a2 = new Array<number>(h2Dim);
  for (let k = 0; k < h2Dim; k++) {
    let sum = b2[k];
    for (let j = 0; j < h1Dim; j++) {
      if (a1[j] !== 0) {
        sum += a1[j] * W2[j][k];
      }
    }
    a2[k] = sum > 0 ? sum : 0;
  }

  // Layer 3: Dense(h2 -> outDim) + Softmax
  const logits = new Array<number>(outDim);
  for (let c = 0; c < outDim; c++) {
    let sum = b3[c];
    for (let k = 0; k < h2Dim; k++) {
      if (a2[k] !== 0) {
        sum += a2[k] * W3[k][c];
      }
    }
    logits[c] = sum;
  }

  const rawProbs = softmax(logits);

  // Apply gentle Bayesian role affinity so ambiguous queries adapt to the visitor profile
  const priors = ROLE_PRIOR[viewerRole];
  const adjustedProbs = rawProbs.map((p, idx) => {
    const cls = typedModel.classes[idx];
    return p * (priors[cls] ?? 1.0);
  });
  const adjSum = adjustedProbs.reduce((acc, v) => acc + v, 0) || 1;
  const finalProbs = adjustedProbs.map((v) => v / adjSum);

  const ranked: IntentProbability[] = typedModel.classes
    .map((cls, idx) => ({
      intent: cls,
      label: INTENT_LABELS[cls],
      probability: finalProbs[idx],
    }))
    .sort((a, b) => b.probability - a.probability);

  const top = ranked[0];
  const confidencePct = Math.round(top.probability * 1000) / 10;
  const matchScore = Math.min(99, Math.max(84, Math.round(82 + top.probability * 17)));

  const uniqueTokens = tokenScores
    .sort((a, b) => b.score - a.score)
    .map((t) => t.token)
    .filter((tok, idx, arr) => arr.indexOf(tok) === idx)
    .slice(0, 6);

  const template = buildIntentResponse(top.intent, viewerRole, matchedEntities, query);

  return {
    ...template,
    matchScore,
    source: "custom-mlp",
    mlTelemetry: {
      predictedIntent: top.intent,
      viewerRole,
      confidence: confidencePct,
      matchedTokens: uniqueTokens,
      matchedEntities,
      probabilities: ranked,
      architecture: typedModel.architecture,
      cvAccuracy: typedModel.metrics.cvValidationAccuracy,
      totalParameters: typedModel.metrics.totalParameters,
    },
  };
}
