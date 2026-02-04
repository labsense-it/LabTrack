import Link from "next/link";
import { api } from "~/trpc/server";

export default async function ProjectsPage() {
    const projects = await api.project.list();

    return (
        <main className="min-h-screen bg-slate-50 text-blue-900">
        <div className="container mx-auto px-4 py-8">
            <div className="mb-6 flex items-center justify-between">
                <h1 className="text-3xl font-bold">Projects</h1>
                <div className="flex flex-col gap-2 justify-center">
                    { /* 
                    <Link
                        href="/"
                        className="rounded-lg bg-gray-600 px-4 py-2 text-center text-white transition hover:bg-gray-700"
                    >
                        Back to Dashboard
                    </Link>
                    */ }
                    <Link
                    href="/projects/register"
                    className="rounded-lg bg-blue-600 px-4 py-2 text-center text-white transition hover:bg-blue-700"
                    >
                        Register New
                    </Link>
                </div>
            </div>

            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {projects?.map((project) => {     
                    return (
                        <Link
                        key={project.id}
                        href={`/projects/${project.id}`}
                        className="rounded-lg bg-blue-50 p-6 transition hover:bg-blue-100"
                        >
                        <h3 className="mb-2 text-xl font-semibold">
                            {project.name}
                        </h3>
                        {project.status && (
                            <p className="text-sm ">Status: {project.status}</p>
                        )}
                        <p className="text-sm ">Code: {project.code} </p>
                        </Link>
                    );
                })}
            </div>

            {projects?.length === 0 && (
                <div className="text-center text-white/60">
                    No projects registered yet.
                </div>
                )}
            </div>
        </main>
    );
}
