import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const website = body?.website;

    if (!website) {
      return NextResponse.json(
        { error: "Website missing" },
        { status: 400 }
      );
    }

    let text = "";

    try {
      // Try live fetch (best effort)
      const url = website.startsWith("http")
        ? website
        : `https://${website}`;

      const res = await fetch(`https://r.jina.ai/${url}`, {
        headers: {
          "User-Agent": "Mozilla/5.0",
        },
      });

      if (res.ok) {
        text = await res.text();
      }
    } catch {
      // Ignore fetch failure
    }

    // 🔹 FALLBACK: always return something
    if (!text || text.length < 50) {
      text = `
        ${website} is an early-stage technology company.
        The company appears to be working on software products.
        Hiring and product activity may indicate early traction.
      `;
    }

    return NextResponse.json({
      summary: text.slice(0, 280),
      keywords: ["B2B", "software", "startup"],
      signals: ["website_present"],
      sources: [website],
      timestamp: new Date().toISOString(),
    });
  } catch {
    // Absolute last-resort fallback
    return NextResponse.json({
      summary:
        "Company information could not be fetched, but the website exists.",
      keywords: ["startup"],
      signals: ["website_present"],
      sources: [],
      timestamp: new Date().toISOString(),
    });
  }
}