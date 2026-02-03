import { UsageLogForm } from "~/app/_components/UsageLogForm";

export default function LogUsagePage() {
    return (
        <main className="min-h-screen bg-gradient-to-b from-[#2e026d] to-[#15162c]">
        <div className="container mx-auto px-4 py-8">
            <h1 className="mb-8 text-3xl font-bold text-white">Log Chemical Usage</h1>
            <UsageLogForm />
        </div>
        </main>
    );
}
