/** @type {import('next').NextConfig} */
const nextConfig = {
  async rewrites() {
    return [
      {
        source: '/api/predict',
        destination: 'http://localhost:800/predict',
      },
    ];
  },
};

export default nextConfig;