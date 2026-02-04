import Link from "next/link";
import { api } from "~/trpc/server";

export default async function ChemicalsPage() {
    const chemicals = await api.chemical.list();

    return (
        <main className="min-h-screen bg-slate-50 text-blue-900">
        <div className="container mx-auto px-4 py-8">
            <div className="mb-6 flex items-center justify-between">
                <h1 className="text-3xl font-bold ">Chemicals</h1>
                <div className="flex flex-col gap-2 justify-center">
                    <Link
                    href="/chemicals/register"
                    className="rounded-lg bg-blue-600 px-4 py-2 text-center text-white transition hover:bg-blue-700"
                    >
                        Register New
                    </Link>
                </div>
            </div>

            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {chemicals?.map((chemical) => {
                    const totalContainers = chemical.containers.length;
                    const activeContainers = chemical.containers.filter(
                        (b) => b.status === "IN_USE"
                    ).length;
                
                    return (
                        <Link
                        key={chemical.id}
                        href={`/chemicals/${chemical.id}`}
                        className="rounded-lg bg-blue-50 p-6 transition hover:bg-blue-100"
                        >
                        <h3 className="mb-2 text-xl font-semibold ">
                            {chemical.name}
                        </h3>
                        {chemical.casNumber && (
                            <p className="text-sm /70">CAS: {chemical.casNumber}</p>
                        )}
                        <p className="text-sm /70">Category: {chemical.category}</p>
                        <div className="mt-4 flex justify-between text-sm">
                            <span className="/80">
                                Containers avaliable: {activeContainers} / {totalContainers}
                            </span>
                        </div>
                        </Link>
                    );
                })}
            </div>

            {chemicals?.length === 0 && (
                <div className="text-center /60">
                    No chemicals registered yet.
                </div>
                )}
            </div>
        </main>
    );
}
