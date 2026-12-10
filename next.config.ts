import type { NextConfig } from "next";
import { isRelease } from "./lib/release";

// Static security headers. The CSP (nonce-based) comes with the real site, not the base.
// TLS is terminated upstream (nginx, Cloudflare): HSTS is ignored over plain HTTP.
const securityHeaders = [
  // Anything that is not a release build (preprod, dev images) stays out of search engines.
  ...(isRelease() ? [] : [{ key: "X-Robots-Tag", value: "noindex, nofollow" }]),
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), interest-cohort=()" },
];

const nextConfig: NextConfig = {
  // Small image started by `node server.js`; public/ and .next/static are copied by the Dockerfile.
  output: "standalone",
  poweredByHeader: false,
  reactStrictMode: true,
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
};

export default nextConfig;
