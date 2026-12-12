"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function GlobalError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="max-w-5xl mx-auto px-6 sm:px-8 py-20 sm:py-28">
      <div className="max-w-xl rounded-md border border-rule bg-paper-2 p-8 sm:p-10">
        <h1 className="font-display text-3xl sm:text-4xl text-ink mb-3">
          Unable to load this page
        </h1>
        <p className="text-base text-ink-2 leading-relaxed mb-6">
          Something interrupted the request while loading content from the blog service. You can retry the request or return to the homepage.
        </p>
        <div className="flex flex-wrap items-center gap-3">
          <Button type="button" onClick={() => reset()} className="min-h-[48px] px-6">
            Try again
          </Button>
          <Link
            href="/"
            className="inline-flex items-center justify-center min-h-[48px] px-6 rounded-md border border-rule-2 text-ink text-sm font-medium hover:border-ink hover:bg-paper-3 transition-colors"
          >
            Return home
          </Link>
        </div>
      </div>
    </div>
  );
}
