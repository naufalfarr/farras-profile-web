const buildConfig = () => {
  const name = process.env.NEXT_PUBLIC_BLOG_DISPLAY_NAME || "Naufal Farras";
  const copyright =
    process.env.NEXT_PUBLIC_BLOG_COPYRIGHT || "Naufal Farras Trikusuma";
  const defaultTitle =
    process.env.NEXT_DEFAULT_METADATA_DEFAULT_TITLE || "Naufal Farras";
  const defaultDescription =
    process.env.NEXT_PUBLIC_BLOG_DESCRIPTION ||
    "Backend engineering, digital identity systems, cloud infrastructure, and technical writing by Naufal Farras.";

  return {
    baseUrl: process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:8080",
    blog: {
      name,
      copyright,
      metadata: {
        title: {
          absolute: defaultTitle,
          default: defaultTitle,
          template: `%s | ${defaultTitle}`,
        },
        description: defaultDescription,
      },
    },
    ogImageSecret:
      process.env.OG_IMAGE_SECRET ||
      "secret_used_for_signing_and_verifying_the_og_image_url",
  };
};

export const config = buildConfig();
