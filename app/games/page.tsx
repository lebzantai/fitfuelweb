import { Metadata } from 'next';
import { siteConfig } from '@/content/site';
import Section from '@/components/Section';
import Badge from '@/components/Badge';
import Card from '@/components/Card';
import Button from '@/components/Button';
import LeadForm from '@/components/LeadForm';
import ScrollReveal from '@/components/ScrollReveal';
import { generateWhatsAppLink } from '@/lib/utils';

export const metadata: Metadata = {
  title: 'FitFuel Games',
  description: 'A premium competitive proving ground for disciplined athletes and partners.'
};

export default function GamesPage() {
  return (
    <div>
      <Section className="pt-24">
        <ScrollReveal className="space-y-6">
          <Badge>FitFuel Games</Badge>
          <h1 className="text-4xl font-semibold uppercase tracking-tight md:text-5xl">{siteConfig.games.hero.title}</h1>
          <p className="max-w-2xl text-base text-white/70 md:text-lg">{siteConfig.games.hero.subtitle}</p>
          <div className="flex flex-wrap gap-4">
            <Button href={generateWhatsAppLink(siteConfig.messages.games, siteConfig.contact.whatsapp)}>Register interest</Button>
            <Button href="/sponsors" variant="secondary">
              Sponsor info
            </Button>
          </div>
        </ScrollReveal>
      </Section>

      <Section>
        <ScrollReveal className="grid gap-8 md:grid-cols-2">
          <Card>
            <h2 className="text-2xl font-semibold uppercase tracking-wide">Purpose</h2>
            <ul className="mt-4 space-y-2 text-sm text-white/70">
              {siteConfig.games.purpose.map((item) => (
                <li key={item}>• {item}</li>
              ))}
            </ul>
          </Card>
          <Card>
            <h2 className="text-2xl font-semibold uppercase tracking-wide">Event format</h2>
            <ul className="mt-4 space-y-2 text-sm text-white/70">
              {siteConfig.games.format.map((item) => (
                <li key={item}>• {item}</li>
              ))}
            </ul>
          </Card>
        </ScrollReveal>
      </Section>

      <Section>
        <ScrollReveal className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
          <Card>
            <h2 className="text-2xl font-semibold uppercase tracking-wide">Partners & sponsors</h2>
            <div className="mt-4 space-y-3">
              {siteConfig.games.sponsors.map((sponsor) => (
                <div key={sponsor.tier} className="rounded-xl border border-white/10 bg-forge-950/60 p-4">
                  <p className="text-sm font-semibold uppercase tracking-wide text-white">{sponsor.tier}</p>
                  <p className="text-sm text-white/70">{sponsor.benefit}</p>
                </div>
              ))}
            </div>
          </Card>
          <Card>
            <h2 className="text-2xl font-semibold uppercase tracking-wide">Volunteer / judge</h2>
            <p className="mt-3 text-sm text-white/70">
              We select disciplined volunteers who can uphold standards. Apply with experience details.
            </p>
            <Button href="/contact" variant="secondary" className="mt-4">
              Volunteer interest
            </Button>
          </Card>
        </ScrollReveal>
      </Section>

      <Section>
        <ScrollReveal className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
          <LeadForm title="Games registration" intentLabel="Games" />
          <Card>
            <h3 className="text-lg font-semibold uppercase tracking-wide">WhatsApp priority</h3>
            <p className="mt-3 text-sm text-white/70">WhatsApp gets the first briefing on dates and divisions.</p>
            <Button href={generateWhatsAppLink(siteConfig.messages.games, siteConfig.contact.whatsapp)} className="mt-4">
              WhatsApp interest
            </Button>
          </Card>
        </ScrollReveal>
      </Section>
    </div>
  );
}
