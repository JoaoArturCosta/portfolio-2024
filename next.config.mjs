/** @type {import('next').NextConfig} */
const nextConfig = {
  devIndicators: false,
  async redirects() {
    return [
      { source: "/projects", destination: "/#work", permanent: true },
      { source: "/portfolio", destination: "/#work", permanent: true },
      { source: "/resume", destination: "/#experience", permanent: true },
      { source: "/contact", destination: "/#contact", permanent: true },
    ];
  },
};

export default nextConfig;
