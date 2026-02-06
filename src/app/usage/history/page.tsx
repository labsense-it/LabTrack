"use client";

import Link from "next/link";
import { useState, useMemo } from "react";
import { api } from "~/trpc/react";

type SortField = "usageDate" | "container" | "project" | "employee" | "amountUsed";
type SortDirection = "asc" | "desc";

export default function UsageHistoryPage() {
    const { data: usageLogs } = api.usageLog.list.useQuery();
    const { data: projects } = api.project.list.useQuery();

    const [sortField, setSortField] = useState<SortField>("usageDate");
    const [sortDirection, setSortDirection] = useState<SortDirection>("desc");
    const [searchQuery, setSearchQuery] = useState("");
    const [projectFilter, setProjectFilter] = useState<string>("all");
    const [dateFilter, setDateFilter] = useState<string>("");  // New date filter

    const handleSort = (field: SortField) => {
        if (sortField === field) {
            setSortDirection(sortDirection === "asc" ? "desc" : "asc");
        } else {
            setSortField(field);
            setSortDirection("asc");
        }
    };

    const filteredAndSortedUsage = useMemo(() => {
        if (!usageLogs) return [];

        // Filter
        let filtered = usageLogs.filter(log => {
            const matchesSearch = 
                log.container.barcode.toLowerCase().includes(searchQuery.toLowerCase()) ||
                log.container.chemical.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                `${log.employee.firstName} ${log.employee.lastName}`.toLowerCase().includes(searchQuery.toLowerCase()) ||
                log.project.name.toLowerCase().includes(searchQuery.toLowerCase());

            const matchesProject = 
                projectFilter === "all" || 
                log.project.id === projectFilter;

            // Date filter - compare dates without time
            const matchesDate = !dateFilter || 
                new Date(log.usageDate).toISOString().split('T')[0] === dateFilter;

            return matchesSearch && matchesProject && matchesDate;
        });

        // Sort
        return filtered.sort((a, b) => {
            let aValue: string | number | Date;
            let bValue: string | number | Date;

            switch (sortField) {
                case "usageDate":
                    aValue = new Date(a.usageDate).getTime();
                    bValue = new Date(b.usageDate).getTime();
                    break;
                case "container":
                    aValue = a.container.chemical.name.toLowerCase();
                    bValue = b.container.chemical.name.toLowerCase();
                    break;
                case "project":
                    aValue = a.project.name.toLowerCase();
                    bValue = b.project.name.toLowerCase();
                    break;
                case "employee":
                    aValue = `${a.employee.firstName} ${a.employee.lastName}`.toLowerCase();
                    bValue = `${b.employee.firstName} ${b.employee.lastName}`.toLowerCase();
                    break;
                case "amountUsed":
                    aValue = a.amountUsed;
                    bValue = b.amountUsed;
                    break;
                default:
                    return 0;
            }

            if (aValue < bValue) return sortDirection === "asc" ? -1 : 1;
            if (aValue > bValue) return sortDirection === "asc" ? 1 : -1;
            return 0;
        });
    }, [usageLogs, sortField, sortDirection, searchQuery, projectFilter, dateFilter]);

    const SortIcon = ({ field }: { field: SortField }) => {
        if (sortField !== field) {
            return (
                <svg className="ml-1 inline h-4 w-4 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16V4m0 0L3 8m4-4l4 4m6 0v12m0 0l4-4m-4 4l-4-4" />
                </svg>
            );
        }
        return sortDirection === "asc" ? (
            <svg className="ml-1 inline h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 15l7-7 7 7" />
            </svg>
        ) : (
            <svg className="ml-1 inline h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
        );
    };

    return (
        <main className="min-h-screen bg-slate-50 text-blue-900">
            <div className="container mx-auto px-4 py-8">
                <div className="mb-6 flex items-center justify-between">
                    <h1 className="text-3xl font-bold">Usage History</h1>
                    <Link
                        href="/analytics"
                        className="rounded-lg bg-green-600 px-4 py-2 text-center text-white transition hover:bg-green-700"
                    >
                        Show Analytics
                    </Link>
                </div>

                {/* Filters */}
                <div className="mb-4 flex flex-col gap-4 md:flex-row">
                    {/* Search Input */}
                    <div className="flex-1">
                        <input
                            type="text"
                            placeholder="Search by chemical, container, project, or employee"
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="w-full rounded-lg border border-blue-200 px-4 py-2 text-sm focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                        />
                    </div>

                    {/* Date Filter */}
                    <div className="w-full md:w-48">
                        <input
                            type="date"
                            value={dateFilter}
                            onChange={(e) => setDateFilter(e.target.value)}
                            className="w-full rounded-lg border border-blue-200 px-4 py-2 text-sm focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                        />
                    </div>

                    {/* Project Filter */}
                    <div className="w-full md:w-48">
                        <select
                            value={projectFilter}
                            onChange={(e) => setProjectFilter(e.target.value)}
                            className="w-full rounded-lg border border-blue-200 px-4 py-2 text-sm focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                        >
                            <option value="all">All Projects</option>
                            {projects?.map(project => (
                                <option key={project.id} value={project.id}>
                                    {project.name}
                                </option>
                            ))}
                        </select>
                    </div>

                    {/* Clear Filters Button (optional) */}
                    {(searchQuery || dateFilter || projectFilter !== "all") && (
                        <button
                            onClick={() => {
                                setSearchQuery("");
                                setDateFilter("");
                                setProjectFilter("all");
                            }}
                            className="rounded-lg border border-blue-300 px-4 py-2 text-sm text-blue-900 transition hover:bg-blue-50"
                        >
                            Clear
                        </button>
                    )}

                    {/* Results Count */}
                    <div className="flex items-center text-sm text-blue-900/70">
                        {filteredAndSortedUsage.length} record{filteredAndSortedUsage.length !== 1 ? 's' : ''}
                    </div>
                </div>

                {filteredAndSortedUsage && filteredAndSortedUsage.length > 0 ? (
                    <div className="overflow-x-auto rounded-lg bg-white shadow">
                        <table className="w-full">
                            <thead className="bg-blue-100">
                                <tr>
                                    <th
                                        className="cursor-pointer px-6 py-3 text-left text-sm font-semibold transition hover:bg-blue-200"
                                        onClick={() => handleSort("usageDate")}
                                    >
                                        Date
                                        <SortIcon field="usageDate" />
                                    </th>
                                    <th
                                        className="cursor-pointer px-6 py-3 text-left text-sm font-semibold transition hover:bg-blue-200"
                                        onClick={() => handleSort("container")}
                                    >
                                        Chemical / Container
                                        <SortIcon field="container" />
                                    </th>
                                    <th
                                        className="cursor-pointer px-6 py-3 text-left text-sm font-semibold transition hover:bg-blue-200"
                                        onClick={() => handleSort("project")}
                                    >
                                        Project
                                        <SortIcon field="project" />
                                    </th>
                                    <th
                                        className="cursor-pointer px-6 py-3 text-left text-sm font-semibold transition hover:bg-blue-200"
                                        onClick={() => handleSort("employee")}
                                    >
                                        Employee
                                        <SortIcon field="employee" />
                                    </th>
                                    <th
                                        className="cursor-pointer px-6 py-3 text-right text-sm font-semibold transition hover:bg-blue-200"
                                        onClick={() => handleSort("amountUsed")}
                                    >
                                        Amount Used
                                        <SortIcon field="amountUsed" />
                                    </th>
                                    <th className="px-6 py-3 text-left text-sm font-semibold">
                                        Notes
                                    </th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-blue-100">
                                {filteredAndSortedUsage.map((log) => (
                                    <tr key={log.id} className="transition hover:bg-blue-50">
                                        <td className="px-6 py-4 text-sm text-blue-900">
                                            {new Date(log.usageDate).toLocaleDateString()}
                                        </td>
                                        <td className="px-6 py-4">
                                            <div className="text-sm font-medium text-blue-900">
                                                {log.container.chemical.name}
                                            </div>
                                            <div className="text-xs text-blue-900/70">
                                                {log.container.barcode}
                                            </div>
                                        </td>
                                        <td className="px-6 py-4 text-sm text-blue-900/70">
                                            {log.project.name}
                                        </td>
                                        <td className="px-6 py-4 text-sm text-blue-900/70">
                                            {log.employee.firstName} {log.employee.lastName}
                                        </td>
                                        <td className="px-6 py-4 text-right text-sm font-medium text-blue-900">
                                            {log.amountUsed.toFixed(2)} {log.container.uom.symbol}
                                        </td>
                                        <td className="px-6 py-4 text-sm text-blue-900/70">
                                            {log.notes || "—"}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                ) : (
                    <div className="text-center text-blue-900/60">
                        {usageLogs?.length === 0 
                            ? "No usage history yet."
                            : "No usage history matches your filters."}
                    </div>
                )}
            </div>
        </main>
    );
}
