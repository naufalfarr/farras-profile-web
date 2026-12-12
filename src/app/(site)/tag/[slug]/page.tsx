import { BlogPostsPreview } from "@/components/BlogPostPreview";
import { BlogPostsPagination } from "@/components/BlogPostsPagination";
import { getAllTags, getPublishedPosts } from "@/lib/posts";
import Link from "next/link";

export async function generateStaticParams() {
  const { tags } = await getAllTags();
  return tags.map((t) => ({ slug: t.name }));
}

interface Params {
  slug: string;
}

export async function generateMetadata(props: { params: Promise<Params> }) {
  const params = await props.params;
  const slug = decodeURIComponent(params.slug);

  return {
    title: slug,
    description: `Articles tagged with ${slug}`,
  };
}

const Page = async (props: {
  params: Promise<Params>;
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) => {
  const [searchParams, params] = await Promise.all([
    props.searchParams,
    props.params,
  ]);

  const slug = decodeURIComponent(params.slug);
  const parsedPage = Number.parseInt(String(searchParams.page ?? "1"), 10);
  const page = Number.isFinite(parsedPage) && parsedPage > 0 ? parsedPage : 1;

  const result = await getPublishedPosts({ limit: 6, tag: slug, page });
  const posts = result.posts;

  return (
    <div className="max-w-5xl mx-auto px-6 sm:px-8 py-12 sm:py-16">
      <header className="pb-8 mb-10 border-b border-rule">
        <div className="mb-4">
          <Link
            href="/blog"
            className="inline-flex items-center min-h-[44px] text-sm text-muted-foreground hover:text-ink underline decoration-signal underline-offset-[0.2em] hover:decoration-2"
          >
            All writing
          </Link>
        </div>
        <h1 className="font-display text-4xl sm:text-5xl text-ink">
          {slug}
        </h1>
      </header>

      {posts.length > 0 ? (
        <>
          <BlogPostsPreview posts={posts} headingLevel="h2" />
          {result.pagination.totalPages > 1 && (
            <div className="mt-10 pt-8 border-t border-rule">
              <BlogPostsPagination
                pagination={result.pagination}
                basePath={`/tag/${encodeURIComponent(slug)}?page=`}
              />
            </div>
          )}
        </>
      ) : (
        <div className="border border-rule bg-paper-2 text-center py-14 px-6">
          <p className="text-muted-foreground text-base">
            No articles found for this topic.
          </p>
        </div>
      )}
    </div>
  );
};

export default Page;
