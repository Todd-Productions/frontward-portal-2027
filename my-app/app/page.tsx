"use client";

import { useState } from "react";

import AdminSidebar from "@/src/components/admin/adminsidebar";
import DashboardHeader from "@/src/components/admin/dashboardheader";
import StatsCard from "@/src/components/admin/statscard";
import RevenueChart from "@/src/components/admin/revenuechart";
import NeedsAttention from "@/src/components/admin/attention";
import RecentClients from "@/src/components/admin/recentclient";
import ViewSwitcher from "./viewSwitcher";

type DashboardView = "admin" | "client";

export default function AdminDashboard() {
  const [activeView, setActiveView] =
    useState<DashboardView>("admin");

  return (
    <div className="flex min-h-screen bg-[#F7F8FC]">
      <AdminSidebar />

      <main className="min-w-0 flex-1 p-6 lg:p-10">
        {/* Dashboard View Switcher */}
        <div className="mb-8">
          
          <div className="flex gap-3">
  <button
    type="button"
    onClick={() => setActiveView("admin")}
    className="rounded-lg bg-indigo-600 px-5 py-3 text-white"
  >
    Admin view
  </button>

  <button
    type="button"
    onClick={() => setActiveView("client")}
    className="rounded-lg bg-green-600 px-5 py-3 text-white"
  >
    Client view
  </button>
</div>

          {/* Temporary test indicator */}
          <p className="mt-3 text-sm font-semibold text-indigo-600">
            Current view: {activeView}
          </p>
        </div>

        {activeView === "admin" ? (
          <>
            {/* Admin Dashboard Header */}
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
            <div className="mb-10">
              <p className="text-sm font-semibold uppercase tracking-wider text-indigo-500">
                Client workspace
              </p>

              <h1 className="mt-4 text-4xl font-semibold text-gray-950">
                Welcome to Frontward.
              </h1>

              <p className="mt-3 text-gray-500">
                Here&apos;s an overview of your hosting services.
              </p>
            </div>

            {/* Client Statistics */}
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
              <StatsCard
                title="Active hosting plans"
                value="2"
                description="Your active hosting services"
              />

              <StatsCard
                title="Subscriptions"
                value="3"
                description="Your current subscriptions"
              />

              <StatsCard
                title="Support tickets"
                value="1"
                description="Requests awaiting resolution"
              />
            </div>

            {/* Client Hosting */}
            <section className="mt-8 rounded-2xl border border-gray-200 bg-white p-6">
              <h2 className="text-xl font-semibold text-gray-950">
                My Hosting Services
              </h2>

              <p className="mt-2 text-sm text-gray-500">
                Your current hosting services and plans.
              </p>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-4 rounded-xl border border-gray-200 p-5">
                <div>
                  <h3 className="font-semibold text-gray-950">
                    Business Hosting
                  </h3>

                  <p className="mt-1 text-sm text-gray-500">
                    Example hosting subscription
                  </p>
                </div>

                <span className="rounded-full bg-green-100 px-3 py-1 text-sm font-medium text-green-700">
                  Active
                </span>
              </div>
            </section>

            <p className="mt-6 text-xs text-gray-500">
              All account information is demonstration data.
            </p>
          </>
        )}
      </main>
    </div>
  );
}