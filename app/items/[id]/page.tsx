import Link from 'next/link';

interface PageProps {
  params: Promise<{ id: string }>;
}

export default async function ItemDetailPage({ params }: PageProps) {
  const { id } = await params;

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-900 to-slate-800 text-white">
      <div className="max-w-2xl mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-8">Item #{id}</h1>

        <div className="bg-slate-800 rounded-lg p-8 space-y-6">
          <p className="text-slate-400">Loading item details...</p>
        </div>

        <div className="mt-8 flex gap-4">
          <Link
            href={`/items/${id}/edit`}
            className="bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded-lg font-semibold transition"
          >
            Edit
          </Link>
          <Link
            href="/items"
            className="bg-slate-700 hover:bg-slate-600 px-4 py-2 rounded-lg font-semibold transition"
          >
            Back to items
          </Link>
        </div>
      </div>
    </main>
  );
}
