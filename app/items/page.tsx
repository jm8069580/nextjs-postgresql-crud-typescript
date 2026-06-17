import Link from 'next/link';
import { itemService } from '@/services/itemService';
import { formatDate } from '@/lib/format';

export default async function ItemsPage() {
  const items = await itemService.getAll();

  return (
    <main className="mx-auto max-w-5xl px-4 py-10">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-white">Items</h1>
          <p className="mt-1 text-sm text-slate-400">
            {items.length === 0
              ? 'No items yet'
              : `${items.length} item${items.length === 1 ? '' : 's'} in your collection`}
          </p>
        </div>
        <Link
          href="/items/new"
          className="rounded-xl bg-indigo-500 px-4 py-2 font-semibold text-white shadow-lg shadow-indigo-500/25 transition hover:bg-indigo-400"
        >
          + Create item
        </Link>
      </div>

      {items.length === 0 ? (
        <div className="mt-10 rounded-2xl border border-dashed border-white/15 bg-white/3 p-12 text-center">
          <div className="mx-auto grid h-12 w-12 place-items-center rounded-full bg-white/5 text-2xl">
            📦
          </div>
          <p className="mt-4 text-slate-300">
            Your collection is empty. Create your first item to get started.
          </p>
          <Link
            href="/items/new"
            className="mt-6 inline-block rounded-xl bg-indigo-500 px-6 py-2.5 font-semibold text-white transition hover:bg-indigo-400"
          >
            Create first item
          </Link>
        </div>
      ) : (
        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          {items.map((item) => (
            <Link
              key={item.id}
              href={`/items/${item.id}`}
              className="group flex flex-col rounded-2xl border border-white/10 bg-white/3 p-6 transition hover:border-indigo-400/40 hover:bg-white/6"
            >
              <div className="flex items-start justify-between gap-3">
                <h2 className="text-lg font-semibold text-white transition group-hover:text-indigo-300">
                  {item.name}
                </h2>
                <span className="shrink-0 rounded-md bg-white/5 px-2 py-0.5 font-mono text-xs text-slate-400">
                  #{item.id}
                </span>
              </div>
              <p className="mt-2 line-clamp-2 flex-1 text-sm text-slate-400">
                {item.description || 'No description provided.'}
              </p>
              <p className="mt-4 text-xs text-slate-500">
                Created {formatDate(item.createdAt)}
              </p>
            </Link>
          ))}
        </div>
      )}
    </main>
  );
}
