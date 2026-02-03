"use client";

import { api } from "~/trpc/react";
import { useState } from "react";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";

export function UsageLogForm() {
    const router = useRouter();
    const { data: containers } = api.container.list.useQuery({ status: "IN_USE" });
    const { data: projects } = api.project.list.useQuery();
    const { data: employees } = api.employee.list.useQuery();

    const logUsage = api.container.logUsage.useMutation({
        onSuccess: () => {
            toast.success("Usage logged successfully!");
            router.push("/");
            router.refresh();
        },
        onError: (error) => {
            toast.error(`Error: ${error.message}`);
        },
    });

    const [formData, setFormData] = useState({
        containerId: "",
        projectId: "",
        employeeId: "",
        amountUsed: null as number | null,
        notes: "",
    });

    const selectedContainer = containers?.find((b) => b.id === formData.containerId);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        if (!formData.amountUsed || formData.amountUsed <= 0) {
            toast.error("Please enter amount used");
        return;
        }

        logUsage.mutate({
            containerId: formData.containerId,
            projectId: formData.projectId,
            employeeId: formData.employeeId,
            amountUsed: formData.amountUsed,
            notes: formData.notes || undefined,
        });
    };

    return (
        <form onSubmit={handleSubmit} className="max-w-2xl rounded-lg bg-white/10 p-6">
        {/* Container Selection */}
        <div className="mb-4">
            <label className="mb-2 block text-sm font-medium text-white">
                Container <span className="text-red-400">*</span>
            </label>
            <select
                value={formData.containerId}
                onChange={(e) => setFormData({ ...formData, containerId: e.target.value })}
                className="w-full rounded-lg bg-white/20 p-2 text-white focus:bg-white/30 focus:outline-none focus:ring-2 focus:ring-blue-500"
                required
            >
            <option value="">Select container...</option>
            {containers?.map((container) => (
                <option key={container.id} value={container.id} className="bg-gray-800">
                {container.chemical.name} - {container.barcode} ({container.currentAmount}{" "}
                {container.unit} remaining)
                </option>
            ))}
            </select>
            {selectedContainer && (
            <p className="mt-1 text-xs text-white/60">
                Available: {selectedContainer.currentAmount} {selectedContainer.unit}
            </p>
            )}
        </div>

        {/* Project Selection */}
        <div className="mb-4">
            <label className="mb-2 block text-sm font-medium text-white">
            Project <span className="text-red-400">*</span>
            </label>
            <select
            value={formData.projectId}
            onChange={(e) => setFormData({ ...formData, projectId: e.target.value })}
            className="w-full rounded-lg bg-white/20 p-2 text-white focus:bg-white/30 focus:outline-none focus:ring-2 focus:ring-blue-500"
            required
            >
            <option value="">Select project...</option>
            {projects?.map((project) => (
                <option key={project.id} value={project.id} className="bg-gray-800">
                {project.name} ({project.code})
                </option>
            ))}
            </select>
        </div>

        {/* Employee Selection */}
        <div className="mb-4">
            <label className="mb-2 block text-sm font-medium text-white">
            Employee <span className="text-red-400">*</span>
            </label>
            <select
            value={formData.employeeId}
            onChange={(e) => setFormData({ ...formData, employeeId: e.target.value })}
            className="w-full rounded-lg bg-white/20 p-2 text-white focus:bg-white/30 focus:outline-none focus:ring-2 focus:ring-blue-500"
            required
            >
            <option value="">Select employee...</option>
            {employees?.map((emp) => (
                <option key={emp.id} value={emp.id} className="bg-gray-800">
                {emp.firstName} {emp.lastName}
                </option>
            ))}
            </select>
        </div>

        {/* Amount Used */}
        <div className="mb-4">
            <label className="mb-2 block text-sm font-medium text-white">
            Amount Used <span className="text-red-400">*</span>
            </label>
            <input
            type="number"
            step="0.01"
            min="0.01"
            max={selectedContainer?.currentAmount}
            value={formData.amountUsed ?? ""}
            onChange={(e) =>
                setFormData({
                ...formData,
                amountUsed: e.target.value ? parseFloat(e.target.value) : null,
                })
            }
            className="w-full rounded-lg bg-white/20 p-2 text-white placeholder-white/50 focus:bg-white/30 focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder={selectedContainer ? `Max: ${selectedContainer.currentAmount}` : "0"}
            required
            />
        </div>

        {/* Notes */}
        <div className="mb-6">
            <label className="mb-2 block text-sm font-medium text-white">
            Notes / Analysis Details
            </label>
            <textarea
            value={formData.notes}
            onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
            className="w-full rounded-lg bg-white/20 p-2 text-white placeholder-white/50 focus:bg-white/30 focus:outline-none focus:ring-2 focus:ring-blue-500"
            rows={3}
            placeholder="Optional notes about this usage..."
            />
        </div>

        {/* Submit Button */}
        <button
            type="submit"
            className="w-full rounded-lg bg-purple-600 p-3 font-semibold text-white transition hover:bg-purple-700 disabled:cursor-not-allowed disabled:bg-gray-600"
            disabled={logUsage.isPending}
        >
            {logUsage.isPending ? "Logging..." : "Log Usage"}
        </button>
        </form>
    );
}
