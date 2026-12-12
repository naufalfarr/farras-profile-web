import { config, fields, collection } from "@keystatic/core";
import { block, wrapper } from "@keystatic/core/content-components";

const [repoOwner, repoName] = (
  process.env.NEXT_PUBLIC_KEYSTATIC_GITHUB_REPO ||
  "naufalfarr/farras-profile"
).split("/") as [`${string}`, `${string}`];

const useGitHubStorage =
  process.env.NODE_ENV === "production" ||
  process.env.NEXT_PUBLIC_KEYSTATIC_STORAGE_MODE === "github";

export default config({
  storage: useGitHubStorage
    ? {
        kind: "github",
        repo: {
          owner: repoOwner || "naufalfarr",
          name: repoName || "farras-profile",
        },
      }
    : {
        kind: "local",
      },
  ui: {
    brand: {
      name: "Naufal Farras — Studio",
    },
  },
  collections: {
    posts: collection({
      label: "Posts",
      slugField: "title",
      path: "src/content/posts/*",
      format: { contentField: "content" },
      entryLayout: "content",
      columns: ["title", "status", "publishedAt"],
      schema: {
        title: fields.slug({
          name: {
            label: "Title",
            validation: { isRequired: true },
          },
          slug: {
            label: "URL slug",
            description: "Used in /blog/<slug>. Keep stable once published.",
          },
        }),
        description: fields.text({
          label: "Excerpt / SEO description",
          multiline: true,
        }),
        status: fields.select({
          label: "Status",
          options: [
            { label: "Draft", value: "draft" },
            { label: "Published", value: "published" },
          ],
          defaultValue: "draft",
        }),
        publishedAt: fields.date({
          label: "Published date",
          defaultValue: { kind: "today" },
        }),
        updatedAt: fields.date({
          label: "Updated date",
        }),
        coverImage: fields.image({
          label: "Cover image",
          directory: "public/images/posts",
          publicPath: "/images/posts/",
        }),
        tags: fields.array(fields.text({ label: "Tag" }), {
          label: "Tags",
          itemLabel: (props) => props.value || "Tag",
        }),
        content: fields.mdx({
          label: "Content",
          options: {
            image: {
              directory: "public/images/posts",
              publicPath: "/images/posts/",
            },
          },
          components: {
            Callout: wrapper({
              label: "Callout",
              schema: {
                type: fields.select({
                  label: "Tone",
                  options: [
                    { label: "Note", value: "note" },
                    { label: "Tip", value: "tip" },
                    { label: "Warning", value: "warning" },
                  ],
                  defaultValue: "note",
                }),
                title: fields.text({ label: "Title (optional)" }),
              },
            }),
            YouTube: block({
              label: "YouTube Embed",
              schema: {
                id: fields.text({
                  label: "YouTube Video ID",
                  description: "The 11-character ID after v= or youtu.be/",
                  validation: { isRequired: true },
                }),
                title: fields.text({
                  label: "Video Title",
                  defaultValue: "Embedded YouTube video",
                }),
              },
            }),
          },
        }),
      },
    }),
  },
});
