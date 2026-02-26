"use client";

import { useState } from "react";
import { EnrichButton } from "@/components/EnrichButton";
import { scoreCompany } from "@/lib/thesis";
export function EnrichClient({ company }: { company: any }) {
  const [enriched, setEnriched] = useState<any>(null);
const score =
  enriched ? scoreCompany(company, enriched) : null;
  return (
    <div className="space-y-6">
      <EnrichButton
        website={company.website}
        onEnriched={setEnriched}
      />

      {enriched && (
        <div className="bg-white p-6 rounded-lg shadow space-y-4">
          <div>
            <h2 className="font-medium">Summary</h2>
            <p className="text-sm">{enriched.summary}</p>
          </div>

          <div>
            <h2 className="font-medium">Keywords</h2>
            <p className="text-sm">
              {enriched.keywords.join(", ") || "None detected"}
            </p>
          </div>

          <div>
            <h2 className="font-medium">Signals</h2>
            <ul className="list-disc pl-6 text-sm">
              {enriched.signals.length > 0 ? (
                enriched.signals.map((s: string) => (
                  <li key={s}>{s}</li>
                ))
              ) : (
                <li>No signals detected</li>
              )}
            </ul>
          </div>

          <div className="text-xs text-gray-500">
            Sources: {enriched.sources.join(", ")} <br />
            Enriched at: {new Date(enriched.timestamp).toLocaleString()}
          </div>
          {score && (
  <div className="border-t pt-4">
    <h2 className="font-medium">Thesis Match</h2>
    <p className="text-lg font-semibold">
      {score.score} / 100
    </p>

    <ul className="list-disc pl-6 text-sm mt-2">
      {score.reasons.map((r: string) => (
        <li key={r}>{r}</li>
      ))}
    </ul>
  </div>
)}
</div>
      )}
    </div>
  );
}