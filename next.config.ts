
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
      { hostname: 'cdn.britannica.com' },
      { hostname: 'encrypted-tbn0.gstatic.com' },
      { hostname: 'd3e1m60cq1m76d.cloudfront.net' },
      { hostname: 'image-tc.galaxy.tf' },
      { hostname: 'photos.mandarinoriental.com' },
      { hostname: 'www.hospitalitynet.org' },
      { hostname: 'www.enchantmentresort.com' },
      { hostname: 'www.theplazany.com' },
      { hostname: 'www.travelandleisure.com' },
      { hostname: 'assets.hyatt.com' },
      { hostname: 'media.belmond.com' },
      { hostname: 'www.thesuitelife.com.hk' },
      { hostname: 'cdn.tatlerasia.com' },
      { hostname: 'www.kiwicollection.com' },
      { hostname: 'bellagio.mgmresorts.com' },
      { hostname: 'media.cntraveler.com' },
      { hostname: 'dynamic-media-cdn.tripadvisor.com' },
      { hostname: 'media-cdn.tripadvisor.com' },
      { hostname: 'cf.bstatic.com' },
      { hostname: 'www.ahstatic.com' },
      { hostname: '**.com' },
      { hostname: '**.in' },
      { hostname: '**.org' },
    ],
  },
  devIndicators: {
    allowedDevOrigins: [
        "https://6000-firebase-studio-1761293108447.cluster-m7dwy2bmizezqukxkuxd55k5ka.cloudworkstations.dev"
    ]
  }
};

export default nextConfig;

    

    

