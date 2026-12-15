
import type { MetadataRoute } from "next";

const SITE_URL = "https://www.genezlearnings.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const publicPages = [
    "/",
    "/programs",
    "/programs/cdm",
    "/programs/genome-analyst",
    "/programs/medical-coding",
    "/contact",
  ];

  return publicPages.map((path) => ({
    url: `${SITE_URL}${path}`,
  }));
}
