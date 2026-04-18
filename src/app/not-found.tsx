import Link from "next/link";

export default function NotFound() {
  return (
    <section className="flex min-h-[80vh] items-center justify-center px-4">
      <div className="text-center">
        <p className="font-display text-8xl text-accent">404</p>
        <h1 className="mt-4 font-display text-3xl tracking-wide sm:text-4xl">
          Page Not Found
        </h1>
        <p className="mt-4 text-muted">
          The page you&apos;re looking for doesn&apos;t exist or has been moved.
        </p>
        <Link
          href="/"
          className="mt-8 inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 text-sm font-semibold text-accent-foreground transition-colors hover:bg-accent/90"
        >
          Back to Home
        </Link>
      </div>
    </section>
  );
}
