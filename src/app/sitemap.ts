import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: "https://rmbg.hellokaton.me/", lastModified: new Date() }];
}
