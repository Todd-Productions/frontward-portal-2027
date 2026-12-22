"use client";

type View = "admin" | "client";

type ViewSwitcherProps = {
  activeView: View;
  onViewChange: (view: View) => void;
};

export default function ViewSwitcher({
  activeView,
  onViewChange,
}: ViewSwitcherProps) {
  return (
    <div
      className="inline-flex rounded-xl bg-[#E9EAEC] p-1"
      role="group"
      aria-label="Dashboard view"
    >
      <button
        type="button"
        onClick={() => onViewChange("admin")}
        aria-pressed={activeView === "admin"}
        className={`rounded-lg px-5 py-3 text-sm font-semibold transition-colors ${
          activeView === "admin"
            ? "bg-white text-gray-950 shadow-sm"
            : "text-gray-500 hover:text-gray-900"
        }`}
      >
        Admin view
      </button>

      <button
        type="button"
        onClick={() => onViewChange("client")}
        aria-pressed={activeView === "client"}
        className={`rounded-lg px-5 py-3 text-sm font-semibold transition-colors ${
          activeView === "client"
            ? "bg-white text-gray-950 shadow-sm"
            : "text-gray-500 hover:text-gray-900"
        }`}
      >
        Client view
      </button>
    </div>
  );
}