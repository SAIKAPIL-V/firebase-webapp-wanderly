import Link from 'next/link';
import { WanderlyIcon } from './icons';

const footerLinks = [
  {
    title: 'Company',
    links: [
      { href: '/about', label: 'About Us' },
      { href: '/contact', label: 'Contact' },
      { href: '#', label: 'Careers' },
      { href: '#', label: 'Press' },
    ],
  },
  {
    title: 'Explore',
    links: [
      { href: '/search', label: 'Tours' },
      { href: '/hotels', label: 'Hotels' },
      { href: '/packages', label: 'Packages' },
      { href: '#', label: 'Destinations' },
    ],
  },
  {
    title: 'Legal',
    links: [
      { href: '#', label: 'Terms of Service' },
      { href: '#',label: 'Privacy Policy' },
      { href: '#', label: 'Cookie Policy' },
    ],
  },
];

const SocialIcon = ({ children }: { children: React.ReactNode }) => (
  <a href="#" className="text-muted-foreground hover:text-primary">
    {children}
  </a>
);

export function Footer() {
  return (
    <footer className="bg-secondary/50 border-t">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-5 gap-8">
          <div className="md:col-span-2">
            <Link
              href="/"
              className="flex items-center gap-2 text-xl font-bold font-headline"
            >
              <WanderlyIcon className="h-7 w-7 text-primary" />
              <span>Wanderly</span>
            </Link>
            <p className="mt-4 text-muted-foreground max-w-xs">
              Your gateway to unforgettable travel experiences.
            </p>
            <div className="mt-6 flex space-x-4">
              <SocialIcon>
                <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24"><path d="M22.46,6C21.69,6.35 20.86,6.58 20,6.69C20.88,6.16 21.56,5.32 21.88,4.31C21.05,4.81 20.13,5.16 19.16,5.36C18.37,4.5 17.26,4 16,4C13.65,4 11.73,5.92 11.73,8.29C11.73,8.63 11.77,8.96 11.84,9.27C8.28,9.09 5.11,7.38 3,4.79C2.63,5.42 2.42,6.16 2.42,6.94C2.42,8.43 3.17,9.75 4.33,10.5C3.62,10.5 2.96,10.3 2.38,10C2.38,10 2.38,10 2.38,10.03C2.38,12.11 3.86,13.85 5.82,14.24C5.46,14.34 5.08,14.39 4.69,14.39C4.42,14.39 4.15,14.36 3.89,14.31C4.43,16 6,17.26 7.89,17.29C6.43,18.45 4.58,19.13 2.56,19.13C2.22,19.13 1.88,19.11 1.54,19.07C3.44,20.29 5.7,21 8.12,21C16,21 20.33,14.46 20.33,8.79C20.33,8.6 20.33,8.42 20.32,8.23C21.16,7.63 21.88,6.87 22.46,6Z" /></svg>
              </SocialIcon>
              <SocialIcon>
                 <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24"><path d="M12,2A10,10 0 0,0 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10,10 0 0,0 12,2M12,4A8,8 0 0,1 20,12A8,8 0 0,1 12,20A8,8 0 0,1 4,12A8,8 0 0,1 12,4M12,9A3,3 0 0,0 9,12A3,3 0 0,0 12,15A3,3 0 0,0 15,12A3,3 0 0,0 12,9M16.5,7.5A1,1 0 0,0 15.5,8.5A1,1 0 0,0 16.5,9.5A1,1 0 0,0 17.5,8.5A1,1 0 0,0 16.5,7.5Z" /></svg>
              </SocialIcon>
              <SocialIcon>
                <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24"><path d="M19,3H5A2,2 0 0,0 3,5V19A2,2 0 0,0 5,21H19A2,2 0 0,0 21,19V5A2,2 0 0,0 19,3M19,5V19H5V5H19M7,7V9H9V7H7M11,7V9H13V7H11M15,7V9H17V7H15M7,11V13H9V11H7Z" /></svg>
              </SocialIcon>
            </div>
          </div>
          {footerLinks.map((section) => (
            <div key={section.title}>
              <h3 className="text-sm font-semibold text-foreground uppercase tracking-wider">
                {section.title}
              </h3>
              <ul className="mt-4 space-y-2">
                {section.links.map((link) => (
                  <li key={`${link.href}-${link.label}`}>
                    <Link
                      href={link.href}
                      className="text-base text-muted-foreground hover:text-primary"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-8 border-t border-border pt-8 text-center text-sm text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} Wanderly, Inc. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
