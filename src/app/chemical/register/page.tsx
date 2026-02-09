import { ChemicalRegistrationForm } from "~/app/_components/forms/chamical/ChemicalRegistartionForm";

export default function RegisterChemicalPage() {
    return (
        <main className="min-h-screen bg-slate-50 text-blue-900">
        <div className="container mx-auto px-4 py-8">
            <h1 className="mb-8 text-3xl font-bold">Register New Chemical</h1>
            <ChemicalRegistrationForm />
        </div>
        </main>
    );
}
