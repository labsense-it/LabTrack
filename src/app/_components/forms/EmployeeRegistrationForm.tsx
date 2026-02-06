"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import toast from "react-hot-toast";
import { api } from "~/trpc/react";


export function EmployeeRegistrationForm() {
    const router = useRouter();

    const registerEmployee = api.employee.create.useMutation({
        onSuccess: () => {
            toast.success("Employee registered successfully!"); 
            router.push("/employees");
            router.refresh();
        },
        onError: (error) => {
            toast.error("Failed to register employee. Please check your input and try again.");
            console.error("Error:", error.message);
        },
    });

    const [formData, setFormData] = useState<{
        firstName: string;
        lastName: string;
        email: string;
        position: string;
    }>({
        firstName: "",
        lastName: "", 
        email: "",
        position: "",
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        registerEmployee.mutate({
            ...formData,
        })
    }

    return (
        <form onSubmit={handleSubmit} className="max-w-2xl rounded-lg bg-blue-100 text-blue-900 p-6">        
        {/* First Name */}
        <div className="mb-4">
            <label className="mb-2 block ">First Name <span className="text-red-400">*</span> </label>
            <input
                type="text"
                value={formData.firstName}
                onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
                className="w-full rounded-lg bg-blue-50 p-2   focus:bg-white/30 focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="e.g. Ana"
                required
            />
        </div>

        {/* Last Name */}
        <div className="mb-4">
            <label className="mb-2 block ">Last Name <span className="text-red-400">*</span> </label>
            <input
                type="text"
                value={formData.lastName}
                onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
                className="w-full rounded-lg bg-blue-50 p-2   focus:bg-white/30 focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="e.g. Anić"
                required
            />
        </div>

        {/* Email */}
        <div className="mb-4">
            <label className="mb-2 block ">Email <span className="text-red-400">*</span> </label>
            <input
                type="text"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="w-full rounded-lg bg-blue-50 p-2   focus:bg-white/30 focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="e.g. mail@example.com"
                required
            />
        </div>

        {/* Position */}
        <div className="mb-4">
            <label className="mb-2 block ">Position <span className="text-red-400">*</span> </label>
            <input
                type="text"
                value={formData.position}
                onChange={(e) => setFormData({ ...formData, position: e.target.value })}
                className="w-full rounded-lg bg-blue-50 p-2   focus:bg-white/30 focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="e.g. QC Analyst, R&D Manager"
                required
            />
        </div>

        <button
            type="submit"
            className="w-full rounded-lg bg-green-600 p-3 font-semibold text-white hover:bg-green-700"
            disabled={registerEmployee.isPending}
        >
            {registerEmployee.isPending ? "Registering..." : "Register Employee"}
        </button>
        </form>
    );
}