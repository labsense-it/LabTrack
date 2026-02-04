import { Prisma } from "@prisma/client";
import Link from "next/link";
import { api } from "~/trpc/server";

export default async function ContainersPage() {
    const containers = await api.container.list();

    return (
        <main className="min-h-screen bg-slate-50 text-blue-900">
        <div className="container mx-auto px-4 py-8">
            <div className="mb-6 flex items-center justify-between">
                <h1 className="text-3xl font-bold ">Cointainers</h1>
                <div className="flex flex-col gap-2 justify-center">
                    <Link
                    href="/containers/register"
                    className="rounded-lg bg-blue-600 px-4 py-2 text-center text-white transition hover:bg-blue-700"
                    >
                        Register New
                    </Link>
                </div>
            </div>

            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {containers?.map((container) => {     
                    return (
                        <Link
                        key={container.id}
                        href={`/containers/${container.id}`}
                        className="rounded-lg bg-blue-50 p-6 transition hover:bg-blue-100"
                        >
                        <h3 className="mb-2 text-xl font-semibold ">
                            {container.barcode}
                        </h3>
                        {container.lotNumber && (
                            <p className="text-sm /70">LOT: {container.lotNumber}</p>
                        )}
                        <p className="text-sm /70">Chemical: {container.chemical.name} </p>
                        <div className="mt-4 flex justify-between text-sm">
                            <span className="/80">
                                Avaliable quantity: {container.currentAmount} {container.unit}
                            </span>
                        </div>
                        </Link>
                    );
                })}
            </div>

            {containers?.length === 0 && (
                <div className="text-center ">
                    No containers registered yet.
                </div>
                )}
            </div>
        </main>
    );
}
