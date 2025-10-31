
import type {NextConfig} from 'next';

const nextConfig: NextConfig = {
  /* config options here */
  typescript: {
    ignoreBuildErrors: true,
  },
  eslint: {
    ignoreDuringBuilds: true,
  },
  images: {
    remotePatterns: [
      { hostname: 'placehold.co' },
      { hostname: 'images.unsplash.com' },
      { hostname: 'picsum.photos' },
      { hostname: 'img.freepik.com' },
      { hostname: 'pix10.agoda.net' },
      { hostname: '**.com' },
      { hostname: '**.in' },
      { hostname: '**.org' },
      { hostname: '**.au' },
      { hostname: '**.hk' },
      { hostname: '**.uk' },
      { hostname: '**.dev' },
      { hostname: 'd3e1m60cq1m76d.cloudfront.net' },
      { hostname: 'image-tc.galaxy.tf' },
      { hostname: "cf.bstatic.com" },
      { hostname: "cbey.yale.edu" },
    ],
  },
  devIndicators: {
    allowedDevOrigins: [
        "https://6000-firebase-studio-1761293108447.cluster-m7dwy2bmizezqukxkuxd55k5ka.cloudworkstations.dev"
    ]
  }
};

export default nextConfig;
