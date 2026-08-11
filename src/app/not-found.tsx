import Link from "next/link";

export default function NotFound() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center gap-6 px-4 text-center">
      <p className="text-xs font-bold uppercase tracking-widest text-cyan-400">404</p>
      <h1 className="text-4xl font-bold text-slate-100">Page not found</h1>
      <p className="text-slate-400 max-w-sm">
        The page you&apos;re looking for doesn&apos;t exist or has been moved.
      </p>
      <Link
        href="/"
        className="inline-flex items-center gap-2 px-5 py-3 bg-cyan-500 text-slate-950 font-semibold rounded-lg hover:bg-cyan-400 transition-all"
      >
        Back to Home
      </Link>
    </main>
  );
}
