"use client";

import Link from "next/link";
import { api } from "~/trpc/react";

export default function HomePage() {
  const { data: chemicals } = api.chemical.list.useQuery();
  const { data: containers } = api.container.list.useQuery();
  const { data: projects } = api.project.list.useQuery();
  const { data: recentUsage } = api.usageLog.list.useQuery({ limit: 5 });

  // Calculate statistics
  const stats = {
    totalChemicals: chemicals?.length || 0,
    totalContainers: containers?.length || 0,
    activeProjects: projects?.filter(p => p.status === "ACTIVE").length || 0,
    availableContainers: containers?.filter(c => 
      c.status === "IN USE" || c.status === "NOT OPENED"
    ).length || 0,
    expiredContainers: containers?.filter(c => c.status === "EXPIRED").length || 0,
    emptyContainers: containers?.filter(c => c.status === "EMPTY").length || 0,
  };

  return (
    <main className="min-h-screen bg-slate-50 text-blue-900">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="mb-2 text-3xl font-bold">Dashboard</h1>
          <p className="text-blue-900/70">
            Welcome to LabTrack - Laboratory Chemical Inventory Management System
          </p>
        </div>

        {/* Quick Actions */}
        <div className="mb-8">
          <h2 className="mb-4 text-xl font-semibold">Quick Actions</h2>
          <div className="grid gap-4 md:grid-cols-4">
            <Link
              href="/usage/log"
              className="flex flex-col items-center rounded-lg bg-blue-600 p-6 text-white transition hover:bg-blue-700"
            >
              <svg className="mb-2 h-8 w-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
              </svg>
              <span className="font-semibold">Log Usage</span>
            </Link>
            <Link
              href="/containers/register"
              className="flex flex-col items-center rounded-lg bg-green-600 p-6 text-white transition hover:bg-green-700"
            >
              <svg className="mb-2 h-8 w-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
              </svg>
              <span className="font-semibold">Add Container</span>
            </Link>
            <Link
              href="/chemicals/register"
              className="flex flex-col items-center rounded-lg bg-purple-600 p-6 text-white transition hover:bg-purple-700"
            >
              <svg className="mb-2 h-8 w-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
              </svg>
              <span className="font-semibold">Add Chemical</span>
            </Link>
            <Link
              href="/analytics"
              className="flex flex-col items-center rounded-lg bg-orange-600 p-6 text-white transition hover:bg-orange-700"
            >
              <svg className="mb-2 h-8 w-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
              </svg>
              <span className="font-semibold">View Analytics</span>
            </Link>
          </div>
        </div>

        {/* Statistics Overview */}
        <div className="mb-8">
          <h2 className="mb-4 text-xl font-semibold">Overview</h2>
          <div className="grid gap-4 md:grid-cols-3 lg:grid-cols-6">
            <div className="rounded-lg bg-white p-6 shadow">
              <p className="mb-1 text-sm text-blue-900/70">Total Chemicals</p>
              <p className="text-3xl font-bold">{stats.totalChemicals}</p>
            </div>
            <div className="rounded-lg bg-white p-6 shadow">
              <p className="mb-1 text-sm text-blue-900/70">Total Containers</p>
              <p className="text-3xl font-bold">{stats.totalContainers}</p>
            </div>
            <div className="rounded-lg bg-white p-6 shadow">
              <p className="mb-1 text-sm text-blue-900/70">Available Containers</p>
              <p className="text-3xl font-bold text-green-600">{stats.availableContainers}</p>
            </div>
            <div className="rounded-lg bg-white p-6 shadow">
              <p className="mb-1 text-sm text-blue-900/70">Expired Containers</p>
              <p className="text-3xl font-bold text-red-600">{stats.expiredContainers}</p>
            </div>
            <div className="rounded-lg bg-white p-6 shadow">
              <p className="mb-1 text-sm text-blue-900/70">Empty Containers</p>
              <p className="text-3xl font-bold text-gray-600">{stats.emptyContainers}</p>
            </div>
            <div className="rounded-lg bg-white p-6 shadow">
              <p className="mb-1 text-sm text-blue-900/70">Active Projects</p>
              <p className="text-3xl font-bold">{stats.activeProjects}</p>
            </div>
          </div>
        </div>

        {/* Alerts & Warnings */}
        {(stats.expiredContainers > 0 || stats.emptyContainers > 0) && (
          <div className="mb-8">
            <h2 className="mb-4 text-xl font-semibold">Alerts</h2>
            <div className="space-y-3">
              {stats.expiredContainers > 0 && (
                <div className="flex items-center gap-3 rounded-lg bg-red-50 p-4 text-red-800">
                  <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                  </svg>
                  <div className="flex-1">
                    <p className="font-semibold">Expired Containers</p>
                    <p className="text-sm">
                      {stats.expiredContainers} container{stats.expiredContainers !== 1 ? 's have' : ' has'} expired and should be disposed of properly.
                    </p>
                  </div>
                  <Link href="/containers?status=EXPIRED" className="rounded bg-red-600 px-4 py-2 text-sm font-semibold text-white hover:bg-red-700">
                    View
                  </Link>
                </div>
              )}
              {stats.emptyContainers > 0 && (
                <div className="flex items-center gap-3 rounded-lg bg-yellow-50 p-4 text-yellow-800">
                  <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <div className="flex-1">
                    <p className="font-semibold">Empty Containers</p>
                    <p className="text-sm">
                      {stats.emptyContainers} container{stats.emptyContainers !== 1 ? 's are' : ' is'} empty and should be disposed of properly.
                    </p>
                  </div>
                  <Link href="/containers?status=EMPTY" className="rounded bg-yellow-600 px-4 py-2 text-sm font-semibold text-white hover:bg-yellow-700">
                    View
                  </Link>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Recent Usage */}
        <div className="mb-8">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-xl font-semibold">Recent Usage</h2>
            <Link href="/usage/history" className="text-sm text-blue-600 hover:text-blue-800">
              View All →
            </Link>
          </div>
          
          {recentUsage && recentUsage.length > 0 ? (
            <div className="overflow-x-auto rounded-lg bg-white shadow">
              <table className="w-full">
                <thead className="bg-blue-100">
                  <tr>
                    <th className="px-6 py-3 text-left text-sm font-semibold">Date</th>
                    <th className="px-6 py-3 text-left text-sm font-semibold">Chemical</th>
                    <th className="px-6 py-3 text-left text-sm font-semibold">Project</th>
                    <th className="px-6 py-3 text-left text-sm font-semibold">Employee</th>
                    <th className="px-6 py-3 text-right text-sm font-semibold">Amount</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-blue-100">
                  {recentUsage.map((log) => (
                    <tr key={log.id} className="hover:bg-blue-50">
                      <td className="px-6 py-4 text-sm">
                        {new Date(log.usageDate).toLocaleDateString()}
                      </td>
                      <td className="px-6 py-4 text-sm">{log.container.chemical.name}</td>
                      <td className="px-6 py-4 text-sm text-blue-900/70">{log.project.name}</td>
                      <td className="px-6 py-4 text-sm text-blue-900/70">
                        {log.employee.firstName} {log.employee.lastName}
                      </td>
                      <td className="px-6 py-4 text-right text-sm font-medium">
                        {log.amountUsed.toFixed(2)} {log.container.uom.symbol}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <div className="rounded-lg bg-white p-8 text-center text-blue-900/60 shadow">
              No usage logged yet.
            </div>
          )}
        </div>

        {/* Quick Links */}
        <div className="grid gap-4 md:grid-cols-3">
          <Link href="/chemicals" className="rounded-lg bg-white p-6 shadow transition hover:bg-blue-50">
            <h3 className="mb-2 text-lg font-semibold">Chemicals</h3>
            <p className="text-sm text-blue-900/70">
              View and manage all registered chemicals in the inventory.
            </p>
          </Link>
          <Link href="/containers" className="rounded-lg bg-white p-6 shadow transition hover:bg-blue-50">
            <h3 className="mb-2 text-lg font-semibold">Containers</h3>
            <p className="text-sm text-blue-900/70">
              Track individual container stock levels and expiry dates.
            </p>
          </Link>
          <Link href="/projects" className="rounded-lg bg-white p-6 shadow transition hover:bg-blue-50">
            <h3 className="mb-2 text-lg font-semibold">Projects</h3>
            <p className="text-sm text-blue-900/70">
              Manage research projects and track chemical usage per project.
            </p>
          </Link>
        </div>
      </div>
    </main>
  );
}
