import Link from 'next/link';

export default function CreateItemPage() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-900 to-slate-800 text-white">
      <div className="max-w-2xl mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-8">Create Item</h1>

        <form className="bg-slate-800 rounded-lg p-8 space-y-6">
          <div>
            <label className="block text-sm font-medium mb-2">Name *</label>
            <input
              type="text"
              name="name"
              placeholder="Enter item name"
              className="w-full px-4 py-2 bg-slate-700 text-white rounded-lg border border-slate-600 focus:border-blue-500 focus:outline-none"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Description</label>
            <textarea
              name="description"
              placeholder="Enter item description (optional)"
              rows={4}
              className="w-full px-4 py-2 bg-slate-700 text-white rounded-lg border border-slate-600 focus:border-blue-500 focus:outline-none"
            />
          </div>

          <div className="flex gap-4">
            <button
              type="submit"
              className="flex-1 bg-green-600 hover:bg-green-700 px-6 py-2 rounded-lg font-semibold transition"
            >
              Create Item
            </button>
            <Link
              href="/items"
              className="flex-1 bg-slate-700 hover:bg-slate-600 px-6 py-2 rounded-lg font-semibold transition text-center"
            >
              Cancel
            </Link>
          </div>
        </form>

        <div className="mt-8">
          <Link href="/items" className="text-slate-400 hover:text-white">
            ← Back to items
          </Link>
        </div>
      </div>
    </main>
  );
}
