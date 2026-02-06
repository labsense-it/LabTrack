"use client";

import { api } from "~/trpc/react";
import { useState } from "react";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast"; 

export function ChemicalRegistrationForm() {
    const router = useRouter();
    const registerChemical = api.chemical.create.useMutation({
        onSuccess: () => {
            toast.success("Chemical created successfully!"); 
            router.push("/chemicals");
            router.refresh();
        },
        onError: (error) => {
            toast.error("Failed to registrate chemical. Please check your input and try again.");
            console.error("Error:", error.message);
        },
    });

    const [formData, setFormData] = useState<{
        name: string;
        casNumber: string;
        category: string;
    }>({
        name: "",
        casNumber: "",
        category: "",
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        registerChemical.mutate({
            ...formData,
        });
    };

    return (
        <form onSubmit={handleSubmit} className="max-w-2xl rounded-lg bg-blue-100 text-blue-900 p-6">
            {/* Name */}
            <div className="mb-4">
                <label className="mb-2 block text-blue-900">Name <span className="text-red-400">*</span> </label>
                <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full rounded-lg bg-blue-50 p-2 text-blue-900  focus:bg-white/30 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="e.g. Ethanol"
                    required
                />
            </div>

            {/* CAS Number */}
            <div className="mb-4">
                <label className="mb-2 block ">CAS Number <span className="text-red-400">*</span> </label>
                <input
                    type="text"
                    value={formData.casNumber}
                    onChange={(e) => setFormData({ ...formData, casNumber: e.target.value })}
                    className="w-full rounded-lg bg-blue-50 p-2 text-blue-900  focus:bg-white/30 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="e.g. 64-17-5"
                    required
                />
            </div>

            {/* Category */}
            <div className="mb-4">
                <label className="mb-2 block ">Category <span className="text-red-400">*</span> </label>
                <input
                    type="text"
                    value={formData.category}
                    onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                    className="w-full rounded-lg bg-blue-50 p-2 text-blue-900  focus:bg-white/30 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="e.g., Solvent, Reagent, Standard"
                    required
                />
            </div>

            <button
                type="submit"
                className="w-full rounded-lg bg-green-600 p-3 font-semibold text-white hover:bg-green-700"
                disabled={registerChemical.isPending}
            >
                {registerChemical.isPending ? "Registering..." : "Register Container"}
            </button>
        </form>
    );
}
