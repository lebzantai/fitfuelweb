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
  title: 'FitFuel Threads',
  description: 'Premium training apparel built for durability and discipline.'
};

export default function ThreadsPage() {
  return (
    <div>
      <Section className="pt-24">
        <ScrollReveal className="space-y-6">
          <Badge>FitFuel Threads</Badge>
          <h1 className="text-4xl font-semibold uppercase tracking-tight md:text-5xl">{siteConfig.threads.hero.title}</h1>
          <p className="max-w-2xl text-base text-white/70 md:text-lg">{siteConfig.threads.hero.subtitle}</p>
          <div className="flex flex-wrap gap-4">
            <Button href={generateWhatsAppLink(siteConfig.messages.threads, siteConfig.contact.whatsapp)}>Join waitlist</Button>
            <Button href="/contact" variant="secondary">
              Contact
            </Button>
          </div>
        </ScrollReveal>
      </Section>

      <Section>
        <ScrollReveal className="grid gap-6 md:grid-cols-3">
          {siteConfig.threads.categories.map((category) => (
            <Card key={category}>
              <h3 className="text-lg font-semibold uppercase tracking-wide text-white">{category}</h3>
              <p className="mt-3 text-sm text-white/70">Drop-ready essentials built for relentless sessions.</p>
            </Card>
          ))}
        </ScrollReveal>
      </Section>

      <Section>
        <ScrollReveal className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
          <Card>
            <h2 className="text-2xl font-semibold uppercase tracking-wide">{siteConfig.threads.drops.title}</h2>
            <p className="mt-3 text-sm text-white/70">{siteConfig.threads.drops.description}</p>
            <div className="mt-4 flex flex-wrap gap-2">
              {siteConfig.threads.sizeGuide.map((item) => (
                <Badge key={item}>{item}</Badge>
              ))}
            </div>
          </Card>
          <Card>
            <h2 className="text-2xl font-semibold uppercase tracking-wide">Care + durability</h2>
            <ul className="mt-4 space-y-2 text-sm text-white/70">
              {siteConfig.threads.care.map((item) => (
                <li key={item}>• {item}</li>
              ))}
            </ul>
          </Card>
        </ScrollReveal>
      </Section>

      <Section>
        <ScrollReveal className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
          <LeadForm title="Threads waitlist" intentLabel="Threads" />
          <Card>
            <h3 className="text-lg font-semibold uppercase tracking-wide">WhatsApp priority</h3>
            <p className="mt-3 text-sm text-white/70">
              WhatsApp gets first notice for drops, sizing, and preorder windows.
            </p>
            <Button href={generateWhatsAppLink(siteConfig.messages.threads, siteConfig.contact.whatsapp)} className="mt-4">
              WhatsApp waitlist
            </Button>
          </Card>
        </ScrollReveal>
      </Section>
    </div>
  );
}
