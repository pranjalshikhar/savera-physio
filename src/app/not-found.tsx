import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-2xl px-4 py-24 text-center">
      <h1 className="text-4xl font-bold">Page not found</h1>
      <p className="mt-3 text-muted">The page you're looking for doesn't exist or has moved.</p>
      <Link href="/" className="mt-8 inline-flex min-h-12 items-center rounded-full bg-teal px-8 font-semibold text-white">
        Back to home
      </Link>
    </div>
  );
}
