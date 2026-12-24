import Link from "next/link";

export default function ClientSidebar() {
  return (
    <aside className="flex min-h-screen w-64 shrink-0 flex-col bg-[#151719] p-6 text-white">

      {/* Frontward Logo */}
      <div className="mb-10 flex items-center gap-3">
        <div className="flex items-end gap-1">
          <span className="h-4 w-2 rounded-full bg-[#6366F1]" />
          <span className="h-6 w-2 rounded-full bg-[#6366F1]" />
          <span className="h-8 w-2 rounded-full bg-[#6366F1]" />
        </div>

        <h1 className="text-3xl font-bold tracking-tight">
          frontward
        </h1>
      </div>

      {/* Client Account */}
      <div className="mb-10 rounded-xl border border-[#35383C] bg-[#222528] p-4">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-[#6366F1] font-bold">
            NS
          </div>

          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-semibold">
              Northstar Studio
            </p>

            <p className="text-xs text-gray-400">
              Client account
            </p>
          </div>

          <span className="text-gray-400">›</span>
        </div>
      </div>

      {/* Workspace Navigation */}
      <nav className="flex-1">
        <p className="mb-4 px-3 text-xs font-semibold uppercase tracking-widest text-gray-500">
          Workspace
        </p>

        <ul className="space-y-2">
          <li className="rounded-lg border-l-2 border-[#6366F1] bg-[#2B2E32] px-4 py-3 font-medium">
            Overview
          </li>

          <li className="rounded-lg px-4 py-3 text-gray-400">
            Subscriptions
          </li>

          <li className="rounded-lg px-4 py-3 text-gray-400">
            Payment methods
          </li>

          <li className="rounded-lg px-4 py-3 text-gray-400">
            Invoices
          </li>

          <li className="rounded-lg px-4 py-3 text-gray-400">
            Support
          </li>
        </ul>

        {/* Manage Section */}
        <p className="mb-4 mt-12 px-3 text-xs font-semibold uppercase tracking-widest text-gray-500">
          Manage
        </p>

        <div className="rounded-lg px-4 py-3 text-gray-400">
          Settings
        </div>
      </nav>
    </aside>
  );
}