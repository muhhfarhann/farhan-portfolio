import { NextResponse } from "next/server";

const BACKEND_BASE_URL =
  process.env.NEXT_PUBLIC_BACKEND_URL || "https://farhan-portfolyo.netlify.app";

export interface FeedbackPayload {
  type: "intent_feedback" | "cnn_feedback" | "recommendation_click";
  viewerRole?: string;
  query?: string;
  predictedIntent?: string;
  helpful?: boolean | null;
  correctedLabel?: string | null;
  confidence?: number | null;
  metadata?: Record<string, unknown>;
}

export async function POST(req: Request) {
  try {
    const payload = (await req.json()) as FeedbackPayload;
    if (!payload?.type) {
      return NextResponse.json(
        { ok: false, error: "Missing feedback type" },
        { status: 400 },
      );
    }

    let persistedRemote = false;
    try {
      const upstream = await fetch(`${BACKEND_BASE_URL}/api/feedback`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
        signal: AbortSignal.timeout(3500),
      });
      persistedRemote = upstream.ok;
    } catch {
      persistedRemote = false;
    }

    return NextResponse.json({
      ok: true,
      persistedRemote,
      recordedAt: new Date().toISOString(),
    });
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid feedback payload" },
      { status: 400 },
    );
  }
}
