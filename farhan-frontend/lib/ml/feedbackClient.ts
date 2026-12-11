export interface MLFeedbackInput {
  type: "intent_feedback" | "cnn_feedback" | "recommendation_click";
  viewerRole?: string;
  query?: string;
  predictedIntent?: string;
  helpful?: boolean | null;
  correctedLabel?: string | null;
  confidence?: number | null;
  metadata?: Record<string, unknown>;
}

export async function sendMLFeedback(
  payload: MLFeedbackInput,
): Promise<{ ok: boolean; persistedRemote?: boolean }> {
  try {
    const res = await fetch("/api/feedback", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    if (!res.ok) return { ok: false };
    return (await res.json()) as { ok: boolean; persistedRemote?: boolean };
  } catch {
    return { ok: false };
  }
}
