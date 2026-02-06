import { Metadata } from 'next';
import Section from '@/components/Section';
import Badge from '@/components/Badge';
import Card from '@/components/Card';
import Button from '@/components/Button';
import ScrollReveal from '@/components/ScrollReveal';
import { siteConfig } from '@/content/site';
import { generateWhatsAppLink } from '@/lib/utils';

export const metadata: Metadata = {
  title: 'Sponsors',
  description: 'FitFuel Games sponsorship opportunities and brand activations.'
};

export default function SponsorsPage() {
  return (
    <div>
      <Section className="pt-24">
        <ScrollReveal className="space-y-6">
          <Badge>Sponsors</Badge>
          <h1 className="text-4xl font-semibold uppercase tracking-tight md:text-5xl">Partner with FitFuel Games.</h1>
          <p className="max-w-2xl text-base text-white/70 md:text-lg">
            Premium event activations for brands that align with discipline, performance, and execution.
          </p>
          <Button href={generateWhatsAppLink(siteConfig.messages.games, siteConfig.contact.whatsapp)}>Sponsor interest</Button>
        </ScrollReveal>
      </Section>

      <Section>
        <ScrollReveal className="grid gap-6 md:grid-cols-3">
          {siteConfig.games.sponsors.map((sponsor) => (
            <Card key={sponsor.tier}>
              <h3 className="text-lg font-semibold uppercase tracking-wide text-white">{sponsor.tier}</h3>
              <p className="mt-3 text-sm text-white/70">{sponsor.benefit}</p>
            </Card>
          ))}
        </ScrollReveal>
      </Section>
    </div>
  );
}
