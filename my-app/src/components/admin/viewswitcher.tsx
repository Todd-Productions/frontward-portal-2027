"use client";

type ViewSwitcherProps = {
  activeView: "admin" | "client";
  onViewChange: (view: "admin" | "client") => void;
};

export default function ViewSwitcher({
  activeView,
  onViewChange,
}: ViewSwitcherProps) {
  return (
    <div className="inline-flex rounded-xl bg-[#E9EAEC] p-1">
      <button
        type="button"
        onClick={() => onViewChange("admin")}
        className={`rounded-lg px-5 py-3 text-sm font-medium transition ${
          activeView === "admin"
            ? "bg-white text-gray-900 shadow-sm"
            : "text-gray-500 hover:text-gray-900"
        }`}
      >
        Admin view
      </button>

      <button
        type="button"
        onClick={() => onViewChange("client")}
        className={`rounded-lg px-5 py-3 text-sm font-medium transition ${
          activeView === "client"
            ? "bg-white text-gray-900 shadow-sm"
            : "text-gray-500 hover:text-gray-900"
        }`}
      >
        Client view
      </button>
    </div>
  );
}