import Link from "next/link";
import AdminSidebar from "@/src/components/admin/adminsidebar";
import DashboardHeader from "@/src/components/admin/dashboardheader";
import StatsCard from "@/src/components/admin/statscard";
import RevenueChart from "@/src/components/admin/revenuechart";
import NeedsAttention from "@/src/components/admin/attention";
import RecentClients from "@/src/components/admin/recentclient";


export default function AdminDashboard() {
  return (
    <div className="flex bg-[#F7F8FC] min-h-screen">
      <AdminSidebar />

      <main className="flex-1 p-10">
        {/* Admin and Client View Buttons */}
<div className="mb-8 inline-flex rounded-xl bg-[#E9EAEC] p-1">
  <Link
    href="/admin/dashboard"
    className="rounded-lg bg-white px-5 py-3 text-sm font-semibold text-gray-900 shadow-sm"
  >
    Admin view
  </Link>

  <Link
    href="/client/dashboard"
    className="rounded-lg px-5 py-3 text-sm font-medium text-gray-500 hover:text-gray-900"
  >
    Client view
  </Link>
</div>
        <DashboardHeader />

        <div className="grid grid-cols-4 gap-6">
          <StatsCard
            title="Monthly recurring revenue"
            value="$12,840"
            description="+ 8.4% from last month"
          />

          <StatsCard
            title="Active clients"
            value="24"
            description="2 onboarded this month"
          />

          <StatsCard
            title="Active subscriptions"
            value="41"
            description="Across 5 service types"
          />

          <StatsCard
            title="Needs attention"
            value="3"
            description="2 cards · 1 support ticket"
          />
        </div>

        <div className="mt-8">
          <RevenueChart />
        </div>

        {/* ADD THESE HERE */}
        <div className="mt-8 grid grid-cols-1 lg:grid-cols-2 gap-6">
          <NeedsAttention />
          <RecentClients />
        </div>

      </main>
    </div>
  );
}