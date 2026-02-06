import Link from 'next/link';
import FitFuelLogo from '@/components/FitFuelLogo';
import Button from '@/components/Button';
import { siteConfig } from '@/content/site';
import { generateWhatsAppLink } from '@/lib/utils';

const Footer = () => {
  return (
    <footer className="border-t border-white/10 bg-forge-950 py-12">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-10 px-6">
        <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div className="space-y-3">
            <FitFuelLogo />
            <p className="text-sm text-white/60">{siteConfig.brand.description}</p>
          </div>
          <Button href={generateWhatsAppLink(siteConfig.messages.default, siteConfig.contact.whatsapp)}>
            Apply / WhatsApp
          </Button>
        </div>
        <div className="grid gap-6 text-sm text-white/60 md:grid-cols-3">
          <div>
            <h4 className="text-xs uppercase tracking-[0.3em] text-white/80">Contact</h4>
            <p className="mt-3">{siteConfig.contact.location}</p>
            <p>{siteConfig.contact.hours}</p>
            <p>{siteConfig.contact.email}</p>
          </div>
          <div>
            <h4 className="text-xs uppercase tracking-[0.3em] text-white/80">Explore</h4>
            <ul className="mt-3 space-y-2">
              {siteConfig.nav.map((item) => (
                <li key={item.href}>
                  <Link href={item.href}>{item.label}</Link>
                </li>
              ))}
              <li>
                <Link href="/policies">Policies</Link>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="text-xs uppercase tracking-[0.3em] text-white/80">Social</h4>
            <ul className="mt-3 space-y-2">
              <li>
                <a href={siteConfig.socials.instagram}>Instagram</a>
              </li>
              <li>
                <a href={siteConfig.socials.tiktok}>TikTok</a>
              </li>
              <li>
                <a href={siteConfig.socials.youtube}>YouTube</a>
              </li>
            </ul>
          </div>
        </div>
        <p className="text-xs text-white/40">© {new Date().getFullYear()} FitFuel. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
