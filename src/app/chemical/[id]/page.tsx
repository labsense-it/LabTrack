import ChemicalDetailsForm from "~/app/_components/forms/chamical/ChemicalDetailsForm";
import { api } from "~/trpc/server";

export default async function ChemicalDetailsPage({ params }: {
    params: Promise<{id: string}>;
}) {
    const { id } = await params;
    const chemical = await api.chemical.getById({ id: id });

    return (
        <main className="min-h-screen bg-slate-50 text-blue-900">
            <div className="container mx-auto px-4 py-8">
                <h1 className="mb-8 text-3xl font-bold">Chemical Deatils</h1>

                <ChemicalDetailsForm chemical={chemical} />
            </div>
        </main>
    ); 
}
