import Link from "next/link";

export function Cta({ title = "Ready to move better? Book your first home visit today." }: { title?: string }) {
  return (
    <section className="bg-teal text-white">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-4 py-14 sm:px-6 md:flex-row md:items-center">
        <h2 className="max-w-2xl text-3xl font-bold leading-tight">{title}</h2>
        <Link href="/contact" className="inline-flex min-h-12 items-center rounded-full bg-sun px-8 font-semibold text-ink">
          Book a home visit
        </Link>
      </div>
    </section>
  );
}
