import type { MetadataRoute } from "next"

import { SITE } from "@/lib/site"

export const dynamic = "force-static"

export default function sitemap(): MetadataRoute.Sitemap {
  return ["", "/orcamento/", "/privacidade/"].map((path) => ({ url: `${SITE.url}${path || "/"}`, changeFrequency: "monthly", priority: path ? 0.6 : 1 }))
}
