import { companies } from "@/data/companies";
import { EnrichClient } from "./EnrichClient";

type PageProps = {
  params: Promise<{
    id: string;
  }>;
};

export default async function CompanyProfile({ params }: PageProps) {
  const { id } = await params;
  const company = companies.find((c) => c.id === id);

  if (!company) {
    return <div>Company not found</div>;
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold">{company.name}</h1>
        <p className="text-gray-600">{company.description}</p>
      </div>

      {/* Client-side enrichment UI */}
      <EnrichClient company={company} />
    </div>
  );
}