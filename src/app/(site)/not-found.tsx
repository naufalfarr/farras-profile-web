import Link from "next/link";

export default function NotFound() {
  return (
    <div className="max-w-5xl mx-auto px-6 sm:px-8 py-24 sm:py-32">
      <div className="max-w-xl">
        <p className="font-mono text-sm text-muted-foreground num mb-3">404</p>
        <h1 className="font-display text-4xl sm:text-5xl text-ink mb-4">
          Page not found
        </h1>
        <p className="text-base text-ink-2 leading-relaxed mb-8">
          The page you requested does not exist or has moved.
        </p>
        <Link
          href="/"
          className="inline-flex items-center justify-center min-h-[48px] px-6 rounded-md border border-signal bg-signal text-signal-ink text-sm font-medium hover:bg-signal-2 hover:border-signal-2 transition-colors"
        >
          Return home
        </Link>
      </div>
    </div>
  );
}
