import { NextResponse } from "next/server";
import { predictPortfolioIntent } from "@/lib/ml/intentInference";

interface RecommendRequest {
  query?: string;
  viewerRole?: string;
}

export async function POST(req: Request) {
  try {
    const body = (await req.json()) as RecommendRequest;
    const query = (body.query || "").trim();
    const viewerRole = body.viewerRole || "recruiter";

    const result = predictPortfolioIntent(query, viewerRole);
    return NextResponse.json(result);
  } catch {
    const fallback = predictPortfolioIntent("", "recruiter");
    return NextResponse.json(fallback);
  }
}
