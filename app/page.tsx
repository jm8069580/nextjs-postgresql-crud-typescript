import Link from "next/link";

export default function Home() {
  return (
    <main className="mx-auto max-w-5xl px-4 py-20 sm:py-28">
      <div className="text-center">
        <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-sm text-slate-300">
          <span className="h-2 w-2 rounded-full bg-emerald-400" />
          PostgreSQL · Next.js · TypeScript · Zod
        </span>
        <h1 className="mt-6 bg-linear-to-br from-white to-slate-400 bg-clip-text text-5xl font-bold tracking-tight text-transparent sm:text-6xl">
          Items CRUD Dashboard
        </h1>
        <p className="mx-auto mt-5 max-w-2xl text-lg text-slate-400">
          A clean starting point for managing records end to end — create, browse,
          edit and delete, all backed by a type-safe PostgreSQL layer.
        </p>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/items"
            className="rounded-xl bg-indigo-500 px-6 py-3 font-semibold text-white shadow-lg shadow-indigo-500/25 transition hover:bg-indigo-400"
          >
            Browse items
          </Link>
          <Link
            href="/items/new"
            className="rounded-xl border border-white/15 bg-white/5 px-6 py-3 font-semibold text-white transition hover:bg-white/10"
          >
            Create an item
          </Link>
        </div>
      </div>

      <div className="mt-20 grid gap-4 sm:grid-cols-3">
        {[
          {
            title: "Set up the database",
            body: "Spin up PostgreSQL and run init.sql to create the items table.",
          },
          {
            title: "Configure the connection",
            body: "Point DATABASE_URL in .env.local to your database instance.",
          },
          {
            title: "Start managing items",
            body: "Open Browse to view, edit and delete records right away.",
          },
        ].map((step, i) => (
          <div
            key={step.title}
            className="rounded-2xl border border-white/10 bg-white/3 p-6 transition hover:border-white/20 hover:bg-white/6"
          >
            <span className="grid h-9 w-9 place-items-center rounded-lg bg-white/10 font-mono text-sm font-semibold text-indigo-300">
              {i + 1}
            </span>
            <h3 className="mt-4 font-semibold text-white">{step.title}</h3>
            <p className="mt-2 text-sm text-slate-400">{step.body}</p>
          </div>
        ))}
      </div>
    </main>
  );
}
