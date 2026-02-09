import EmployeeDetailsForm from "~/app/_components/forms/employee/EmployeeDetailsForm";
import { api } from "~/trpc/server";

export default async function EmployeeDetailsPage({ params }: {
    params: Promise<{id: string}>;
}) {
    const { id } = await params;
    const employee = await api.employee.getById({ id: id });

    return (
        <main className="min-h-screen bg-slate-50 text-blue-900">
            <div className="container mx-auto px-4 py-8">
                <h1 className="mb-8 text-3xl font-bold">Employee Deatils</h1>
                
                <EmployeeDetailsForm employee={employee} />
            </div>
        </main>
    ); 
}
