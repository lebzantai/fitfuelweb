import { Metadata } from 'next';
import { siteConfig } from '@/content/site';
import Section from '@/components/Section';
import Badge from '@/components/Badge';
import Card from '@/components/Card';
import Button from '@/components/Button';
import ScrollReveal from '@/components/ScrollReveal';
import { generateWhatsAppLink } from '@/lib/utils';

export const metadata: Metadata = {
  title: 'About FitFuel',
  description: 'FitFuel is a discipline-first training forge built for execution and results.'
};

export default function AboutPage() {
  return (
    <div>
      <Section className="pt-24">
        <ScrollReveal className="space-y-6">
          <Badge>About</Badge>
          <h1 className="text-4xl font-semibold uppercase tracking-tight md:text-5xl">{siteConfig.about.hero.title}</h1>
          <p className="max-w-2xl text-base text-white/70 md:text-lg">{siteConfig.about.hero.subtitle}</p>
          <Button href={generateWhatsAppLink(siteConfig.messages.apply, siteConfig.contact.whatsapp)}>Apply now</Button>
        </ScrollReveal>
      </Section>

      <Section>
        <ScrollReveal className="grid gap-8 md:grid-cols-2">
          <Card>
            <h2 className="text-2xl font-semibold uppercase tracking-wide">The Forge philosophy</h2>
            <ul className="mt-4 space-y-2 text-sm text-white/70">
              {siteConfig.about.philosophy.map((item) => (
                <li key={item}>• {item}</li>
              ))}
            </ul>
          </Card>
          <Card>
            <h2 className="text-2xl font-semibold uppercase tracking-wide">Founder / Coach</h2>
            <p className="mt-3 text-sm text-white/70">
              FitFuel is led by a founder-coach who prioritizes standards, execution, and measurable outcomes. Identity is
              secondary to the system.
            </p>
          </Card>
        </ScrollReveal>
      </Section>

      <Section>
        <ScrollReveal>
          <Card>
            <h2 className="text-2xl font-semibold uppercase tracking-wide">Values</h2>
            <div className="mt-4 flex flex-wrap gap-3">
              {siteConfig.about.values.map((value) => (
                <Badge key={value}>{value}</Badge>
              ))}
            </div>
          </Card>
        </ScrollReveal>
      </Section>
    </div>
  );
}
