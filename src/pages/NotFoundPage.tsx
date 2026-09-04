import { Link } from "react-router";

export function NotFoundPage() {
  return (
    <section className="flex min-h-[65vh] flex-col items-center justify-center gap-4 px-4 text-center">
      <p className="text-sm font-semibold uppercase tracking-[.2em] text-emerald">
        404
      </p>
      <h1 className="text-3xl font-black tracking-tight sm:text-4xl">
        This chunk isn’t loaded
      </h1>
      <p className="text-secondary">The page may have moved, or the portal coordinates are wrong.</p>
      <Link
        to="/"
        className="mt-2 inline-flex min-h-11 items-center justify-center rounded border border-emerald bg-emerald px-6 py-3 font-bold text-background"
      >
        Return home
      </Link>
    </section>
  );
}
