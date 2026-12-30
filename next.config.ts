import type { NextConfig } from "next"

const nextConfig: NextConfig = {
  // The menu used to be at /shop, so old links still work.
  redirects: () => [
    { source: "/shop", destination: "/menu", permanent: false },
    { source: "/shop/:id", destination: "/menu/:id", permanent: false },
  ],
}

export default nextConfig
