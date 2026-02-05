"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import toast from "react-hot-toast";
import { api } from "~/trpc/react";
import { formatDateForInput } from "~/app/_lib/date-utils";

export default function ProjectDetailsForm({ project }: {
    project: any;
}) {
    const { data: employees } = api.employee.list.useQuery();

    const [formData, setFormData] = useState({
        name: project.name,
        code: project.code,
        description: project.description,
        startDate: formatDateForInput(project.startDate),  
        endDate: formatDateForInput(project.endDate),      
        employeeId: project.employeeId
    });

    const updateProject = api.project.update.useMutation({
        onSuccess: () => {
            toast.success("Update successful!"); 
        },
        onError: (error) => {
            toast.error("Failed to update project. Please check your input and try again.");
            console.error("Error:", error.message);
        },
    });

    const router = useRouter();
    const deleteProject = api.project.delete.useMutation({
        onSuccess: () => {
            toast.success("Delete successful!"); 
            router.push("/projects");
            router.refresh();
        },
        onError: (error) => {
            toast.error("Failed to delete project. Please check your input and try again.");
            console.error("Error:", error.message);
        },
    });

    const [action, setAction] = useState("");
    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        
        if (action === "update") {
            updateProject.mutate({
                id: project.id, 
                ...formData,
                startDate: formData.startDate ? new Date(formData.startDate) : null,
                endDate: formData.endDate ? new Date(formData.endDate) : null,
            });
            
        } else if (action === "delete") {
            deleteProject.mutate({
                id: project.id
            });
        }
    };

    return (
        <form onSubmit={handleSubmit} className="max-w-2xl rounded-lg bg-blue-100 text-blue-900 p-6">
            {/* Project Name */}
            <div className="mb-4">
                <label className="mb-2 block">Name <span className="text-red-400">*</span></label>
                <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full rounded-lg bg-blue-50 p-2 focus:bg-white/30 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="e.g. SPIN"
                    required
                />
            </div>

            {/* Project Code */}
            <div className="mb-4">
                <label className="mb-2 block">Code <span className="text-red-400">*</span></label>
                <input
                    type="text"
                    value={formData.code}
                    onChange={(e) => setFormData({ ...formData, code: e.target.value })}
                    className="w-full rounded-lg bg-blue-50 p-2 focus:bg-white/30 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="e.g. R&D-01-2026"
                    required
                />
                <p className="mt-1 text-xs text-blue-900/60">
                    Internal project identification code.
                </p>
            </div>

            {/* Description */}
            <div className="mb-6">
                <label className="mb-2 block text-sm font-medium">
                    Project Description / Details
                </label>
                <textarea
                    value={formData.description ?? ""}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    className="w-full rounded-lg bg-blue-50 p-2 focus:bg-white/30 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    rows={3}
                    placeholder="Optional description about this project..."
                />
            </div>

            {/* Start Date */}
            <div className="mb-4">
                <label className="mb-2 block text-sm font-medium">
                    Start Date
                </label>
                <input
                    type="date"
                    value={formData.startDate}
                    onChange={(e) => setFormData({ ...formData, startDate: e.target.value })}
                    className="w-full rounded-lg bg-blue-50 p-2 focus:bg-white/30 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
            </div>

            {/* End Date */}
            <div className="mb-4">
                <label className="mb-2 block text-sm font-medium">
                    End Date
                </label>
                <input
                    type="date"
                    value={formData.endDate}
                    onChange={(e) => setFormData({ ...formData, endDate: e.target.value })}
                    className="w-full rounded-lg bg-blue-50 p-2 focus:bg-white/30 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
            </div>

            {/* Project Lead */}
            <div className="mb-6">
                <label className="mb-2 block text-sm font-medium">
                    Project Lead 
                </label>
                <select
                    value={formData.employeeId ?? ""}
                    onChange={(e) => setFormData({ ...formData, employeeId: e.target.value })}
                    className="w-full rounded-lg bg-blue-50 p-2 focus:bg-white/30 focus:outline-none focus:ring-2 focus:ring-blue-500"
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

            <div className="row flex gap-20">
                <button
                    type="submit"
                    onClick={() => setAction("update")}
                    className="w-full rounded-lg bg-green-600 p-3 font-semibold text-white hover:bg-green-700"
                    disabled={updateProject.isPending}
                >
                    {updateProject.isPending ? "Updating..." : "Update"}
                </button>

                <button
                    type="submit"
                    onClick={() => {
                        if (window.confirm("Are you sure you want to delete this project? All connected containers will be deleted also. This action cannot be undone.")) {
                            setAction("delete");
                        }
                    }}
                    className="w-full rounded-lg bg-red-600 p-3 font-semibold text-white hover:bg-red-700"
                    disabled={deleteProject.isPending}
                >
                    {deleteProject.isPending ? "Deleting..." : "Delete"}
                </button>
            </div>
        </form>
    ); 
}
