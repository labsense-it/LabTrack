"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import toast from "react-hot-toast";
import { api } from "~/trpc/react";


export function ProjectRegistrationForm() {
    const router = useRouter();

    const { data: employees } = api.employee.list.useQuery();

    const registerProject = api.project.create.useMutation({
        onSuccess: () => {
            toast.success("Project registered successfully!"); 
            router.push("/projects");
            router.refresh();
        },
        onError: (error) => {
            toast.error("Failed to register project. Please check your input and try again.");
            console.error("Error:", error.message);
        },
    });

    const [formData, setFormData] = useState<{
        name: string;
        code: string;
        description: string;
        startDate: string;
        endDate: string;
        employeeId: string;
    }>({
        name: "",
        code: "", 
        description: "",
        startDate: "",
        endDate: "",
        employeeId: "",
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        registerProject.mutate({
            ...formData,
            startDate: formData.startDate ? new Date(formData.startDate) : undefined,
            endDate: formData.endDate ? new Date(formData.endDate) : undefined,
        })
    }

    return (
        <form onSubmit={handleSubmit} className="max-w-2xl rounded-lg bg-blue-100 text-blue-900 p-6">        
        {/* Project Name */}
        <div className="mb-4">
            <label className="mb-2 block ">Name <span className="text-red-400">*</span> </label>
            <input
                type="text"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full rounded-lg bg-blue-50 p-2   focus:bg-white/30 focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="e.g. SPIN"
                required
            />
        </div>

        {/* Project Code */}
        <div className="mb-4">
            <label className="mb-2 block ">Code <span className="text-red-400">*</span> </label>
            <input
                type="text"
                value={formData.code}
                onChange={(e) => setFormData({ ...formData, code: e.target.value })}
                className="w-full rounded-lg bg-blue-50 p-2   focus:bg-white/30 focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="e.g. R&D-01-2026"
                required
            />
            <p className="mt-1 text-xs /60">
                Internal project identification code.
            </p>
        </div>

        {/* Description */}
        <div className="mb-6">
            <label className="mb-2 block text-sm font-medium ">
            Project Description / Details
            </label>
            <textarea
            value={formData.description}
            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
            className="w-full rounded-lg bg-blue-50 p-2   focus:bg-white/30 focus:outline-none focus:ring-2 focus:ring-blue-500"
            rows={3}
            placeholder="Optional description about this project..."
            />
        </div>


        {/* Start Date */}
        <div className="mb-4">
            <label className="mb-2 block text-sm font-medium ">
                Start Date
            </label>
            <input
                type="date"
                value={formData.startDate}
                onChange={(e) => setFormData({ ...formData, startDate: e.target.value })}
                className="w-full rounded-lg bg-blue-50 p-2  focus:bg-white/30 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
        </div>

        {/* End Date */}
        <div className="mb-4">
            <label className="mb-2 block text-sm font-medium ">
                End Date
            </label>
            <input
                type="date"
                value={formData.endDate}
                onChange={(e) => setFormData({ ...formData, endDate: e.target.value })}
                className="w-full rounded-lg bg-blue-50 p-2  focus:bg-white/30 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
        </div>

        {/* Project Lead */}
        <div className="mb-6">
            <label className="mb-2 block text-sm font-medium ">
                Project Lead <span className="text-red-400">*</span>
            </label>
            <select
                value={formData.employeeId}
                onChange={(e) => setFormData({ ...formData, employeeId: e.target.value })}
                className="w-full rounded-lg bg-blue-50 p-2  focus:bg-white/30 focus:outline-none focus:ring-2 focus:ring-blue-500"
                required
            >
                <option className="bg-blue-200" value="">Select project lead...</option>
                {employees?.map((employee) => (
                    <option className="bg-blue-200" key={employee.id} value={employee.id}>
                        {employee.firstName} {employee.lastName}
                    </option>
                ))}
            </select>
        </div>

        <button
            type="submit"
            className="w-full rounded-lg bg-green-600 p-3 font-semibold text-white hover:bg-green-700"
            disabled={registerProject.isPending}
        >
            {registerProject.isPending ? "Registering..." : "Register Project"}
        </button>
        </form>
    );
}