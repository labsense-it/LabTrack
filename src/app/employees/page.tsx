"use client";

import Link from "next/link";
import { useState, useMemo } from "react";
import { api } from "~/trpc/react";

type SortField = "firstName" | "lastName" | "position" | "email";
type SortDirection = "asc" | "desc";

export default function EmployeesPage() {
    const { data: employees } = api.employee.list.useQuery();
    const [sortField, setSortField] = useState<SortField>("firstName");
    const [sortDirection, setSortDirection] = useState<SortDirection>("asc");
    const [searchQuery, setSearchQuery] = useState("");
    const [positionFilter, setPositionFilter] = useState<string>("all");

    const handleSort = (field: SortField) => {
        if (sortField === field) {
            setSortDirection(sortDirection === "asc" ? "desc" : "asc");
        } else {
            setSortField(field);
            setSortDirection("asc");
        }
    };

    // Get unique positions for filter dropdown
    const uniquePositions = useMemo(() => {
        if (!employees) return [];
        const positions = employees
            .map(e => e.position)
            .filter((p): p is string => !!p);
        return Array.from(new Set(positions)).sort();
    }, [employees]);

    const filteredAndSortedEmployees = useMemo(() => {
        if (!employees) return [];

        // Filter
        let filtered = employees.filter(employee => {
            const matchesSearch = 
                employee.firstName.toLowerCase().includes(searchQuery.toLowerCase()) ||
                employee.lastName.toLowerCase().includes(searchQuery.toLowerCase()) ||
                employee.email.toLowerCase().includes(searchQuery.toLowerCase());

            const matchesPosition = 
                positionFilter === "all" || 
                employee.position === positionFilter;

            return matchesSearch && matchesPosition;
        });

        // Sort
        return filtered.sort((a, b) => {
            let aValue: string;
            let bValue: string;

            switch (sortField) {
                case "firstName":
                    aValue = a.firstName.toLowerCase();
                    bValue = b.firstName.toLowerCase();
                    break;
                case "lastName":
                    aValue = a.lastName.toLowerCase();
                    bValue = b.lastName.toLowerCase();
                    break;
                case "position":
                    aValue = a.position?.toLowerCase() || "";
                    bValue = b.position?.toLowerCase() || "";
                    break;
                case "email":
                    aValue = a.email.toLowerCase();
                    bValue = b.email.toLowerCase();
                    break;
                default:
                    return 0;
            }

            if (aValue < bValue) return sortDirection === "asc" ? -1 : 1;
            if (aValue > bValue) return sortDirection === "asc" ? 1 : -1;
            return 0;
        });
    }, [employees, sortField, sortDirection, searchQuery, positionFilter]);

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
                    <h1 className="text-3xl font-bold">Employees</h1>
                    <Link
                        href="/employees/register"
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
                            placeholder="Search by name or email"
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="w-full rounded-lg border border-blue-200 px-4 py-2 text-sm focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                        />
                    </div>

                    {/* Position Filter */}
                    <div className="w-full md:w-48">
                        <select
                            value={positionFilter}
                            onChange={(e) => setPositionFilter(e.target.value)}
                            className="w-full rounded-lg border border-blue-200 px-4 py-2 text-sm focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                        >
                            <option value="all">All Positions</option>
                            {uniquePositions.map(position => (
                                <option key={position} value={position}>
                                    {position}
                                </option>
                            ))}
                        </select>
                    </div>

                    {/* Results Count */}
                    <div className="flex items-center text-sm text-blue-900/70">
                        {filteredAndSortedEmployees.length} employee{filteredAndSortedEmployees.length !== 1 ? 's' : ''}
                    </div>
                </div>

                {filteredAndSortedEmployees && filteredAndSortedEmployees.length > 0 ? (
                    <div className="overflow-x-auto rounded-lg bg-white shadow">
                        <table className="w-full">
                            <thead className="bg-blue-100">
                                <tr>
                                    <th
                                        className="cursor-pointer px-6 py-3 text-left text-sm font-semibold transition hover:bg-blue-200"
                                        onClick={() => handleSort("firstName")}
                                    >
                                        First Name
                                        <SortIcon field="firstName" />
                                    </th>
                                    <th
                                        className="cursor-pointer px-6 py-3 text-left text-sm font-semibold transition hover:bg-blue-200"
                                        onClick={() => handleSort("lastName")}
                                    >
                                        Last Name
                                        <SortIcon field="lastName" />
                                    </th>
                                    <th
                                        className="cursor-pointer px-6 py-3 text-left text-sm font-semibold transition hover:bg-blue-200"
                                        onClick={() => handleSort("position")}
                                    >
                                        Position
                                        <SortIcon field="position" />
                                    </th>
                                    <th
                                        className="cursor-pointer px-6 py-3 text-left text-sm font-semibold transition hover:bg-blue-200"
                                        onClick={() => handleSort("email")}
                                    >
                                        Email
                                        <SortIcon field="email" />
                                    </th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-blue-100">
                                {filteredAndSortedEmployees.map((employee) => {
                                    return (
                                        <tr
                                            key={employee.id}
                                            className="transition hover:bg-blue-50"
                                        >
                                            <td className="px-6 py-4">
                                                <Link
                                                    href={`/employees/${employee.id}`}
                                                    className="font-medium text-blue-600 hover:text-blue-800 hover:underline"
                                                >
                                                    {employee.firstName}
                                                </Link>
                                            </td>
                                            <td className="px-6 py-4 text-sm text-blue-900/70">
                                                {employee.lastName}
                                            </td>
                                            <td className="px-6 py-4 text-sm text-blue-900/70">
                                                {employee.position || "—"}
                                            </td>
                                            <td className="px-6 py-4 text-sm text-blue-900/70">
                                                {employee.email}
                                            </td>
                                        </tr>
                                    );
                                })}
                            </tbody>
                        </table>
                    </div>
                ) : (
                    <div className="text-center text-blue-900/60">
                        {employees?.length === 0 
                            ? "No employees registered yet."
                            : "No employees match your filters."}
                    </div>
                )}
            </div>
        </main>
    );
}
