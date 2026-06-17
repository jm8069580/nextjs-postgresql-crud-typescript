import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Link from "next/link";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Items · CRUD Dashboard",
  description: "Manage your items — PostgreSQL + Next.js + TypeScript + Zod",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col text-slate-200">
        <header className="sticky top-0 z-30 border-b border-white/10 bg-slate-950/60 backdrop-blur-xl">
          <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-4">
            <Link href="/" className="flex items-center gap-2 font-semibold tracking-tight">
              <span className="grid h-8 w-8 place-items-center rounded-lg bg-linear-to-br from-indigo-500 to-emerald-400 text-sm font-bold text-slate-950">
                It
              </span>
              <span className="text-slate-100">Items</span>
            </Link>
            <nav className="flex items-center gap-1 text-sm">
              <Link
                href="/items"
                className="rounded-lg px-3 py-1.5 text-slate-300 transition hover:bg-white/5 hover:text-white"
              >
                Browse
              </Link>
              <Link
                href="/items/new"
                className="rounded-lg bg-white/10 px-3 py-1.5 font-medium text-white transition hover:bg-white/20"
              >
                + New
              </Link>
            </nav>
          </div>
        </header>

        <div className="flex-1">{children}</div>

        <footer className="border-t border-white/10 py-6 text-center text-sm text-slate-500">
          Built with Next.js · PostgreSQL · TypeScript · Zod
        </footer>
      </body>
    </html>
  );
}
