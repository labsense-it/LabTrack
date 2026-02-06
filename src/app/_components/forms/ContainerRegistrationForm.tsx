"use client";

import { api } from "~/trpc/react";
import { useState } from "react";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast"; 

export function ContainerRegistrationForm() {
    const router = useRouter();
    const { data: chemicals } = api.chemical.list.useQuery();
    const { data: uoms } = api.uoM.list.useQuery();

    const registerContainer = api.container.register.useMutation({
        onSuccess: () => {
            toast.success("Container registered successfully!"); 
            router.push("/containers");
            router.refresh();
        },
        onError: (error) => {
            toast.error("Failed to register container. Please check your input and try again.");
            console.error("Error:", error.message);
        },
    });

    const [formData, setFormData] = useState<{
        chemicalId: string;
        lotNumber: string;
        supplier: string;
        initialAmount: number | null;
        uomId: string;
        unitPrice: number | null;
        expiryDate: string;
        receiveDate: string;
        openingDate: string;
        location: string;
    }>({
        chemicalId: "",
        lotNumber: "",
        supplier: "",
        initialAmount: null,
        uomId: "",
        unitPrice: null,
        expiryDate: "",
        receiveDate: "",
        openingDate: "",
        location: "",
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        if (!formData.initialAmount || formData.initialAmount <= 0) {
            alert("Please enter a valid initial amount");
            return;
        }

        if (!formData.unitPrice || formData.unitPrice <= 0) {
            alert("Please enter a valid unit price");
            return;
        }

        console.log(formData);

        registerContainer.mutate({
            ...formData,
            initialAmount: formData.initialAmount,
            unitPrice: formData.unitPrice,
            expiryDate: formData.expiryDate ? new Date(formData.expiryDate) : null,
            receiveDate: new Date(formData.receiveDate),
            openingDate: formData.openingDate ? new Date(formData.openingDate) : null,
        });
    };

    return (
        <form onSubmit={handleSubmit} className="max-w-2xl rounded-lg bg-blue-100 text-blue-900 p-6">
        {/* Chemical */}
        <div className="mb-4">
            <label className="mb-2 block ">Chemical <span className="text-red-400">*</span> </label>
            <select
                value={formData.chemicalId}
                onChange={(e) => setFormData({ ...formData, chemicalId: e.target.value })}
                className="w-full rounded-lg bg-blue-50 p-2  focus:bg-white/30 focus:outline-none focus:ring-2 focus:ring-blue-500"
                required
            >
                <option className="bg-blue-200" value="">Select chemical...</option>
                {chemicals?.map((chem) => (
                    <option className="bg-blue-200" key={chem.id} value={chem.id}>
                        {chem.name}
                    </option>
                ))}
            </select>
        </div>
        
        {/* Lot Number */}
        <div className="mb-4">
            <label className="mb-2 block ">Lot Number <span className="text-red-400">*</span> </label>
            <input
                type="text"
                value={formData.lotNumber}
                onChange={(e) => setFormData({ ...formData, lotNumber: e.target.value })}
                className="w-full rounded-lg bg-blue-50 p-2  focus:bg-white/30 focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="e.g. LOT12345, B2024-001"
                required
            />
            <p className="mt-1 text-xs">
                Manufacturers lot or batch number from the label
            </p>
        </div>

        {/* Supplier */}
        <div className="mb-4">
        <label className="mb-2 block  ">
            Supplier <span className="text-red-400">*</span>
        </label>
        <input
            type="text"
            value={formData.supplier}
            onChange={(e) => setFormData({ ...formData, supplier: e.target.value })}
            className="w-full rounded-lg bg-blue-50 p-2   focus:bg-white/30 focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="e.g., Sigma-Aldrich, Merck, VWR"
            required
        />
        </div>

        {/* Initial Amount and Unit (side by side) */}
        <div className="mb-4 grid grid-cols-2 gap-4">
            <div>
                <label className="mb-2 block  ">
                    Initial Amount <span className="text-red-400">*</span>
                </label>
                <input
                    type="number"
                    step="1"
                    min="0"
                    value={formData.initialAmount ?? ""}
                    onChange={(e) => setFormData({ ...formData, initialAmount: e.target.value ? parseFloat(e.target.value) : null })}
                    className="w-full rounded-lg bg-blue-50 p-2   focus:bg-white/30 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="1000"
                    required
                />
            </div>
            <div>
                <label className="mb-2 block  ">
                    Unit <span className="text-red-400">*</span>
                </label>
                <select
                    value={formData.uomId}
                    onChange={(e) => setFormData({ ...formData, uomId: e.target.value })}
                    className="w-full rounded-lg bg-blue-50 p-2  focus:bg-white/30 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    required
                >
                    <option className="bg-blue-200" value="">Select unit...</option>
                    {uoms?.map((uom) => (
                        <option className="bg-blue-200" key={uom.id} value={uom.id}>
                            {uom.symbol}
                        </option>
                    ))}
                </select>
            </div>
        </div>

        {/* Unit Price and Currency */}
        <div className="mb-4 grid grid-cols-2 gap-4">
            <div>
                <label className="mb-2 block  ">
                    Unit Price <span className="text-red-400">*</span>
                </label>
                <input
                    type="number"
                    step="1"
                    min="0"
                    value={formData.unitPrice ?? ""}
                    onChange={(e) => setFormData({ ...formData, unitPrice: e.target.value ? parseFloat(e.target.value) : null })}
                    className="w-full rounded-lg bg-blue-50 p-2   focus:bg-white/30 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="10"
                    required
                />
            </div>
            <div>
                <label className="mb-2 block  ">
                    Currency
                </label>
                <select
                    value="EUR"
                    disabled
                    className="w-full rounded-lg bg-blue-200 p-2  focus:bg-white/30 focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                    <option value="EUR">EUR (€)</option>
                </select>
                <input type="hidden" name="currency" value="EUR" />
            </div>
        </div>

        {/* Date Received */}
        <div className="mb-4">
            <label className="mb-2 block  ">
                Date Received <span className="text-red-400">*</span>
            </label>
            <input
                type="date"
                value={formData.receiveDate}
                onChange={(e) => setFormData({ ...formData, receiveDate: e.target.value })}
                className="w-full rounded-lg bg-blue-50 p-2  focus:bg-white/30 focus:outline-none focus:ring-2 focus:ring-blue-500"
                required
            />
        </div>

        {/* Expiration Date */}
        <div className="mb-4">
            <label className="mb-2 block  ">
                Expiration Date
            </label>
            <input
                type="date"
                value={formData.expiryDate}
                onChange={(e) => setFormData({ ...formData, expiryDate: e.target.value })}
                className="w-full rounded-lg bg-blue-50 p-2  focus:bg-white/30 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
        </div>

        {/* Date Opened */}
        <div className="mb-4">
            <label className="mb-2 block  ">
                Date Opened
            </label>
            <input
                type="date"
                value={formData.openingDate}
                onChange={(e) => setFormData({ ...formData, openingDate: e.target.value })}
                className="w-full rounded-lg bg-blue-50 p-2  focus:bg-white/30 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
        </div>

        {/* Storage Location */}
        <div className="mb-6">
            <label className="mb-2 block  ">
                Storage Location
            </label>
            <input
                type="text"
                value={formData.location}
                onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                className="w-full rounded-lg bg-blue-50 p-2   focus:bg-white/30 focus:outline-none focus:ring-2 focus:ring-blue-500"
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
