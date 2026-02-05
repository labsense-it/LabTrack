"use client";

import Link from "next/link";
import { useState, useMemo } from "react";
import { api } from "~/trpc/react";

type SortField = "name" | "casNumber" | "category";
type SortDirection = "asc" | "desc";

export default function ChemicalsPage() {
    const { data: chemicals } = api.chemical.list.useQuery();
    const [sortField, setSortField] = useState<SortField>("name");
    const [sortDirection, setSortDirection] = useState<SortDirection>("asc");
    const [searchQuery, setSearchQuery] = useState("");
    const [categoryFilter, setCategoryFilter] = useState<string>("all");

    const handleSort = (field: SortField) => {
        if (sortField === field) {
            setSortDirection(sortDirection === "asc" ? "desc" : "asc");
        } else {
            setSortField(field);
            setSortDirection("asc");
        }
    };

    // Get unique categories for filter dropdown
    const uniqueCategories = useMemo(() => {
        if (!chemicals) return [];
        const categories = chemicals
            .map(c => c.category)
            .filter((cat): cat is string => !!cat);
        return Array.from(new Set(categories)).sort();
    }, [chemicals]);

    const filteredAndSortedChemicals = useMemo(() => {
        if (!chemicals) return [];

        // Filter
        let filtered = chemicals.filter(chemical => {
            const matchesSearch = 
                chemical.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                chemical.casNumber?.toLowerCase().includes(searchQuery.toLowerCase());

            const matchesCategory = 
                categoryFilter === "all" || 
                chemical.category === categoryFilter;

            return matchesSearch && matchesCategory;
        });

        // Sort
        return filtered.sort((a, b) => {
            let aValue: string | number;
            let bValue: string | number;

            switch (sortField) {
                case "name":
                    aValue = a.name.toLowerCase();
                    bValue = b.name.toLowerCase();
                    break;
                case "casNumber":
                    aValue = a.casNumber?.toLowerCase() || "";
                    bValue = b.casNumber?.toLowerCase() || "";
                    break;
                case "category":
                    aValue = a.category.toLowerCase();
                    bValue = b.category.toLowerCase();
                    break;
                default:
                    return 0;
            }

            if (aValue < bValue) return sortDirection === "asc" ? -1 : 1;
            if (aValue > bValue) return sortDirection === "asc" ? 1 : -1;
            return 0;
        });
    }, [chemicals, sortField, sortDirection, searchQuery, categoryFilter]);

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
                    <h1 className="text-3xl font-bold">Chemicals</h1>
                    <Link
                        href="/chemicals/register"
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
                            placeholder="Search by name or CAS number"
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="w-full rounded-lg border border-blue-200 px-4 py-2 text-sm focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                        />
                    </div>

                    {/* Category Filter */}
                    <div className="w-full md:w-48">
                        <select
                            value={categoryFilter}
                            onChange={(e) => setCategoryFilter(e.target.value)}
                            className="w-full rounded-lg border border-blue-200 px-4 py-2 text-sm focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                        >
                            <option value="all">All Categories</option>
                            {uniqueCategories.map(category => (
                                <option key={category} value={category}>
                                    {category}
                                </option>
                            ))}
                        </select>
                    </div>

                    {/* Results Count */}
                    <div className="flex items-center text-sm text-blue-900/70">
                        {filteredAndSortedChemicals.length} chemical{filteredAndSortedChemicals.length !== 1 ? 's' : ''}
                    </div>
                </div>

                {filteredAndSortedChemicals && filteredAndSortedChemicals.length > 0 ? (
                    <div className="overflow-x-auto rounded-lg bg-white shadow">
                        <table className="w-full">
                            <thead className="bg-blue-100">
                                <tr>
                                    <th
                                        className="cursor-pointer px-6 py-3 text-left text-sm font-semibold transition hover:bg-blue-200"
                                        onClick={() => handleSort("name")}
                                    >
                                        Name
                                        <SortIcon field="name" />
                                    </th>
                                    <th
                                        className="cursor-pointer px-6 py-3 text-left text-sm font-semibold transition hover:bg-blue-200"
                                        onClick={() => handleSort("casNumber")}
                                    >
                                        CAS number
                                        <SortIcon field="casNumber" />
                                    </th>
                                    <th
                                        className="cursor-pointer px-6 py-3 text-left text-sm font-semibold transition hover:bg-blue-200"
                                        onClick={() => handleSort("category")}
                                    >
                                        Category
                                        <SortIcon field="category" />
                                    </th>
                                    <th className="px-6 py-3 text-left text-sm font-semibold">
                                        Containers <br/>(opened / available)
                                    </th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-blue-100">
                                {filteredAndSortedChemicals.map((chemical) => {
                                    const unopenedContainers = chemical.containers.filter(
                                        (b) => b.status === "NOT_OPENED"
                                    ).length;
                                    const openedContainers = chemical.containers.filter(
                                        (b) => b.status === "IN_USE"
                                    ).length;

                                    return (
                                        <tr
                                            key={chemical.id}
                                            className="transition hover:bg-blue-50"
                                        >
                                            <td className="px-6 py-4">
                                                <Link
                                                    href={`/chemicals/${chemical.id}`}
                                                    className="font-medium text-blue-600 hover:text-blue-800 hover:underline"
                                                >
                                                    {chemical.name}
                                                </Link>
                                            </td>
                                            <td className="px-6 py-4 text-sm text-blue-900/70">
                                                {chemical.casNumber || "—"}
                                            </td>
                                            <td className="px-6 py-4 text-sm text-blue-900/70">
                                                {chemical.category}
                                            </td>
                                            <td className="px-6 py-4 text-sm text-blue-900/70">
                                                {openedContainers} / {unopenedContainers + openedContainers}
                                            </td>
                                        </tr>
                                    );
                                })}
                            </tbody>
                        </table>
                    </div>
                ) : (
                    <div className="text-center text-blue-900/60">
                        {chemicals?.length === 0 
                            ? "No chemicals registered yet."
                            : "No chemicals match your filters."}
                    </div>
                )}
            </div>
        </main>
    );
}
