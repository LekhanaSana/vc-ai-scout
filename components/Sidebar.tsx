import Link from "next/link";

export function Sidebar() {
  return (
    <aside className="w-64 min-h-screen border-r bg-white p-6">
      <h1 className="text-xl font-bold mb-6">VC AI Scout</h1>

      <nav className="space-y-3 text-gray-700">
        <Link href="/companies" className="block hover:text-black">
          Companies
        </Link>
        <Link href="/lists" className="block hover:text-black">
          Lists
        </Link>
        <Link href="/saved" className="block hover:text-black">
          Saved Searches
        </Link>
      </nav>
    </aside>
  );
}