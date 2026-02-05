"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import toast from "react-hot-toast";
import { api } from "~/trpc/react";

export default function ChemicalDetailsForm({ chemical }: {
    chemical: any;
}) {
    const [formData, setFormData] = useState({
        name: chemical.name,
        casNumber: chemical.casNumber,
        category: chemical.category,
    });

    const updateChemical = api.chemical.update.useMutation({
        onSuccess: () => {
            toast.success("Update successfull!"); 
        },
        onError: (error) => {
            toast.error("Failed to update chemical. Please check your input and try again.");
            console.error("Error:", error.message);
        },
    });

    const router = useRouter();
    const deleteChemical = api.chemical.delete.useMutation({
        onSuccess: () => {
            toast.success("Delete successfull!"); 
            router.push("/chemicals");
            router.refresh();
        },
        onError: (error) => {
            toast.error("Failed to delete chemical. Please check your input and try again.");
            console.error("Error:", error.message);
        },
    })

    const [action, setAction] = useState("");
    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        
        if (action === "update") {
            updateChemical.mutate({
                id: chemical.id,
                ...formData
            });
        } else if (action === "delete") {
            deleteChemical.mutate({
                id: chemical.id
            });
        }
    };

    return (
        <form onSubmit={handleSubmit} className="max-w-2xl rounded-lg bg-blue-100 text-blue-900 p-6">
            {/* Name */}
            <div className="mb-4">
            <label className="mb-2 block">Name <span className="text-red-400">*</span> </label>
            <input
                type="text"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full rounded-lg bg-blue-50 p-2   focus:bg-white/30 focus:outline-none focus:ring-2 focus:ring-blue-500"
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
                    className="w-full rounded-lg bg-blue-50 p-2   focus:bg-white/30 focus:outline-none focus:ring-2 focus:ring-blue-500"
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
                    className="w-full rounded-lg bg-blue-50 p-2   focus:bg-white/30 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="e.g., Solvent, Reagent, Standard"
                    required
                />
            </div>  

            <div className="row flex gap-20">
                <button
                    type="submit"
                    onClick={() => setAction("update")}
                    className="w-full rounded-lg bg-green-600 p-3 font-semibold text-white hover:bg-green-700"
                    disabled={updateChemical.isPending}
                >
                    {updateChemical.isPending ? "Updating..." : "Update"}
                </button>

                <button
                    type="submit"
                    onClick={() => {
                        if (window.confirm("Are you sure you want to delete this chemical? All connected containers will be deleted also. This action cannot be undone.")) {
                            setAction("delete")}
                        }
                    }
                    className="w-full rounded-lg bg-red-600 p-3 font-semibold text-white hover:bg-red-700"
                    disabled={deleteChemical.isPending}
                >
                    {deleteChemical.isPending ? "Deleting..." : "Delete"}
                </button>
            </div>
        </form>
    ); 
}
