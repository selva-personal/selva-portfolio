import type { MetadataRoute } from "next";
import { absolute } from "@/lib/site";

/** One page, so one entry. The date is the day the site was built. */
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: absolute("/"),
      lastModified: new Date(),
      images: [absolute("/opengraph-image.jpg")],
    },
  ];
}
