import Link from "next/link";
import { api } from "~/trpc/server";

export default async function Home() {
  const chemicals = await api.chemical.list();
  const containers = await api.container.list();

  const totalContainers = containers?.length ?? 0;
  const activeContainers = containers?.filter((b) => b.status === "IN_USE").length ?? 0;
  const emptyContainers = containers?.filter((b) => b.status === "EMPTY").length ?? 0;

  return (
    <main className="min-h-screen bg-slate-50 text-blue-900">
      <div className="container mx-auto px-4 py-8">
        <h1 className="mb-8 text-4xl font-bold">
          Dashboards
        </h1>

        {/* Stats Cards */}
        <div className="mb-8 grid gap-4 md:grid-cols-4">
          <div className="rounded-lg bg-blue-50 p-6">
            <h3 className="text-lg font-semibold">Total Chemicals</h3>
            <p className="text-3xl font-bold">{chemicals?.length ?? 0}</p>
          </div>
          <div className="rounded-lg bg-blue-50 p-6">
            <h3 className="text-lg font-semibold ">Total Containers</h3>
            <p className="text-3xl font-bold text-blue">{totalContainers}</p>
          </div>
          <div className="rounded-lg bg-blue-50 p-6">
            <h3 className="text-lg font-semibold ">Active</h3>
            <p className="text-3xl font-bold text-green-400">{activeContainers}</p>
          </div>
          <div className="rounded-lg bg-blue-50 p-6">
            <h3 className="text-lg font-semibold ">Empty</h3>
            <p className="text-3xl font-bold text-red-400">{emptyContainers}</p>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="grid gap-4 md:grid-cols-3">
          <Link
            href="/chemicals"
            className="rounded-lg bg-blue-600 p-6 text-center font-semibold text-white transition hover:bg-blue-700"
          >
            Manage Chemicals
          </Link>
          <Link
            href="/containers/register"
            className="rounded-lg bg-green-600 p-6 text-center font-semibold text-white transition hover:bg-green-700"
          >
            Register New Container
          </Link>
          <Link
            href="/usage/log"
            className="rounded-lg bg-purple-600 p-6 text-center font-semibold text-white transition hover:bg-purple-700"
          >
            Log Usage
          </Link>
        </div>
      </div>
    </main>
  );
}
