export default function Loading() {
  return (
    <div
      role="status"
      aria-live="polite"
      className="max-w-5xl mx-auto px-6 sm:px-8 py-16 sm:py-20"
    >
      <p className="text-sm text-muted-foreground mb-8">Loading…</p>
      <div className="space-y-8 border-t border-rule pt-8">
        <div className="h-8 w-2/3 bg-paper-2" />
        <div className="h-4 w-1/2 bg-paper-2" />
        <div className="h-36 w-full bg-paper-2 border border-rule" />
      </div>
    </div>
  );
}
