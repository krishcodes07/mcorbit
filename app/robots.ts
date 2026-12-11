import type { MetadataRoute } from "next";
import { SERVER_CONFIG } from "@/lib/server-config";

export default function robots(): MetadataRoute.Robots {
  const base = SERVER_CONFIG.siteUrl.replace(/\/$/, "");

  return {
    rules: {
      userAgent: "*",
      allow: "/",
    },
    sitemap: `${base}/sitemap.xml`,
  };
}
