import Link from "next/link";
import { companies } from "@/data/companies";

export default function CompaniesPage() {
  return (
    <div>
      <h1 className="text-2xl font-semibold mb-6">Companies</h1>

      <table className="w-full bg-white rounded-lg shadow">
        <thead>
          <tr className="border-b text-left">
            <th className="p-3">Name</th>
            <th className="p-3">Sector</th>
            <th className="p-3">Stage</th>
            <th className="p-3">Location</th>
          </tr>
        </thead>
        <tbody>
          {companies.map((company) => (
            <tr
              key={company.id}
              className="border-b hover:bg-gray-50"
            >
              <td className="p-3 font-medium">
                <Link
                  href={`/companies/${company.id}`}
                  className="text-blue-600 hover:underline"
                >
                  {company.name}
                </Link>
              </td>
              <td className="p-3">{company.sector}</td>
              <td className="p-3">{company.stage}</td>
              <td className="p-3">{company.location}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}