import './globals.css';
import './mobile.css';
import Link from 'next/link';
import { site } from '@/lib/config';

export const metadata = {
  metadataBase: new URL(site.url),
  title: { default: site.name, template: `%s | ${site.name}` },
  description: site.description,
  icons: {
    icon: [{ url: '/icon.svg', type: 'image/svg+xml' }],
    shortcut: '/icon.svg',
    apple: '/icon.svg'
  },
  openGraph: { title: site.name, description: site.description, type: 'website', url: site.url, siteName: site.name },
  twitter: { card: 'summary', title: site.name, description: site.description },
  robots: { index: true, follow: true },
  verification: {
    google: 'jofjI846k09NoUuJSxJhukAE5lFXNgHzFxf58rlb4z4'
  }
};

export default function RootLayout({children}:{children:React.ReactNode}){
  return <html lang="en"><body>
    <header className="nav"><div className="shell navin"><Link className="brand" href="/">Visibility<span>OS</span></Link><nav className="navlinks" aria-label="Primary navigation"><Link href="/observatory">Observatory</Link><Link href="/methodology">Methodology</Link><Link href="/timeline">Timeline</Link><Link href="/topics">Topics</Link><Link href="/evidence">Evidence</Link><Link href="/research">Research</Link><Link href="/about">About</Link><Link href="/search">Search</Link></nav></div></header>
    {children}
    <footer className="footer"><div className="shell">Visibility OS is a living, evidence-backed measurement and research system for AI discovery. Facts, interpretation and uncertainty are kept separate. <Link href="/about">About</Link> · <Link href="/people/neel-sen">Neel Sen</Link><nav aria-label="Legal and integration information" style={{display:"flex", flexWrap:"wrap", gap:"8px 18px", marginTop:"16px"}}><Link href="/integrations/google">Google integration</Link><Link href="/privacy-policy">Privacy policy</Link><Link href="/terms-of-service">Terms of service</Link></nav></div></footer>
  </body></html>
}
