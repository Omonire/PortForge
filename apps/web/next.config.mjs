/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  async rewrites() {
    // On Vercel, /api is proxied by vercel.json rewrites; locally, proxy to the dev API.
    if (process.env.VERCEL) return [];
    const api = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:4000";
    return [{ source: "/api/:path*", destination: `${api}/api/:path*` }, { source: "/preview/:path*", destination: `${api}/preview/:path*` }];
  },
};
export default nextConfig;
