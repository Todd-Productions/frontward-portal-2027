"use client";

import { useState } from "react";

import AdminSidebar from "@/src/components/admin/adminsidebar";
import ClientSidebar from "@/src/components/client/ClientSidebar";
import DashboardHeader from "@/src/components/admin/dashboardheader";
import StatsCard from "@/src/components/admin/statscard";
import RevenueChart from "@/src/components/admin/revenuechart";
import NeedsAttention from "@/src/components/admin/attention";
import RecentClients from "@/src/components/admin/recentclient";
import ViewSwitcher from "./viewSwitcher";

type DashboardView = "admin" | "client";
type ClientSection =
  | "overview"
  | "subscriptions"
  | "payment"
  | "invoices"
  | "support"
  | "settings";

export default function AdminDashboard() {
  const [activeView, setActiveView] =
    useState<DashboardView>("admin");

    const [clientSection, setClientSection] =
    useState<ClientSection>("overview");

  return (
    <div className="flex min-h-screen bg-[#F7F8FC]">

      {/* Sidebar changes based on selected view */}
{activeView === "admin" ? (
  <AdminSidebar />
) : (
  <ClientSidebar
    activeSection={clientSection}
    onSectionChange={setClientSection}
  />
)}

      <main className="min-w-0 flex-1 p-6 lg:p-10">

        {/* Admin and Client View Buttons */}
        <div className="mb-8">
          <ViewSwitcher
            activeView={activeView}
            onViewChange={setActiveView}
          />
        </div>

        {/* Admin Dashboard */}
        {activeView === "admin" ? (
          <>
            <DashboardHeader />

            {/* Admin Statistics */}
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-4">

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

            {/* Revenue and Attention */}
            <div className="mt-8 grid grid-cols-1 gap-6 xl:grid-cols-3">

              <div className="min-w-0 xl:col-span-2">
                <RevenueChart />
              </div>

              <div className="min-w-0">
                <NeedsAttention />
              </div>

            </div>

            {/* Recent Clients */}
            <div className="mt-8">
              <RecentClients />
            </div>
          </>
        ) : (
          <>
            {/* Client Dashboard */}

            {/* Payment Expiration Alert */}
            <div className="mb-6 flex flex-wrap items-center justify-between gap-4 rounded-xl border border-[#F5D9A5] bg-[#FFF9EF] p-5">

              <div className="flex items-center gap-4">
                <div className="rounded-lg bg-[#FFF0D5] p-3 text-xl">
                  💳
                </div>

                <div>
                  <h2 className="font-semibold text-gray-950">
                    Your card expires next month
                  </h2>

                  <p className="mt-1 text-sm text-gray-500">
                    Update the card ending in 2048 to avoid an interruption in service.
                  </p>
                </div>
              </div>

              <button
                type="button"
                className="rounded-lg border border-gray-200 bg-white px-5 py-3 text-sm font-medium text-gray-900"
              >
                Update card
              </button>
            </div>

            {/* Services and Payment */}
            <div className="grid grid-cols-1 gap-6 xl:grid-cols-3">

              {/* Services */}
              <section className="rounded-2xl border border-gray-200 bg-white p-6 xl:col-span-2">

                <div className="mb-5 flex items-center justify-between">
                  <div>
                    <h2 className="text-xl font-semibold text-gray-950">
                      Your services
                    </h2>

                    <p className="mt-1 text-sm text-gray-500">
                      2 active subscriptions
                    </p>
                  </div>

                  <span className="text-sm font-medium text-indigo-600">
                    View details →
                  </span>
                </div>

                {/* Growth Hosting */}
                <div className="rounded-xl border border-gray-200 p-5">

                  <div className="flex items-center justify-between">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#202329] text-white">
                      ▤
                    </div>

                    <span className="rounded-full bg-green-50 px-3 py-2 text-xs font-medium text-green-700">
                      Active
                    </span>
                  </div>

                  <h3 className="mt-5 text-lg font-semibold text-gray-950">
                    Growth Hosting
                  </h3>

                  <p className="mt-2 text-sm text-gray-500">
                    Managed hosting, maintenance, and 24/7 monitoring for northstar.studio
                  </p>

                  <div className="mt-6 grid grid-cols-3 gap-4 border-t border-gray-200 pt-5 text-sm">

                    <div>
                      <p className="text-xs text-gray-400">
                        Hosted on
                      </p>
                      <p className="mt-2 font-semibold text-gray-950">
                        Vercel
                      </p>
                    </div>

                    <div>
                      <p className="text-xs text-gray-400">
                        Renews
                      </p>
                      <p className="mt-2 font-semibold text-gray-950">
                        June 1, 2025
                      </p>
                    </div>

                    <div>
                      <p className="text-xs text-gray-400">
                        Monthly
                      </p>
                      <p className="mt-2 font-semibold text-gray-950">
                        $320.00
                      </p>
                    </div>

                  </div>
                </div>

                {/* Care Plan */}
                <div className="mt-4 flex items-center justify-between rounded-xl border border-gray-200 p-5">

                  <div>
                    <h3 className="font-semibold text-gray-950">
                      Frontward Care Plan
                    </h3>

                    <p className="mt-1 text-sm text-gray-500">
                      Updates, backups, and priority support
                    </p>
                  </div>

                  <p className="font-semibold text-gray-950">
                    $140/mo
                  </p>
                </div>
              </section>

              {/* Right Column */}
              <div className="space-y-6">

                {/* Next Payment */}
                <section className="rounded-2xl border border-gray-200 bg-white p-6">

                  <h2 className="text-xl font-semibold text-gray-950">
                    Next payment
                  </h2>

                  <p className="mt-1 text-sm text-gray-500">
                    Due June 1, 2025
                  </p>

                  <p className="mt-6 text-4xl font-semibold text-gray-950">
                    $460.00
                  </p>

                  <p className="mt-4 text-sm text-gray-500">
                    VISA ···· 2048
                  </p>

                  <button
                    type="button"
                    className="mt-6 w-full rounded-lg border border-gray-200 px-4 py-3 text-sm font-medium text-gray-900"
                  >
                    Manage payment methods
                  </button>
                </section>

                {/* Support */}
                <section className="rounded-2xl border border-indigo-100 bg-[#F3F3FF] p-6">

                  <h2 className="text-xl font-semibold text-gray-950">
                    How can we help?
                  </h2>

                  <p className="mt-3 text-sm text-gray-500">
                    Questions about your website or account?
                    Our team is here.
                  </p>

                  <button
                    type="button"
                    className="mt-6 rounded-lg border border-gray-200 bg-white px-5 py-3 text-sm font-medium text-gray-900"
                  >
                    Submit a support ticket
                  </button>
                </section>
              </div>
            </div>

            {/* Recent Invoices */}
            <section className="mt-6 overflow-hidden rounded-2xl border border-gray-200 bg-white">

              <div className="flex items-center justify-between border-b border-gray-200 p-6">
                <div>
                  <h2 className="text-xl font-semibold text-gray-950">
                    Recent invoices
                  </h2>

                  <p className="mt-1 text-sm text-gray-500">
                    Billing history for your account
                  </p>
                </div>

                <span className="text-sm font-medium text-indigo-600">
                  View all invoices →
                </span>
              </div>

              {[
                { id: "INV-1048", date: "May 1, 2025" },
                { id: "INV-1024", date: "Apr 1, 2025" },
                { id: "INV-0998", date: "Mar 1, 2025" },
              ].map((invoice) => (
                <div
                  key={invoice.id}
                  className="flex flex-wrap items-center justify-between gap-4 border-b border-gray-100 px-6 py-5 last:border-b-0"
                >

                  <div>
                    <p className="font-semibold text-gray-950">
                      {invoice.id}
                    </p>

                    <p className="mt-1 text-sm text-gray-500">
                      {invoice.date}
                    </p>
                  </div>

                  <span className="rounded-full bg-green-50 px-3 py-1 text-xs font-medium text-green-700">
                    Paid
                  </span>

                  <p className="font-semibold text-gray-950">
                    $460.00
                  </p>

                  <span className="text-sm font-medium text-indigo-600">
                    Download ↓
                  </span>
                </div>
              ))}
            </section>

            <p className="mt-5 text-xs text-gray-500">
              All billing and account information is demonstration data.
            </p>
          </>
        )}
      </main>
    </div>
  );
}