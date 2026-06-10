import Link from 'next/link';

export default function ItemsPage() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-900 to-slate-800 text-white">
      <div className="max-w-6xl mx-auto px-4 py-8">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-4xl font-bold">Items</h1>
          <Link
            href="/items/create"
            className="bg-green-600 hover:bg-green-700 px-4 py-2 rounded-lg font-semibold transition"
          >
            + Create Item
          </Link>
        </div>

        <div className="bg-slate-800 rounded-lg p-8 text-center">
          <p className="text-slate-400 mb-4">No items yet. Create your first item to get started!</p>
          <Link
            href="/items/create"
            className="inline-block bg-blue-600 hover:bg-blue-700 px-6 py-2 rounded-lg font-semibold transition"
          >
            Create First Item
          </Link>
        </div>

        <div className="mt-8">
          <Link href="/" className="text-slate-400 hover:text-white">
            ← Back to home
          </Link>
        </div>
      </div>
    </main>
  );
}
