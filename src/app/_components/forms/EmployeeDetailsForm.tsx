"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import toast from "react-hot-toast";
import { api } from "~/trpc/react";

export default function EmployeeDetailsForm({ employee }: {
    employee: any;
}) {

    const { data: employees } = api.employee.list.useQuery();

    const [formData, setFormData] = useState({
        firstName: employee.firstName,
        lastName: employee.lastName,
        email: employee.email,
        position: employee.position
    });

    const updateEmployee = api.employee.update.useMutation({
        onSuccess: () => {
            toast.success("Update successfull!"); 
        },
        onError: (error) => {
            toast.error("Failed to update employee. Please check your input and try again.");
            console.error("Error:", error.message);
        },
    });

    const router = useRouter();
    const deleteEmployee = api.employee.delete.useMutation({
        onSuccess: () => {
            toast.success("Delete successfull!"); 
            router.push("/employees");
            router.refresh();
        },
        onError: (error) => {
            toast.error("Failed to delete employee. Please check your input and try again.");
            console.error("Error:", error.message);
        },
    })

    const [action, setAction] = useState("");
    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        
        if (action === "update") {
            updateEmployee.mutate({
                id: employee.id, 
                ...formData,
            })
            
        } else if (action === "delete") {
            deleteEmployee.mutate({
                id: employee.id
            });
        }
    };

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
                value={formData.position ?? ""}
                onChange={(e) => setFormData({ ...formData, position: e.target.value })}
                className="w-full rounded-lg bg-blue-50 p-2   focus:bg-white/30 focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="e.g. QC Analyst, R&D Manager"
                required
            />
        </div>

        <div className="row flex gap-20">
                <button
                    type="submit"
                    onClick={() => setAction("update")}
                    className="w-full rounded-lg bg-green-600 p-3 font-semibold text-white hover:bg-green-700"
                    disabled={updateEmployee.isPending}
                >
                    {updateEmployee.isPending ? "Updating..." : "Update"}
                </button>

                <button
                    type="submit"
                    onClick={() => {
                        if (window.confirm("Are you sure you want to delete this employee? This action cannot be undone.")) {
                            setAction("delete")}
                        }
                    }
                    className="w-full rounded-lg bg-red-600 p-3 font-semibold text-white hover:bg-red-700"
                    disabled={deleteEmployee.isPending}
                >
                    {deleteEmployee.isPending ? "Deleting..." : "Delete"}
                </button>
            </div>
        </form>
    ); 
}
