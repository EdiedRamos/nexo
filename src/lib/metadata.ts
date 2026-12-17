import type { Metadata } from "next";

export function pageMetadata(title: string, description: string, image?: string): Metadata {
  const images = image ? [image] : [];
  return {
    title,
    description,
    openGraph: { type: "website", title, description, images },
    twitter: { card: "summary_large_image", title, description, images },
  };
}
