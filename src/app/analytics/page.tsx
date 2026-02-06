"use client";

import { useState, useMemo } from "react";
import { api } from "~/trpc/react";

export default function AnalyticsPage() {
    const [dateRange, setDateRange] = useState({
        startDate: "",
        endDate: "",
    });
    const [selectedProject, setSelectedProject] = useState<string>("all");
    const [selectedChemical, setSelectedChemical] = useState<string>("all");

    const { data: projects } = api.project.list.useQuery();
    const { data: chemicals } = api.chemical.list.useQuery();
    
    const { data: usageData, isLoading } = api.analytics.chemicalUsageByProject.useQuery({
        startDate: dateRange.startDate ? new Date(dateRange.startDate) : undefined,
        endDate: dateRange.endDate ? new Date(dateRange.endDate) : undefined,
        projectId: selectedProject !== "all" ? selectedProject : undefined,
        chemicalId: selectedChemical !== "all" ? selectedChemical : undefined,
    });

    /*
    const { data: topChemicals } = api.analytics.topChemicals.useQuery({
        startDate: new Date(dateRange.startDate!),
        endDate: new Date(dateRange.endDate!),
        limit: 5,
    });
    */

    // Calculate totals
// Update totals calculation
    const totals = useMemo(() => {
        if (!usageData) return { projects: 0, chemicals: 0, usages: 0, totalExpense: 0 };

        const uniqueChemicals = new Set();
        let totalUsages = 0;
        let totalExpense = 0;

        usageData.forEach(project => {
            totalUsages += project.totalUsage;
            totalExpense += project.totalExpense || 0;
            Object.keys(project.chemicals).forEach(chemId => {
                uniqueChemicals.add(chemId);
            });
        });

        return {
            projects: usageData.length,
            chemicals: uniqueChemicals.size,
            usages: totalUsages,
            totalExpense: totalExpense,
        };
    }, [usageData]);

    return (
        <main className="min-h-screen bg-slate-50 text-blue-900">
            <div className="container mx-auto px-4 py-8">
                <div className="mb-6 flex items-center justify-between">
                    <h1 className="text-3xl font-bold">Chemical Usage Analytics</h1>
                </div>

                {/* Filters */}
                <div className="mb-6 rounded-lg bg-white p-6 shadow">
                    <h2 className="mb-4 text-lg font-semibold">Filters</h2>
                    <div className="grid gap-4 md:grid-cols-4">
                        {/* Start Date */}
                        <div>
                            <label className="mb-2 block text-sm font-medium">Start Date</label>
                            <input
                                type="date"
                                value={dateRange.startDate}
                                onChange={(e) => setDateRange({ ...dateRange, startDate: e.target.value })}
                                className="w-full rounded-lg border border-blue-200 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                            />
                        </div>

                        {/* End Date */}
                        <div>
                            <label className="mb-2 block text-sm font-medium">End Date</label>
                            <input
                                type="date"
                                value={dateRange.endDate}
                                onChange={(e) => setDateRange({ ...dateRange, endDate: e.target.value })}
                                className="w-full rounded-lg border border-blue-200 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                            />
                        </div>

                        {/* Project Filter */}
                        <div>
                            <label className="mb-2 block text-sm font-medium">Project</label>
                            <select
                                value={selectedProject}
                                onChange={(e) => setSelectedProject(e.target.value)}
                                className="w-full rounded-lg border border-blue-200 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                            >
                                <option value="all">All Projects</option>
                                {projects?.map(project => (
                                    <option key={project.id} value={project.id}>
                                        {project.name}
                                    </option>
                                ))}
                            </select>
                        </div>

                        {/* Chemical Filter */}
                        <div>
                            <label className="mb-2 block text-sm font-medium">Chemical</label>
                            <select
                                value={selectedChemical}
                                onChange={(e) => setSelectedChemical(e.target.value)}
                                className="w-full rounded-lg border border-blue-200 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                            >
                                <option value="all">All Chemicals</option>
                                {chemicals?.map(chemical => (
                                    <option key={chemical.id} value={chemical.id}>
                                        {chemical.name}
                                    </option>
                                ))}
                            </select>
                        </div>
                    </div>
                </div>

                {/* Summary Cards */}
                <div className="mb-6 grid gap-4 md:grid-cols-3">
                    <div className="rounded-lg bg-white p-6 shadow">
                        <p className="text-sm text-blue-900/70">Active Projects</p>
                        <p className="text-3xl font-bold">{totals.projects}</p>
                    </div>
                    <div className="rounded-lg bg-white p-6 shadow">
                        <p className="text-sm text-blue-900/70">Chemicals Used</p>
                        <p className="text-3xl font-bold">{totals.chemicals}</p>
                    </div>
                    {/*
                    <div className="rounded-lg bg-white p-6 shadow">
                        <p className="text-sm text-blue-900/70">Total Usages</p>
                        <p className="text-3xl font-bold">{totals.usages}</p>
                    </div>
                    */}
                    <div className="rounded-lg bg-white p-6 shadow">
                        <p className="text-sm text-blue-900/70">Total Expense</p>
                        <p className="text-3xl font-bold">{totals.totalExpense.toFixed(2)} €</p>
                    </div>
                </div>

                {/* Top Chemicals */}
                {/* 
                {topChemicals && topChemicals.length > 0 && (
                    <div className="mb-6 rounded-lg bg-white p-6 shadow">
                        <h2 className="mb-4 text-lg font-semibold">Top 5 Used Chemicals</h2>
                        <div className="space-y-3">
                            {topChemicals.map((item, index) => (
                                <div key={item.chemical.id} className="flex items-center justify-between">
                                    <div className="flex items-center gap-3">
                                        <span className="flex h-8 w-8 items-center justify-center rounded-full bg-blue-100 text-sm font-semibold">
                                            {index + 1}
                                        </span>
                                        <div>
                                            <p className="font-medium">{item.chemical.name}</p>
                                            <p className="text-sm text-blue-900/70">
                                                {item.usageCount} usage{item.usageCount !== 1 ? 's' : ''}
                                            </p>
                                        </div>
                                    </div>
                                    <p className="text-lg font-semibold">
                                        {item.totalAmount.toFixed(2)} {item.unit}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </div>
                )}
                */}

                {/* Usage by Project */}
                <div className="rounded-lg bg-white p-6 shadow">
                    <h2 className="mb-4 text-lg font-semibold">Chemical Usage by Project</h2>
                    
                    {isLoading ? (
                        <p className="text-center text-blue-900/70">Loading...</p>
                    ) : !usageData || usageData.length === 0 ? (
                        <p className="text-center text-blue-900/70">No usage data for selected period</p>
                    ) : (
                        <div className="space-y-6">
                            {usageData.map((projectData) => (
                                <div key={projectData.project.id} className="border-b border-blue-100 pb-6 last:border-0">
                                    <div className="mb-3 flex items-center justify-between">
                                        <h3 className="text-lg font-semibold">{projectData.project.name}</h3>
                                        <span className="text-sm text-blue-900/70">
                                            Code: {projectData.project.code}
                                        </span>
                                    </div>

                                    <div className="overflow-x-auto">
                                        <table className="w-full">
                                            <thead className="bg-blue-50">
                                                <tr>
                                                    <th className="px-4 py-2 text-left text-sm font-semibold">Chemical</th>
                                                    <th className="px-4 py-2 text-left text-sm font-semibold">CAS Number</th>
                                                    <th className="px-4 py-2 text-right text-sm font-semibold">Total Amount Used</th>
                                                    <th className="px-4 py-2 text-right text-sm font-semibold">Usage Count</th>
                                                    <th className="px-4 py-2 text-right text-sm font-semibold">Total Expenses</th>
                                                </tr>
                                            </thead>
                                            <tbody className="divide-y divide-blue-100">
                                                {Object.values(projectData.chemicals).map((chemData: any) => (
                                                    <tr key={chemData.chemical.id} className="hover:bg-blue-50">
                                                        <td className="px-4 py-3 text-sm">{chemData.chemical.name}</td>
                                                        <td className="px-4 py-3 text-sm text-blue-900/70">
                                                            {chemData.chemical.casNumber || "—"}
                                                        </td>
                                                        <td className="px-4 py-3 text-right text-sm font-medium">
                                                            {chemData.totalAmount.toFixed(2)} {chemData.unit}
                                                        </td>
                                                        <td className="px-4 py-3 text-right text-sm">
                                                            {chemData.usageCount}
                                                        </td>
                                                        <td className="px-4 py-3 text-right text-sm text-green-700">
                                                            {chemData.totalExpense.toFixed(2)} €
                                                        </td>
                                                    </tr>
                                                ))}
                                                {/* Total project expenses row */}
                                                <tr className="bg-blue-100 font-semibold">
                                                    <td colSpan={4} className="px-4 py-3 text-right text-sm">
                                                        Project Total:
                                                    </td>
                                                    <td className="px-4 py-3 text-right text-sm text-green-700">
                                                        {projectData.totalExpense.toFixed(2)} €
                                                    </td>
                                                </tr>
                                            </tbody>
                                        </table>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </main>
    );
}
