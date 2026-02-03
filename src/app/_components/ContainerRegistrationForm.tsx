"use client";

import { api } from "~/trpc/react";
import { useState } from "react";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast"; 

export function ContainerRegistrationForm() {
    const router = useRouter();
    const { data: chemicals } = api.chemical.list.useQuery();
    const registerContainer = api.container.register.useMutation({
        onSuccess: () => {
            toast.success("Container registered successfully!"); 
            router.push("/");
            router.refresh();
        },
        onError: (error) => {
            toast.error(`Error: ${error.message}`);
        },
    });

    const [formData, setFormData] = useState<{
        chemicalId: string;
        lotNumber: string;
        supplier: string;
        initialAmount: number | null;
        unit: string;
        expiryDate: string;
        receiveDate: string;
        location: string;
    }>({
        chemicalId: "",
        lotNumber: "",
        supplier: "",
        initialAmount: null,
        unit: "mL",
        expiryDate: "",
        receiveDate: "",
        location: "",
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        if (!formData.initialAmount || formData.initialAmount <= 0) {
            alert("Please enter a valid initial amount");
            return;
        }

        registerContainer.mutate({
            ...formData,
            initialAmount: formData.initialAmount,
            expiryDate: formData.expiryDate ? new Date(formData.expiryDate) : undefined,
            receiveDate: formData.receiveDate ? new Date(formData.receiveDate) : undefined,
        });
    };

    return (
        <form onSubmit={handleSubmit} className="max-w-2xl rounded-lg bg-white/10 p-6">
        {/* Chemical */}
        <div className="mb-4">
            <label className="mb-2 block text-white">Chemical <span className="text-red-400">*</span> </label>
            <select
                value={formData.chemicalId}
                onChange={(e) => setFormData({ ...formData, chemicalId: e.target.value })}
                className="w-full rounded bg-white/20 p-2 text-white"
                required
            >
                <option className="text-black" value="">Select chemical...</option>
                {chemicals?.map((chem) => (
                    <option className="text-black" key={chem.id} value={chem.id}>
                        {chem.name}
                    </option>
                ))}
            </select>
        </div>
        
        {/* Lot Number */}
        <div className="mb-4">
            <label className="mb-2 block text-white">Lot Number <span className="text-red-400">*</span> </label>
            <input
                type="text"
                value={formData.lotNumber}
                onChange={(e) => setFormData({ ...formData, lotNumber: e.target.value })}
                className="w-full rounded-lg bg-white/20 p-2 text-white placeholder-white/50 focus:bg-white/30 focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="e.g. LOT12345, B2024-001"
                required
            />
            <p className="mt-1 text-xs text-white/60">
                Manufacturers lot or batch number from the label
            </p>
        </div>

        {/* Supplier */}
        <div className="mb-4">
        <label className="mb-2 block text-sm font-medium text-white">
            Supplier <span className="text-red-400">*</span>
        </label>
        <input
            type="text"
            value={formData.supplier}
            onChange={(e) => setFormData({ ...formData, supplier: e.target.value })}
            className="w-full rounded-lg bg-white/20 p-2 text-white placeholder-white/50 focus:bg-white/30 focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="e.g., Sigma-Aldrich, Merck, VWR"
            required
        />
        </div>

        {/* Initial Amount and Unit (side by side) */}
        <div className="mb-4 grid grid-cols-2 gap-4">
            <div>
                <label className="mb-2 block text-sm font-medium text-white">
                    Initial Amount <span className="text-red-400">*</span>
                </label>
                <input
                    type="number"
                    step="1"
                    min="0"
                    value={formData.initialAmount ?? ""}
                    onChange={(e) => setFormData({ ...formData, initialAmount: e.target.value ? parseFloat(e.target.value) : null })}
                    className="w-full rounded-lg bg-white/20 p-2 text-white placeholder-white/50 focus:bg-white/30 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="1000"
                    required
                />
            </div>
            <div>
                <label className="mb-2 block text-sm font-medium text-white">
                    Unit <span className="text-red-400">*</span>
                </label>
                <select
                    value={formData.unit}
                    onChange={(e) => setFormData({ ...formData, unit: e.target.value })}
                    className="w-full rounded-lg bg-white/20 p-2 text-white focus:bg-white/30 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    required
                    >
                    <option value="mL" className="bg-gray-800">mL</option>
                    <option value="L" className="bg-gray-800">L</option>
                    <option value="g" className="bg-gray-800">g</option>
                    <option value="kg" className="bg-gray-800">kg</option>
                    <option value="mg" className="bg-gray-800">mg</option>
                    <option value="units" className="bg-gray-800">units</option>
                </select>
            </div>
        </div>

        {/* Expiry Date */}
        <div className="mb-4">
            <label className="mb-2 block text-sm font-medium text-white">
                Expiry Date
            </label>
            <input
                type="date"
                value={formData.expiryDate}
                onChange={(e) => setFormData({ ...formData, expiryDate: e.target.value })}
                className="w-full rounded-lg bg-white/20 p-2 text-white focus:bg-white/30 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
        </div>

        {/* Receive Date */}
        <div className="mb-4">
            <label className="mb-2 block text-sm font-medium text-white">
                Receive Date
            </label>
            <input
                type="date"
                value={formData.receiveDate}
                onChange={(e) => setFormData({ ...formData, receiveDate: e.target.value })}
                className="w-full rounded-lg bg-white/20 p-2 text-white focus:bg-white/30 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
        </div>

        {/* Storage Location */}
        <div className="mb-6">
            <label className="mb-2 block text-sm font-medium text-white">
                Storage Location
            </label>
            <input
                type="text"
                value={formData.location}
                onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                className="w-full rounded-lg bg-white/20 p-2 text-white placeholder-white/50 focus:bg-white/30 focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="e.g., Cabinet A-1, Shelf 3, Fridge 2"
            />
        </div>

        <button
            type="submit"
            className="w-full rounded-lg bg-green-600 p-3 font-semibold text-white hover:bg-green-700"
            disabled={registerContainer.isPending}
        >
            {registerContainer.isPending ? "Registering..." : "Register Container"}
        </button>
        </form>
    );
}
