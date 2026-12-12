import type { PostSummary } from "@/lib/posts";
import Image from "next/image";
import Link from "next/link";
import type { FunctionComponent } from "react";

export const RelatedPosts: FunctionComponent<{
  posts: PostSummary[];
}> = ({ posts }) => {
  if (posts.length === 0) {
    return null;
  }

  return (
    <aside aria-label="Related articles" className="mt-14 pt-10 border-t border-rule">
      <h2 className="font-display text-2xl sm:text-3xl text-ink mb-6">
        Further reading
      </h2>

      <div className="divide-y divide-rule border-t border-rule">
        {posts.slice(0, 3).map((post) => (
          <article
            key={post.id}
            className="py-6 grid grid-cols-1 sm:grid-cols-12 gap-4 sm:gap-6 items-start"
          >
            <div className="sm:col-span-8 min-w-0">
              <h3 className="font-display text-xl leading-[1.2] text-ink mb-1.5">
                <Link
                  href={`/blog/${post.slug}`}
                  className="no-underline hover:underline decoration-signal underline-offset-[0.18em]"
                >
                  {post.title}
                </Link>
              </h3>
              {post.description && (
                <p className="text-sm text-muted-foreground line-clamp-2 mb-2.5">
                  {post.description}
                </p>
              )}
              <Link
                href={`/blog/${post.slug}`}
                className="inline-flex items-center min-h-[44px] text-sm font-medium text-ink underline decoration-signal underline-offset-[0.2em] hover:decoration-2"
              >
                Read article
              </Link>
            </div>

            <Link
              href={`/blog/${post.slug}`}
              className="sm:col-span-4 block w-full aspect-[16/10] relative overflow-hidden rounded-md border border-rule bg-paper-2"
            >
              <Image
                src={post.image || "/images/placeholder.webp"}
                alt={post.title}
                fill
                sizes="(max-width: 640px) 100vw, 220px"
                className="object-cover"
              />
            </Link>
          </article>
        ))}
      </div>
    </aside>
  );
};
