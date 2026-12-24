"use client";

type ClientSection =
  | "overview"
  | "subscriptions"
  | "payment"
  | "invoices"
  | "support"
  | "settings";

type ClientSidebarProps = {
  activeSection: ClientSection;
  onSectionChange: (section: ClientSection) => void;
};

const menuItems: {
  label: string;
  section: ClientSection;
}[] = [
  { label: "Overview", section: "overview" },
  { label: "Subscriptions", section: "subscriptions" },
  { label: "Payment methods", section: "payment" },
  { label: "Invoices", section: "invoices" },
  { label: "Support", section: "support" },
  { label: "Settings", section: "settings" },
];

export default function ClientSidebar({
  activeSection,
  onSectionChange,
}: ClientSidebarProps) {
  return (
    <aside className="flex min-h-screen w-64 shrink-0 flex-col bg-[#151719] p-6 text-white">

      {/* Frontward Logo */}
      <div className="mb-10">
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

          <div>
            <p className="text-sm font-semibold">
              Northstar Studio
            </p>

            <p className="text-xs text-gray-400">
              Client account
            </p>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1">
        <p className="mb-4 px-3 text-xs font-semibold uppercase tracking-widest text-gray-500">
          Workspace
        </p>

        <ul className="space-y-2">
          {menuItems.slice(0, 5).map((item) => (
            <li key={item.section}>
              <button
                type="button"
                onClick={() => onSectionChange(item.section)}
                className={`w-full rounded-lg px-4 py-3 text-left transition ${
                  activeSection === item.section
                    ? "border-l-2 border-[#6366F1] bg-[#2B2E32] text-white"
                    : "text-gray-400 hover:bg-[#2B2E32] hover:text-white"
                }`}
              >
                {item.label}
              </button>
            </li>
          ))}
        </ul>

        <p className="mb-4 mt-12 px-3 text-xs font-semibold uppercase tracking-widest text-gray-500">
          Manage
        </p>

        <button
          type="button"
          onClick={() => onSectionChange("settings")}
          className={`w-full rounded-lg px-4 py-3 text-left transition ${
            activeSection === "settings"
              ? "border-l-2 border-[#6366F1] bg-[#2B2E32] text-white"
              : "text-gray-400 hover:bg-[#2B2E32] hover:text-white"
          }`}
        >
          Settings
        </button>
      </nav>
    </aside>
  );
}