'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { FormEvent, useState } from 'react';

export default function CreateItemPage() {
  const router = useRouter();
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError(null);
    setIsSubmitting(true);

    try {
      const response = await fetch('/api/items', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name,
          description,
        }),
      });

      if (!response.ok) {
        const responseBody = await response.json().catch(() => null);
        setError(responseBody?.error || 'Failed to create item');
        setIsSubmitting(false);
        return;
      }

      router.push('/items');
      router.refresh();
    } catch {
      setError('Network error creating item');
      setIsSubmitting(false);
    }
  };

  return (
    <main className="mx-auto max-w-2xl px-4 py-10">
      <Link
        href="/items"
        className="text-sm text-slate-400 transition hover:text-white"
      >
        ← Back to items
      </Link>

      <h1 className="mt-4 text-3xl font-bold tracking-tight text-white">
        Create item
      </h1>
      <p className="mt-1 text-sm text-slate-400">
        Add a new record to your collection.
      </p>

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
            {isSubmitting ? 'Creating…' : 'Create item'}
          </button>
          <Link
            href="/items"
            className="flex-1 rounded-xl border border-white/15 bg-white/5 px-6 py-2.5 text-center font-semibold text-white transition hover:bg-white/10"
          >
            Cancel
          </Link>
        </div>
      </form>
    </main>
  );
}
