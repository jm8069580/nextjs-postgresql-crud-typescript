'use client';

import { useRouter } from 'next/navigation';
import { useState } from 'react';

export default function DeleteItemButton({ id }: { id: number }) {
  const router = useRouter();
  const [isDeleting, setIsDeleting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleDelete = async () => {
    if (!window.confirm('Delete this item? This cannot be undone.')) return;

    setError(null);
    setIsDeleting(true);

    try {
      const response = await fetch(`/api/items/${id}`, { method: 'DELETE' });

      if (!response.ok) {
        const body = await response.json().catch(() => null);
        setError(body?.error || 'Failed to delete item');
        setIsDeleting(false);
        return;
      }

      router.push('/items');
      router.refresh();
    } catch {
      setError('Network error deleting item');
      setIsDeleting(false);
    }
  };

  return (
    <div className="flex flex-col items-start gap-1">
      <button
        type="button"
        onClick={handleDelete}
        disabled={isDeleting}
        className="rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-2 font-semibold text-red-300 transition hover:bg-red-500/20 disabled:cursor-not-allowed disabled:opacity-50"
      >
        {isDeleting ? 'Deleting…' : 'Delete'}
      </button>
      {error && <p className="text-sm text-red-400">{error}</p>}
    </div>
  );
}
