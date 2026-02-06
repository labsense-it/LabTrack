"use client";

import { api } from "~/trpc/react";
import { useState } from "react";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { formatDateForInput } from "~/app/_lib/date-utils";

export function UsageLogForm() {
    const router = useRouter();
    const { data: containers } = api.container.list.useQuery({ excludeEmpty: true, excludeExpired: true });
    const { data: projects } = api.project.list.useQuery();
    const { data: employees } = api.employee.list.useQuery();

    const updateContainer = api.container.update.useMutation();

    const logUsage = api.usageLog.register.useMutation({
        onSuccess: () => {
            toast.success("Usage logged successfully!");
            router.push("/usage/history");
            router.refresh();
        },
        onError: (error) => {
            toast.error("Failed to log usage. Please check your input and try again.");
            console.error("Error:", error.message);
        },
    });

    const [formData, setFormData] = useState({
        containerId: "",
        projectId: "",
        employeeId: "",
        usageDate: "",
        amountUsed: null as number | null,
        notes: "",
        openingDate: "",
    });

    const selectedContainer = containers?.find((b) => b.id === formData.containerId);
    const isContainerOpened = selectedContainer?.openingDate !== null;

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        if (!formData.amountUsed || formData.amountUsed <= 0) {
            toast.error("Please enter amount used");
            return;
        }

        // If container is not opened yet, set opening date first
        if (!isContainerOpened && !formData.openingDate) {
            toast.error("Please set the opening date first");
            return;
        }

        try {
            // If container needs to be opened, update it first
            if (!isContainerOpened && formData.openingDate) {
                await updateContainer.mutateAsync({
                    id: formData.containerId,
                    lotNumber: selectedContainer!.lotNumber,
                    chemicalId: selectedContainer!.chemicalId,
                    supplier: selectedContainer!.supplier,
                    initialAmount: selectedContainer!.initialAmount,
                    currentAmount: selectedContainer!.currentAmount,
                    openingDate: new Date(formData.openingDate),
                });
            }

            // Then log the usage
            logUsage.mutate({
                containerId: formData.containerId,
                projectId: formData.projectId,
                employeeId: formData.employeeId,
                usageDate: new Date(formData.usageDate),
                amountUsed: formData.amountUsed,
                notes: formData.notes || undefined,
            });
        } catch (error) {
            toast.error("Failed to update container opening date");
            console.error(error);
        }
    };

    return (
        <form onSubmit={handleSubmit} className="max-w-2xl rounded-lg bg-blue-100 text-blue-900 p-6">
            {/* Container Selection */}
            <div className="mb-4">
                <label className="mb-2 block text-sm font-medium">
                    Container <span className="text-red-400">*</span>
                </label>
                <select
                    value={formData.containerId}
                    onChange={(e) => {
                        setFormData({ 
                            ...formData, 
                            containerId: e.target.value,
                            openingDate: "" // Reset opening date when changing container
                        });
                    }}
                    className="w-full rounded-lg bg-blue-50 p-2 focus:bg-white/30 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    required
                >
                    <option className="bg-blue-200" value="">Select container...</option>
                    {containers?.map((container) => (
                        <option key={container.id} value={container.id} className="bg-blue-200">
                            {container.chemical.name} - {container.barcode} ({container.currentAmount}{" "}
                            {container.uom.symbol} remaining)
                        </option>
                    ))}
                </select>
                {selectedContainer && (
                    <p className="mt-1 text-xs text-blue-900/60">
                        Available: {selectedContainer.currentAmount} {selectedContainer.uom.symbol}
                    </p>
                )}
            </div>

            {/* Opening Date - Show or Edit */}
            {selectedContainer && (
                <div className="mb-4">
                    <label className="mb-2 block text-sm font-medium">
                        Opening Date <span className="text-red-400">*</span>
                    </label>
                    {isContainerOpened ? (
                        // Show existing opening date (read-only)
                        <div className="w-full rounded-lg bg-blue-200 p-2 text-blue-900">
                            {new Date(selectedContainer.openingDate!).toLocaleDateString()}
                        </div>
                    ) : (
                        // Allow setting opening date for new container
                        <>
                            <input
                                type="date"
                                value={formData.openingDate}
                                onChange={(e) => setFormData({ ...formData, openingDate: e.target.value })}
                                className="w-full rounded-lg bg-blue-50 p-2 focus:bg-white/30 focus:outline-none focus:ring-2 focus:ring-blue-500"
                                required
                            />
                            <p className="mt-1 text-xs text-blue-900/60">
                                This container hasn't been opened yet. Set the opening date to log usage.
                            </p>
                        </>
                    )}
                </div>
            )}

            {/* Project Selection */}
            <div className="mb-4">
                <label className="mb-2 block text-sm font-medium">
                    Project <span className="text-red-400">*</span>
                </label>
                <select
                    value={formData.projectId}
                    onChange={(e) => setFormData({ ...formData, projectId: e.target.value })}
                    className="w-full rounded-lg bg-blue-50 p-2 focus:bg-white/30 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    required
                >
                    <option className="bg-blue-200" value="">Select project...</option>
                    {projects?.map((project) => (
                        <option key={project.id} value={project.id} className="bg-blue-200">
                            {project.name} ({project.code})
                        </option>
                    ))}
                </select>
            </div>

            {/* Employee Selection */}
            <div className="mb-4">
                <label className="mb-2 block text-sm font-medium">
                    Employee <span className="text-red-400">*</span>
                </label>
                <select
                    value={formData.employeeId}
                    onChange={(e) => setFormData({ ...formData, employeeId: e.target.value })}
                    className="w-full rounded-lg bg-blue-50 p-2 focus:bg-white/30 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    required
                >
                    <option className="bg-blue-200" value="">Select employee...</option>
                    {employees?.map((emp) => (
                        <option key={emp.id} value={emp.id} className="bg-blue-200">
                            {emp.firstName} {emp.lastName}
                        </option>
                    ))}
                </select>
            </div>

            {/* Date of usage */}
            <div className="mb-4">
                <label className="mb-2 block text-sm font-medium">
                    Date of Usage <span className="text-red-400">*</span>
                </label>
                <input
                    type="date"
                    value={formData.usageDate}
                    onChange={(e) => setFormData({ ...formData, usageDate: e.target.value })}
                    min={isContainerOpened ? formatDateForInput(selectedContainer?.openingDate) : formData.openingDate}
                    className="w-full rounded-lg bg-blue-50 p-2 focus:bg-white/30 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    required
                />
                <p className="mt-1 text-xs text-blue-900/60">
                    Usage date cannot be before opening date
                </p>
            </div>

            {/* Amount Used */}
            <div className="mb-4">
                <label className="mb-2 block text-sm font-medium">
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
                    className="w-full rounded-lg bg-blue-50 p-2 focus:bg-white/30 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder={selectedContainer ? `Max: ${selectedContainer.currentAmount}` : "e.g. 100"}
                    required
                />
                <p className="mt-1 text-xs text-blue-900/60">
                    Unit: {selectedContainer?.uom.symbol ?? "container not selected"}
                </p>
            </div>

            {/* Notes */}
            <div className="mb-6">
                <label className="mb-2 block text-sm font-medium">
                    Notes / Analysis Details
                </label>
                <textarea
                    value={formData.notes}
                    onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                    className="w-full rounded-lg bg-blue-50 p-2 focus:bg-white/30 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    rows={3}
                    placeholder="Optional notes about this usage (e.g. logbook reference)..."
                />
            </div>

            {/* Submit Button */}
            <button
                type="submit"
                className="w-full rounded-lg bg-green-600 p-3 font-semibold text-white hover:bg-green-700"
                disabled={logUsage.isPending || updateContainer.isPending}
            >
                {logUsage.isPending || updateContainer.isPending ? "Logging..." : "Log Usage"}
            </button>
        </form>
    );
}
