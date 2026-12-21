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
    <div className="inline-flex rounded-xl bg-gray-200 p-1">
      <button
        type="button"
        onClick={() => onViewChange("admin")}
        className={`rounded-lg px-5 py-3 ${
          activeView === "admin"
            ? "bg-white font-bold text-black shadow"
            : "text-gray-500"
        }`}
      >
        Admin view
      </button>

      <button
        type="button"
        onClick={() => onViewChange("client")}
        className={`rounded-lg px-5 py-3 ${
          activeView === "client"
            ? "bg-white font-bold text-black shadow"
            : "text-gray-500"
        }`}
      >
        Client view
      </button>
    </div>
  );
}