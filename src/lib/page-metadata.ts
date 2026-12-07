import type { Metadata } from "next";

const siteName = "SriiiConsulting";

export function pageMetadata(input: {
  title: string;
  description: string;
  path: string;
  image?: string;
}): Metadata {
  const title = `${input.title} | ${siteName}`;
  const image = input.image || "/assets/images/herophoto.png";

  return {
    title: input.title,
    description: input.description,
    alternates: { canonical: input.path },
    openGraph: {
      type: "website",
      title,
      description: input.description,
      url: input.path,
      siteName,
      images: [{ url: image, alt: title }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description: input.description,
      images: [image],
    },
  };
}
