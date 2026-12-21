import Link from "next/link";

export default function ClientDashboard() {
  return (
    <div className="min-h-screen bg-[#F7F8FC] p-10">
      {/* View Switcher */}
      <div className="mb-8 inline-flex rounded-xl bg-[#E9EAEC] p-1">
        <Link
          href="/admin/dashboard"
          className="rounded-lg px-5 py-3 text-sm font-medium text-gray-500 hover:text-gray-900"
        >
          Admin view
        </Link>

        <Link
          href="/client/dashboard"
          className="rounded-lg bg-white px-5 py-3 text-sm font-semibold text-gray-900 shadow-sm"
        >
          Client view
        </Link>
      </div>

      <h1 className="text-4xl font-semibold text-gray-950">
        Client Dashboard
      </h1>

      <p className="mt-4 text-gray-600">
        Welcome to your Frontward client portal.
      </p>
    </div>
  );
}