import Link from 'next/link';
import FitFuelLogo from '@/components/FitFuelLogo';
import MobileDrawer from '@/components/MobileDrawer';
import Button from '@/components/Button';
import { siteConfig } from '@/content/site';
import { generateWhatsAppLink } from '@/lib/utils';

const Navbar = () => {
  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-forge-950/90 backdrop-blur">
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between px-6 py-4">
        <Link href="/" className="flex items-center gap-3">
          <FitFuelLogo />
          <span className="text-sm font-semibold tracking-[0.3em] text-white/80">{siteConfig.brand.wordmark}</span>
        </Link>
        <nav className="hidden items-center gap-6 md:flex">
          {siteConfig.nav.map((item) => (
            <Link key={item.href} href={item.href} className="text-xs uppercase tracking-[0.2em] text-white/70 hover:text-white">
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="hidden md:flex">
          <Button href={generateWhatsAppLink(siteConfig.messages.default, siteConfig.contact.whatsapp)}>Apply / WhatsApp</Button>
        </div>
        <MobileDrawer />
      </div>
    </header>
  );
};

export default Navbar;
