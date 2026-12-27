import type { MetadataRoute } from "next";
import { profile } from "@/content/profile";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: `${profile.url}/`,
      lastModified: new Date(),
      images: [`${profile.url}/images/portrait-about.webp`, `${profile.url}/images/portrait-contact.webp`],
    },
  ];
}
