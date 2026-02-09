import ContainerDetailsForm from "~/app/_components/forms/container/ContainerDetailsForm";
import { api } from "~/trpc/server";

export default async function ContainerDetailsPage({ params }: {
    params: Promise<{id: string}>;
}) {
    const { id } = await params;
    const container = await api.container.getByIdOrBarcode({ id: id });
    const uom = await api.uoM.getById({ id: container?.uomId });

    return (
        <main className="min-h-screen bg-slate-50 text-blue-900">
            <div className="container mx-auto px-4 py-8">
                <h1 className="mb-8 text-3xl font-bold ">Container Deatils</h1>
                
                <ContainerDetailsForm container={container} uom={uom} />
            </div>
        </main>
    ); 
}
