'use client';

import Link from 'next/link';
import { useParams, useRouter } from 'next/navigation';
import { FormEvent, useEffect, useState } from 'react';

export default function EditItemPage() {
  const router = useRouter();
  const params = useParams<{ id: string }>();
  const id = params.id;

  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    let active = true;

    (async () => {
      try {
        const response = await fetch(`/api/items/${id}`);
        if (!response.ok) {
          if (active) setError('Item not found');
          return;
        }
        const item = await response.json();
        if (active) {
          setName(item.name ?? '');
          setDescription(item.description ?? '');
        }
      } catch {
        if (active) setError('Failed to load item');
      } finally {
        if (active) setIsLoading(false);
      }
    })();

    return () => {
      active = false;
    };
  }, [id]);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError(null);
    setIsSubmitting(true);

    try {
      const response = await fetch(`/api/items/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, description }),
      });

      if (!response.ok) {
        const body = await response.json().catch(() => null);
        setError(body?.error || 'Failed to update item');
        setIsSubmitting(false);
        return;
      }

      router.push(`/items/${id}`);
      router.refresh();
    } catch {
      setError('Network error updating item');
      setIsSubmitting(false);
    }
  };

  return (
    <main className="mx-auto max-w-2xl px-4 py-10">
      <Link
        href={`/items/${id}`}
        className="text-sm text-slate-400 transition hover:text-white"
      >
        ← Back to item
      </Link>

      <h1 className="mt-4 text-3xl font-bold tracking-tight text-white">Edit item</h1>
      <p className="mt-1 text-sm text-slate-400">Update the details of this record.</p>

      {isLoading ? (
        <div className="mt-8 space-y-4 rounded-2xl border border-white/10 bg-white/3 p-8">
          <div className="h-10 animate-pulse rounded-xl bg-white/5" />
          <div className="h-28 animate-pulse rounded-xl bg-white/5" />
        </div>
      ) : (
        <form
          className="mt-8 space-y-6 rounded-2xl border border-white/10 bg-white/3 p-6 sm:p-8"
          onSubmit={handleSubmit}
        >
          <div>
            <label htmlFor="name" className="mb-2 block text-sm font-medium text-slate-200">
              Name <span className="text-indigo-400">*</span>
            </label>
            <input
              id="name"
              type="text"
              name="name"
              value={name}
              onChange={(event) => setName(event.target.value)}
              placeholder="Enter item name"
              className="w-full rounded-xl border border-white/10 bg-slate-950/40 px-4 py-2.5 text-white placeholder:text-slate-500 transition focus:border-indigo-400 focus:outline-none"
              required
              disabled={isSubmitting}
            />
          </div>

          <div>
            <label htmlFor="description" className="mb-2 block text-sm font-medium text-slate-200">
              Description
            </label>
            <textarea
              id="description"
              name="description"
              value={description}
              onChange={(event) => setDescription(event.target.value)}
              placeholder="Enter item description (optional)"
              rows={4}
              className="w-full rounded-xl border border-white/10 bg-slate-950/40 px-4 py-2.5 text-white placeholder:text-slate-500 transition focus:border-indigo-400 focus:outline-none"
              disabled={isSubmitting}
            />
          </div>

          {error && (
            <p className="rounded-lg border border-red-500/30 bg-red-500/10 px-4 py-2.5 text-sm text-red-300">
              {error}
            </p>
          )}

          <div className="flex gap-3">
            <button
              type="submit"
              disabled={isSubmitting}
              className="flex-1 rounded-xl bg-indigo-500 px-6 py-2.5 font-semibold text-white shadow-lg shadow-indigo-500/25 transition hover:bg-indigo-400 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {isSubmitting ? 'Saving…' : 'Save changes'}
            </button>
            <Link
              href={`/items/${id}`}
              className="flex-1 rounded-xl border border-white/15 bg-white/5 px-6 py-2.5 text-center font-semibold text-white transition hover:bg-white/10"
            >
              Cancel
            </Link>
          </div>
        </form>
      )}
    </main>
  );
}
