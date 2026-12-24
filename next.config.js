/** @type {import('next').NextConfig} */
const nextConfig = {
  // Put titles and descriptions in the initial document head for all clients.
  htmlLimitedBots: /.*/,
  experimental: {
    serverActions: { bodySizeLimit: '4mb' },
  },
  eslint: {
    ignoreDuringBuilds: true,
  },
  images: {
    unoptimized: true,
  },
  async redirects() {
    const aliases = {
      fitness: 'fitness',
      'gyms-fitness': 'fitness',
      'real-estate': 'real-estate',
      'real-estate-developers': 'real-estate',
      healthcare: 'healthcare',
      retail: 'retail',
      hospitality: 'hospitality',
      'fashion-tech': 'fashion-tech',
    };
    return Object.entries(aliases).map(([oldSlug, slug]) => ({
      source: `/industries/${oldSlug}`,
      destination: `/industry/${slug}`,
      statusCode: 301,
    }));
  },
}

export default nextConfig
