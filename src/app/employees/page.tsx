import Link from "next/link";
import { api } from "~/trpc/server";

export default async function EmployeesPage() {
    const employees = await api.employee.list();

    return (
        <main className="min-h-screen bg-slate-50 text-blue-900">
        <div className="container mx-auto px-4 py-8">
            <div className="mb-6 flex items-center justify-between">
                <h1 className="text-3xl font-bold ">Employees</h1>
                <div className="flex flex-col gap-2 justify-center">
                    {/* samo admin editat */}
                    <Link
                    href="/employees/register"
                    className="rounded-lg bg-blue-600 px-4 py-2 text-center text-white transition hover:bg-blue-700"
                    >
                        Register New
                    </Link>
                </div>
            </div>

            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {employees?.map((employee) => {     
                    return (
                        <Link
                        key={employee.id}
                        href={`/employees/${employee.id}`}
                        className="rounded-lg bg-blue-50 p-6 transition hover:bg-blue-100"
                        >
                        <h3 className="mb-2 text-xl font-semibold ">
                            {employee.firstName} {employee.lastName}
                        </h3>
                        {employee.position && (
                            <p className="text-sm">Position: {employee.position}</p>
                        )}
                        <p className="text-sm">Email: {employee.email} </p>
                        </Link>
                    );
                })}
            </div>

            {employees?.length === 0 && (
                <div className="text-center">
                    No employees registered yet.
                </div>
                )}
            </div>
        </main>
    );
}
