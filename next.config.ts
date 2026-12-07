import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Until a home page exists, send the bare domain to the sales page.
  // Temporary (307) so it can be replaced later without SEO baggage.
  async redirects() {
    return [{ source: "/", destination: "/comeback", permanent: false }];
  },
};

export default nextConfig;
