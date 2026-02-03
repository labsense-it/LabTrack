import Link from "next/link";
import { api } from "~/trpc/server";

export default async function ChemicalsPage() {
    const chemicals = await api.chemical.list();

    return (
        <main className="min-h-screen bg-gradient-to-b from-[#2e026d] to-[#15162c]">
        <div className="container mx-auto px-4 py-8">
            <div className="mb-6 flex items-center justify-between">
                <h1 className="text-3xl font-bold text-white">Chemicals</h1>
                <div className="flex flex-col gap-2 justify-center">
                    <Link
                        href="/"
                        className="rounded-lg bg-gray-600 px-4 py-2 text-center text-white transition hover:bg-gray-700"
                    >
                        Back to Dashboard
                    </Link>
                    <Link
                    href="/chemicals/register"
                    className="rounded-lg bg-blue-600 px-4 py-2 text-center text-white transition hover:bg-gray-700"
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
                        className="rounded-lg bg-white/10 p-6 transition hover:bg-white/20"
                        >
                        <h3 className="mb-2 text-xl font-semibold text-white">
                            {chemical.name}
                        </h3>
                        {chemical.casNumber && (
                            <p className="text-sm text-white/70">CAS: {chemical.casNumber}</p>
                        )}
                        <p className="text-sm text-white/70">Category: {chemical.category}</p>
                        <div className="mt-4 flex justify-between text-sm">
                            <span className="text-white/80">
                                Containers avaliable: {activeContainers} / {totalContainers}
                            </span>
                        </div>
                        </Link>
                    );
                })}
            </div>

            {chemicals?.length === 0 && (
                <div className="text-center text-white/60">
                    No chemicals registered yet.
                </div>
                )}
            </div>
        </main>
    );
}
