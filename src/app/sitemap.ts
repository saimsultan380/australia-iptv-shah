import type { MetadataRoute } from "next";
import { canonicalUrl, INDEXABLE_ROUTES, isPreviewEnvironment } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  if (isPreviewEnvironment()) return [];

  return INDEXABLE_ROUTES.map(({ href, lastModified }) => ({
    url: canonicalUrl(href),
    lastModified,
  }));
}
