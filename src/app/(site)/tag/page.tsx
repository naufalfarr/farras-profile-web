import { config } from "@/config";
import { signOgImageUrl } from "@/lib/og-image";
import { getAllTags } from "@/lib/posts";
import Link from "next/link";

export async function generateMetadata() {
  return {
    title: "Tags",
    description: "Browse all blog post categories and tags",
    openGraph: {
      title: "Tags | Naufal Farras Trikusuma",
      description: "Browse all blog post categories and tags",
      images: [
        signOgImageUrl({
          title: "Blog Post Categories",
          brand: config.blog.name,
        }),
      ],
    },
  };
}

export default async function Page() {
  const result = await getAllTags();

  return (
    <div className="max-w-5xl mx-auto px-6 sm:px-8 py-12 sm:py-16">
      <header className="pb-8 mb-8 border-b border-rule">
        <h1 className="font-display text-4xl sm:text-5xl text-ink mb-3">
          Topics
        </h1>
        <p className="text-base sm:text-[17px] text-muted-foreground">
          Explore published articles by subject.
        </p>
      </header>

      {result.tags.length > 0 ? (
        <div className="flex flex-wrap gap-3">
          {result.tags.map((tag) => (
            <Link
              key={tag.id}
              href={`/tag/${encodeURIComponent(tag.name)}`}
              className="inline-flex items-center min-h-[44px] px-4 py-2 rounded-md bg-paper-2 border border-rule-2 text-sm text-ink hover:border-ink transition-colors"
            >
              {tag.name}
            </Link>
          ))}
        </div>
      ) : (
        <p className="text-muted-foreground text-base">No topics yet.</p>
      )}
    </div>
  );
}
