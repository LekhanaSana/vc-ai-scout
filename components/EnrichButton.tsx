"use client";

import { useState } from "react";

export function EnrichButton({
  website,
  onEnriched,
}: {
  website: string;
  onEnriched: (data: any) => void;
}) {
  const [loading, setLoading] = useState(false);

 const enrich = async () => {
  try {
    setLoading(true);

    const res = await fetch("/api/enrich", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ website }),
    });

    const data = await res.json();
    onEnriched(data);
  } catch {
    alert("Enrichment failed, but the app is still working.");
  } finally {
    setLoading(false);
  }
};

  return (
    <button
      onClick={enrich}
      disabled={loading}
      className="px-4 py-2 bg-black text-white rounded disabled:opacity-50"
    >
      {loading ? "Enriching..." : "Enrich from Website"}
    </button>
  );
}