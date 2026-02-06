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
  title: 'Contact / Apply',
  description: 'Apply to FitFuel or connect directly via WhatsApp.'
};

export default function ContactPage() {
  return (
    <div>
      <Section className="pt-24">
        <ScrollReveal className="space-y-6">
          <Badge>Contact</Badge>
          <h1 className="text-4xl font-semibold uppercase tracking-tight md:text-5xl">{siteConfig.contact.hero.title}</h1>
          <p className="max-w-2xl text-base text-white/70 md:text-lg">{siteConfig.contact.hero.subtitle}</p>
          <Button href={generateWhatsAppLink(siteConfig.messages.apply, siteConfig.contact.whatsapp)}>Apply on WhatsApp</Button>
        </ScrollReveal>
      </Section>

      <Section>
        <ScrollReveal className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
          <LeadForm title="FitFuel application" intentLabel="Contact" subtitle={siteConfig.contact.standardsNote} />
          <div className="space-y-6">
            <Card>
              <h2 className="text-2xl font-semibold uppercase tracking-wide">Hours</h2>
              <p className="mt-3 text-sm text-white/70">{siteConfig.contact.hours}</p>
              <p className="text-sm text-white/70">{siteConfig.contact.location}</p>
            </Card>
            <Card>
              <h2 className="text-2xl font-semibold uppercase tracking-wide">Map placeholder</h2>
              <div className="mt-4 flex h-40 items-center justify-center rounded-xl border border-white/10 bg-forge-950/60">
                <span className="text-xs uppercase tracking-[0.3em] text-white/50">Map embed placeholder</span>
              </div>
            </Card>
          </div>
        </ScrollReveal>
      </Section>
    </div>
  );
}
