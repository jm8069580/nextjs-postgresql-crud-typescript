import Link from 'next/link';
import { notFound } from 'next/navigation';
import { itemService } from '@/services/itemService';
import { formatDate } from '@/lib/format';
import DeleteItemButton from './DeleteItemButton';

interface PageProps {
  params: Promise<{ id: string }>;
}

export default async function ItemDetailPage({ params }: PageProps) {
  const { id } = await params;
  const item = await itemService.getById(Number(id));

  if (!item) {
    notFound();
  }

  return (
    <main className="mx-auto max-w-2xl px-4 py-10">
      <Link
        href="/items"
        className="text-sm text-slate-400 transition hover:text-white"
      >
        ← Back to items
      </Link>

      <article className="mt-4 overflow-hidden rounded-2xl border border-white/10 bg-white/3">
        <div className="border-b border-white/10 bg-white/3 px-6 py-5 sm:px-8">
          <div className="flex items-start justify-between gap-4">
            <h1 className="text-2xl font-bold tracking-tight text-white">
              {item.name}
            </h1>
            <span className="shrink-0 rounded-md bg-white/5 px-2 py-1 font-mono text-xs text-slate-400">
              #{item.id}
            </span>
          </div>
        </div>

        <div className="space-y-6 px-6 py-6 sm:px-8">
          <section>
            <h2 className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              Description
            </h2>
            <p className="mt-2 whitespace-pre-wrap text-slate-200">
              {item.description || 'No description provided.'}
            </p>
          </section>

          <dl className="grid grid-cols-2 gap-4 border-t border-white/10 pt-6 text-sm">
            <div>
              <dt className="text-slate-500">Created</dt>
              <dd className="mt-1 text-slate-200">{formatDate(item.createdAt)}</dd>
            </div>
            <div>
              <dt className="text-slate-500">Last updated</dt>
              <dd className="mt-1 text-slate-200">{formatDate(item.updatedAt)}</dd>
            </div>
          </dl>
        </div>
      </article>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
        <Link
          href={`/items/${item.id}/edit`}
          className="rounded-xl bg-indigo-500 px-5 py-2 font-semibold text-white shadow-lg shadow-indigo-500/25 transition hover:bg-indigo-400"
        >
          Edit item
        </Link>
        <DeleteItemButton id={item.id!} />
      </div>
    </main>
  );
}
