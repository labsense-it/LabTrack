import { ContainerRegistrationForm } from "~/app/_components/forms/container/ContainerRegistrationForm";

export default function RegisterContainerPage() {
    return (
        <main className="min-h-screen bg-slate-50 text-blue-900">
        <div className="container mx-auto px-4 py-8">
            <h1 className="mb-8 text-3xl font-bold ">Register New Container</h1>
            <ContainerRegistrationForm />
        </div>
        </main>
    );
}
