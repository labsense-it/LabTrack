import { ContainerRegistrationForm } from "~/app/_components/ContainerRegistrationForm";

export default function RegisterContainerPage() {
    return (
        <main className="min-h-screen bg-gradient-to-b from-[#2e026d] to-[#15162c]">
        <div className="container mx-auto px-4 py-8">
            <h1 className="mb-8 text-3xl font-bold text-white">Register New Container</h1>
            <ContainerRegistrationForm />
        </div>
        </main>
    );
}
