import ProjectDetailsForm from "~/app/_components/forms/project/ProjectDetailsForm";
import { api } from "~/trpc/server";

export default async function ProjectDetailsPage({ params }: {
    params: Promise<{id: string}>;
}) {
    const { id } = await params;
    const project = await api.project.getById({ id: id });

    return (
        <main className="min-h-screen bg-slate-50 text-blue-900">
            <div className="container mx-auto px-4 py-8">
                <h1 className="mb-8 text-3xl font-bold">Project Deatils</h1>
                
                <ProjectDetailsForm project={project} />
            </div>
        </main>
    ); 
}
