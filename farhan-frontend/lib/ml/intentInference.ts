import modelData from "./intent-model.json";

export type IntentClass =
  | "govtech"
  | "corporate_web"
  | "backend_api"
  | "fullstack_general";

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
  source: "custom-mlp";
  mlTelemetry: {
    predictedIntent: IntentClass;
    confidence: number;
    matchedTokens: string[];
    probabilities: IntentProbability[];
    architecture: string;
    cvAccuracy: number;
    totalParameters: number;
  };
}

interface IntentModelFile {
  modelName: string;
  architecture: string;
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

const INTENT_LABELS: Record<IntentClass, string> = {
  govtech: "GovTech & Sistem Internal",
  corporate_web: "Website Korporat & Bisnis",
  backend_api: "Backend API & Database",
  fullstack_general: "Full-Stack & Profil Umum",
};

const INTENT_RESPONSES: Record<
  IntentClass,
  Omit<AIRecommendationResult, "source" | "mlTelemetry" | "matchScore">
> = {
  govtech: {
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
  },
  corporate_web: {
    badge: "CLIENT READY",
    headline: "Siap Membangun Website Korporat Cepat, Modern & SEO-Ready",
    summary:
      "Terbukti lewat rilis produksi 1ADS (PT Riga Maju Bersama), Farhan terbiasa menerjemahkan identitas bisnis menjadi website profesional yang cepat dan responsif di semua perangkat.",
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
  },
  backend_api: {
    badge: "BACKEND & DB MATCH",
    headline: "Fondasi Kuat di Arsitektur RESTful API, PHP/Laravel & MySQL",
    summary:
      "Selain menguasai PHP, Laravel, Node.js/Express, dan MySQL sejak bangku kuliah (GPA 3.58), Farhan juga berperan sebagai Backend Developer utama pada proyek Capstone Dicoding x DBS Foundation.",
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
  },
  fullstack_general: {
    badge: "TOP TALENT PICK",
    headline: "Full-Stack Developer Adaptif untuk Tim Engineering Modern",
    summary:
      "Menggabungkan penguasaan ekosistem React, Next.js, TypeScript, dan MERN Stack dengan pengalaman kerja nyata di sektor swasta (PT Riga Maju Bersama) maupun instansi pemerintah (KP2MI & Kemendagri).",
    highlights: [
      {
        title: "Featured Releases Catalog",
        tag: "Production & ML Lab",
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
  },
};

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
  return [...words, ...bigrams];
}

function softmax(logits: number[]): number[] {
  const maxVal = Math.max(...logits);
  const exps = logits.map((v) => Math.exp(v - maxVal));
  const sum = exps.reduce((acc, v) => acc + v, 0);
  return exps.map((v) => v / sum);
}

export function predictPortfolioIntent(
  query: string,
  viewerRole = "recruiter",
): AIRecommendationResult {
  const tokens = tokenize(query);
  const counts = new Map<number, number>();
  const tokenScores: { token: string; score: number }[] = [];

  for (const tok of tokens) {
    const colIdx = vocabIndex.get(tok);
    if (colIdx !== undefined) {
      counts.set(colIdx, (counts.get(colIdx) ?? 0) + 1);
    }
  }

  let normSq = 0;
  const activeIndices: { idx: number; val: number }[] = [];

  counts.forEach((cnt, colIdx) => {
    const tf = 1.0 + Math.log(cnt);
    const tfidf = tf * typedModel.idf[colIdx];
    normSq += tfidf * tfidf;
    activeIndices.push({ idx: colIdx, val: tfidf });
    const tok = typedModel.vocab[colIdx];
    if (!tok.includes("_")) {
      tokenScores.push({ token: tok, score: tfidf });
    }
  });

  // Fallback gracefully if query has zero known vocabulary tokens
  if (activeIndices.length === 0) {
    const priorIntent: IntentClass =
      viewerRole === "client" ? "corporate_web" : "fullstack_general";
    const probs = typedModel.classes.map((cls) => ({
      intent: cls,
      label: INTENT_LABELS[cls],
      probability: cls === priorIntent ? 0.65 : 0.1167,
    }));
    const template = INTENT_RESPONSES[priorIntent];
    return {
      ...template,
      matchScore: 88,
      source: "custom-mlp",
      mlTelemetry: {
        predictedIntent: priorIntent,
        confidence: 65.0,
        matchedTokens: [],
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

  // Layer 1: sparse input -> Dense(48) + ReLU
  const a1 = new Array<number>(h1Dim);
  for (let j = 0; j < h1Dim; j++) {
    let sum = b1[j];
    for (const item of activeIndices) {
      sum += item.val * W1[item.idx][j];
    }
    a1[j] = sum > 0 ? sum : 0;
  }

  // Layer 2: Dense(48 -> 24) + ReLU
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

  // Layer 3: Dense(24 -> 4) + Softmax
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
  const ranked: IntentProbability[] = typedModel.classes
    .map((cls, idx) => ({
      intent: cls,
      label: INTENT_LABELS[cls],
      probability: rawProbs[idx],
    }))
    .sort((a, b) => b.probability - a.probability);

  const top = ranked[0];
  const confidencePct = Math.round(top.probability * 1000) / 10;
  // Map model confidence smoothly into portfolio match score (86-99%)
  const matchScore = Math.min(99, Math.max(86, Math.round(84 + top.probability * 15)));

  const uniqueTokens = tokenScores
    .sort((a, b) => b.score - a.score)
    .map((t) => t.token)
    .filter((tok, idx, arr) => arr.indexOf(tok) === idx)
    .slice(0, 5);

  const template = INTENT_RESPONSES[top.intent];

  return {
    ...template,
    matchScore,
    source: "custom-mlp",
    mlTelemetry: {
      predictedIntent: top.intent,
      confidence: confidencePct,
      matchedTokens: uniqueTokens,
      probabilities: ranked,
      architecture: typedModel.architecture,
      cvAccuracy: typedModel.metrics.cvValidationAccuracy,
      totalParameters: typedModel.metrics.totalParameters,
    },
  };
}
