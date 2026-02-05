"use client";

import Link from "next/link";
import { useState, useMemo } from "react";
import { api } from "~/trpc/react";

type SortField = "barcode" | "lotNumber" | "chemical" | "currentAmount" | "status";
type SortDirection = "asc" | "desc";

export default function ContainersPage() {
    const { data: containers } = api.container.list.useQuery();
    const [sortField, setSortField] = useState<SortField>("barcode");
    const [sortDirection, setSortDirection] = useState<SortDirection>("asc");
    const [searchQuery, setSearchQuery] = useState("");
    const [chemicalFilter, setChemicalFilter] = useState<string>("all");
    const [statusFilter, setStatusFilter] = useState<string>("all");

    const handleSort = (field: SortField) => {
        if (sortField === field) {
            setSortDirection(sortDirection === "asc" ? "desc" : "asc");
        } else {
            setSortField(field);
            setSortDirection("asc");
        }
    };

    // Get unique chemicals for filter dropdown
    const uniqueChemicals = useMemo(() => {
        if (!containers) return [];
        const chemicals = containers.map(c => ({
            id: c.chemical.id,
            name: c.chemical.name
        }));
        // Remove duplicates by id
        const uniqueMap = new Map(chemicals.map(c => [c.id, c]));
        return Array.from(uniqueMap.values()).sort((a, b) => 
            a.name.localeCompare(b.name)
        );
    }, [containers]);

    // Get unique statuses for filter dropdown
    const uniqueStatuses = useMemo(() => {
        if (!containers) return [];
        const statuses = containers
            .map(c => c.status)
            .filter((s): s is string => !!s);
        return Array.from(new Set(statuses)).sort();
    }, [containers]);

    const filteredAndSortedContainers = useMemo(() => {
        if (!containers) return [];

        // Filter
        let filtered = containers.filter(container => {
            const matchesSearch = 
                container.barcode?.toLowerCase().includes(searchQuery.toLowerCase()) ||
                container.lotNumber?.toLowerCase().includes(searchQuery.toLowerCase());

            const matchesChemical = 
                chemicalFilter === "all" || 
                container.chemical.id === chemicalFilter;

            const matchesStatus = 
                statusFilter === "all" || 
                container.status === statusFilter;

            return matchesSearch && matchesChemical && matchesStatus;
        });

        // Sort
        return filtered.sort((a, b) => {
            let aValue: string | number;
            let bValue: string | number;

            switch (sortField) {
                case "barcode":
                    aValue = a.barcode?.toLowerCase() || "";
                    bValue = b.barcode?.toLowerCase() || "";
                    break;
                case "lotNumber":
                    aValue = a.lotNumber?.toLowerCase() || "";
                    bValue = b.lotNumber?.toLowerCase() || "";
                    break;
                case "chemical":
                    aValue = a.chemical.name.toLowerCase();
                    bValue = b.chemical.name.toLowerCase();
                    break;
                case "currentAmount":
                    aValue = a.currentAmount || 0;
                    bValue = b.currentAmount || 0;
                    break;
                case "status":
                    aValue = a.status?.toLowerCase() || "";
                    bValue = b.status?.toLowerCase() || "";
                    break;
                default:
                    return 0;
            }

            if (aValue < bValue) return sortDirection === "asc" ? -1 : 1;
            if (aValue > bValue) return sortDirection === "asc" ? 1 : -1;
            return 0;
        });
    }, [containers, sortField, sortDirection, searchQuery, chemicalFilter, statusFilter]);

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
                    <h1 className="text-3xl font-bold">Containers</h1>
                    <Link
                        href="/containers/register"
                        className="rounded-lg bg-blue-600 px-4 py-2 text-center text-white transition hover:bg-blue-700"
                    >
                        Register New
                    </Link>
                </div>

                {/* Filters */}
                <div className="mb-4 flex flex-col gap-4 md:flex-row">
                    {/* Search Input */}
                    <div className="flex-1">
                        <input
                            type="text"
                            placeholder="Search by barcode or LOT number"
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="w-full rounded-lg border border-blue-200 px-4 py-2 text-sm focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                        />
                    </div>

                    {/* Chemical Filter */}
                    <div className="w-full md:w-56">
                        <select
                            value={chemicalFilter}
                            onChange={(e) => setChemicalFilter(e.target.value)}
                            className="w-full rounded-lg border border-blue-200 px-4 py-2 text-sm focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                        >
                            <option value="all">All Chemicals</option>
                            {uniqueChemicals.map(chemical => (
                                <option key={chemical.id} value={chemical.id}>
                                    {chemical.name}
                                </option>
                            ))}
                        </select>
                    </div>

                    {/* Status Filter */}
                    <div className="w-full md:w-48">
                        <select
                            value={statusFilter}
                            onChange={(e) => setStatusFilter(e.target.value)}
                            className="w-full rounded-lg border border-blue-200 px-4 py-2 text-sm focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                        >
                            <option value="all">All Statuses</option>
                            {uniqueStatuses.map(status => (
                                <option key={status} value={status}>
                                    {status}
                                </option>
                            ))}
                        </select>
                    </div>

                    {/* Results Count */}
                    <div className="flex items-center text-sm text-blue-900/70">
                        {filteredAndSortedContainers.length} container{filteredAndSortedContainers.length !== 1 ? 's' : ''}
                    </div>
                </div>

                {filteredAndSortedContainers && filteredAndSortedContainers.length > 0 ? (
                    <div className="overflow-x-auto rounded-lg bg-white shadow">
                        <table className="w-full">
                            <thead className="bg-blue-100">
                                <tr>
                                    <th
                                        className="cursor-pointer px-6 py-3 text-left text-sm font-semibold transition hover:bg-blue-200"
                                        onClick={() => handleSort("barcode")}
                                    >
                                        Barcode
                                        <SortIcon field="barcode" />
                                    </th>
                                    <th
                                        className="cursor-pointer px-6 py-3 text-left text-sm font-semibold transition hover:bg-blue-200"
                                        onClick={() => handleSort("lotNumber")}
                                    >
                                        LOT Number
                                        <SortIcon field="lotNumber" />
                                    </th>
                                    <th
                                        className="cursor-pointer px-6 py-3 text-left text-sm font-semibold transition hover:bg-blue-200"
                                        onClick={() => handleSort("chemical")}
                                    >
                                        Chemical
                                        <SortIcon field="chemical" />
                                    </th>
                                    <th
                                        className="cursor-pointer px-6 py-3 text-left text-sm font-semibold transition hover:bg-blue-200"
                                        onClick={() => handleSort("currentAmount")}
                                    >
                                        Available Quantity
                                        <SortIcon field="currentAmount" />
                                    </th>
                                    <th
                                        className="cursor-pointer px-6 py-3 text-left text-sm font-semibold transition hover:bg-blue-200"
                                        onClick={() => handleSort("status")}
                                    >
                                        Status
                                        <SortIcon field="status" />
                                    </th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-blue-100">
                                {filteredAndSortedContainers.map((container) => {
                                    return (
                                        <tr
                                            key={container.id}
                                            className="transition hover:bg-blue-50"
                                        >
                                            <td className="px-6 py-4">
                                                <Link
                                                    href={`/containers/${container.id}`}
                                                    className="font-medium text-blue-600 hover:text-blue-800 hover:underline"
                                                >
                                                    {container.barcode}
                                                </Link>
                                            </td>
                                            <td className="px-6 py-4 text-sm text-blue-900/70">
                                                {container.lotNumber || "—"}
                                            </td>
                                            <td className="px-6 py-4 text-sm text-blue-900/70">
                                                {container.chemical.name}
                                            </td>
                                            <td className="px-6 py-4 text-sm text-blue-900/70">
                                                {container.currentAmount} {container.unit}
                                            </td>
                                            <td className="px-6 py-4">
                                                <span className={`inline-flex rounded-full px-2 py-1 text-xs font-semibold ${
                                                    container.status === "IN USE" 
                                                        ? "bg-green-100 text-green-800"
                                                        : container.status === "NOT OPENED"
                                                        ? "bg-blue-100 text-blue-800"
                                                        : container.status === "EMPTY"
                                                        ? "bg-gray-100 text-gray-800"
                                                        : container.status === "EXPIRED"
                                                        ? "bg-red-100 text-red-800"
                                                        : container.status === "QUARANTINE"
                                                        ? "bg-orange-100 text-orange-800"
                                                        : "bg-yellow-100 text-yellow-800"
                                                }`}>
                                                    {container.status}
                                                </span>
                                            </td>
                                        </tr>
                                    );
                                })}
                            </tbody>
                        </table>
                    </div>
                ) : (
                    <div className="text-center text-blue-900/60">
                        {containers?.length === 0 
                            ? "No containers registered yet."
                            : "No containers match your filters."}
                    </div>
                )}
            </div>
        </main>
    );
}
