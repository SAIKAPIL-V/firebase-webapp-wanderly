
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
      { hostname: 'assets.hyatt.com' },
      { hostname: 'media.belmond.com' },
      { hostname: 'cdn.tatlerasia.com' },
      { hostname: 'bellagio.mgmresorts.com' },
      { hostname: 'media.cntraveler.com' },
      { hostname: 'dynamic-media-cdn.tripadvisor.com' },
      { hostname: 'media-cdn.tripadvisor.com' },
      { hostname: 'cf.bstatic.com' },
      { hostname: 'www.mansfieldmtbuller.com.au' },
      { hostname: 'www.thesuitelife.com.hk' },
      { hostname: 'cdn.prod.website-files.com' },
      { hostname: 'images.trvl-media.com' },
      { hostname: 'www.greavesindia.co.uk' },
      { hostname: 'www.americanexpress.com' },
      { hostname: 'lh3.googleusercontent.com' },
      { hostname: 'www.shadowsofafrica.com' },
      { hostname: 'pix10.agoda.net' },
      { hostname: 'm.ahstatic.com' },
      { hostname: 'offloadmedia.feverup.com' },
      { hostname: 'images.squarespace-cdn.com' },
      { hostname: 'assets.venuecrew.com' },
      { hostname: 'www.visitdubai.com' },
      { hostname: 'www.katikies.com' },
      { hostname: 'cache.marriott.com' },
      { hostname: 'www.marinabaysands.com' },
      { hostname: 'www.tajhotels.com' },
      { hostname: 'www.incredibleservices.in' },
      { hostname: 'img.veenaworld.com' },
      { hostname: 'www.karnatakatourism.org' },
      { hostname: 'www.itchotels.com' },
      { hostname: 'assets.cntraveller.in' },
      { hostname: 'kashiyatra.in' },
      { hostname: 'www.keralaholidays.com' },
      { hostname: 'www.theindianwire.com' },
      { hostname: 'static.toiimg.com' },
      { hostname: 'www.tajmahal.gov.in' },
      { hostname: 'www.enjoyrome.com' },
      { hostname: 'image.kesari.in' },
      { hostname: 'www.oyorooms.com' },
      { hostname: 'www.fourseasons.com' },
      { hostname: 'www.roccofortehotels.com' },
      { hostname: 'www.discoverkyoto.com' },
      { hostname: 'www.oberoihotels.com' },
      { hostname: 'www.themulia.com' },
      { hostname: 'www.theplazany.com' },
      { hostname: 'www.thesavoylondon.com' },
      { hostname: '**.com' },
      { hostname: '**.in' },
      { hostname: '**.org' },
      { hostname: '**.net' },
      { hostname: '**.co.uk' },
      { hostname: '**.io' }
    ],
  },
  devIndicators: {
    allowedDevOrigins: [
        "https://6000-firebase-studio-1761293108447.cluster-m7dwy2bmizezqukxkuxd55k5ka.cloudworkstations.dev"
    ]
  }
};

export default nextConfig;
