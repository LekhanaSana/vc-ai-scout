type EnrichedData = {
  keywords: string[];
  signals: string[];
};

type Company = {
  stage: string;
  sector: string;
};

export function scoreCompany(
  company: Company,
  enriched: EnrichedData
) {
  let score = 0;
  const reasons: string[] = [];

  if (enriched.keywords.includes("developer")) {
    score += 30;
    reasons.push("Developer-focused product (+30)");
  }

  if (company.sector.includes("B2B")) {
    score += 20;
    reasons.push("B2B market focus (+20)");
  }

  if (enriched.signals.includes("careers_page")) {
    score += 20;
    reasons.push("Hiring activity detected (+20)");
  }

  if (company.stage === "Seed") {
    score += 15;
    reasons.push("Seed-stage company (+15)");
  }

  return { score, reasons };
}
