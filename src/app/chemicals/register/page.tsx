import { ChemicalRegistrationForm } from "~/app/_components/ChemicalRegistartionForm";

export default function RegisterChemicalPage() {
    return (
        <main className="min-h-screen bg-gradient-to-b from-[#2e026d] to-[#15162c]">
        <div className="container mx-auto px-4 py-8">
            <h1 className="mb-8 text-3xl font-bold text-white">Register New Chemical</h1>
            <ChemicalRegistrationForm />
        </div>
        </main>
    );
}
