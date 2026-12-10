import type { MetadataRoute } from "next";
import { isRelease } from "@/lib/release";

// Baked at build time from APP_VERSION: only a release image is open to crawlers.
export default function robots(): MetadataRoute.Robots {
  return isRelease() ? { rules: { userAgent: "*", allow: "/" } } : { rules: { userAgent: "*", disallow: "/" } };
}
