'use client';

import { useState } from 'react';
import Link from 'next/link';
import { siteConfig } from '@/content/site';
import Button from '@/components/Button';
import FitFuelLogo from '@/components/FitFuelLogo';
import { cn, generateWhatsAppLink } from '@/lib/utils';

const MobileDrawer = () => {
  const [open, setOpen] = useState(false);
  const toggle = () => setOpen((prev) => !prev);

  return (
    <div className="md:hidden">
      <button
        onClick={toggle}
        className="inline-flex items-center justify-center rounded-full border border-white/15 px-3 py-2 text-xs uppercase tracking-widest text-white/80"
        aria-expanded={open}
        aria-controls="mobile-menu"
      >
        Menu
      </button>
      <div
        id="mobile-menu"
        className={cn(
          'fixed inset-0 z-40 bg-black/70 transition-opacity',
          open ? 'opacity-100' : 'pointer-events-none opacity-0'
        )}
        onClick={toggle}
        aria-hidden={!open}
      />
      <div
        className={cn(
          'fixed right-0 top-0 z-50 h-full w-72 bg-forge-900 px-6 py-8 transition-transform',
          open ? 'translate-x-0' : 'translate-x-full'
        )}
      >
        <div className="flex items-center justify-between">
          <FitFuelLogo className="h-8" />
          <button onClick={toggle} className="text-xs uppercase tracking-widest text-white/60">
            Close
          </button>
        </div>
        <nav className="mt-8 flex flex-col gap-4">
          {siteConfig.nav.map((item) => (
            <Link key={item.href} href={item.href} className="text-sm text-white/80" onClick={toggle}>
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="mt-8">
          <Button
            href={generateWhatsAppLink(siteConfig.messages.default, siteConfig.contact.whatsapp)}
            className="w-full"
          >
            Apply / WhatsApp
          </Button>
        </div>
      </div>
    </div>
  );
};

export default MobileDrawer;
