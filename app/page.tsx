export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-900 to-slate-800 text-white">
      <div className="max-w-4xl mx-auto px-4 py-16">
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold mb-4">Items CRUD</h1>
          <p className="text-xl text-slate-300 mb-8">
            PostgreSQL + Next.js 16 + TypeScript + Zod
          </p>
        </div>

        <div className="bg-slate-800 rounded-lg p-8 mb-8">
          <h2 className="text-2xl font-semibold mb-4">Quick Start</h2>
          <ol className="space-y-3 text-slate-300">
            <li>1. Set up your PostgreSQL database</li>
            <li>2. Update <code className="bg-slate-900 px-2 py-1 rounded">.env.local</code> with your DATABASE_URL</li>
            <li>3. Navigate to <a href="/items" className="text-blue-400 hover:underline">/items</a> to manage your items</li>
          </ol>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <a
            href="/items"
            className="bg-blue-600 hover:bg-blue-700 px-6 py-3 rounded-lg text-center font-semibold transition"
          >
            View Items
          </a>
          <a
            href="/items/create"
            className="bg-green-600 hover:bg-green-700 px-6 py-3 rounded-lg text-center font-semibold transition"
          >
            Create Item
          </a>
          <a
            href="https://github.com"
            className="bg-slate-700 hover:bg-slate-600 px-6 py-3 rounded-lg text-center font-semibold transition"
            target="_blank"
            rel="noopener noreferrer"
          >
            Documentation
          </a>
        </div>
      </div>
    </main>
  );
}
