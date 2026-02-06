import { Metadata } from 'next';
import { siteConfig } from '@/content/site';
import Section from '@/components/Section';
import Badge from '@/components/Badge';
import OfferCards from '@/components/OfferCards';
import Card from '@/components/Card';
import Button from '@/components/Button';
import TestimonialSlider from '@/components/TestimonialSlider';
import FAQAccordion from '@/components/FAQAccordion';
import LeadForm from '@/components/LeadForm';
import ScrollReveal from '@/components/ScrollReveal';
import { generateWhatsAppLink } from '@/lib/utils';

export const metadata: Metadata = {
  title: 'FitFuel Forge',
  description: 'Premium coaching for disciplined clients. Assessment-led training and execution systems.'
};

export default function ForgePage() {
  return (
    <div>
      <Section className="pt-24">
        <ScrollReveal className="space-y-6">
          <Badge>FitFuel Forge</Badge>
          <h1 className="text-4xl font-semibold uppercase tracking-tight md:text-5xl">{siteConfig.forge.hero.title}</h1>
          <p className="max-w-2xl text-base text-white/70 md:text-lg">{siteConfig.forge.hero.subtitle}</p>
          <div className="flex flex-wrap gap-4">
            <Button href={generateWhatsAppLink(siteConfig.messages.forge, siteConfig.contact.whatsapp)}>Apply on WhatsApp</Button>
            <Button href="/pricing" variant="secondary">
              View pricing
            </Button>
          </div>
        </ScrollReveal>
      </Section>

      <Section>
        <ScrollReveal>
          <OfferCards offers={siteConfig.forge.offers} />
        </ScrollReveal>
      </Section>

      <Section>
        <ScrollReveal className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
          <Card>
            <h2 className="text-2xl font-semibold uppercase tracking-wide">What’s included</h2>
            <ul className="mt-4 space-y-2 text-sm text-white/70">
              {siteConfig.forge.included.map((item) => (
                <li key={item}>• {item}</li>
              ))}
            </ul>
          </Card>
          <Card>
            <h2 className="text-2xl font-semibold uppercase tracking-wide">Standards & commitment</h2>
            <ul className="mt-4 space-y-2 text-sm text-white/70">
              {siteConfig.forge.standards.map((item) => (
                <li key={item}>• {item}</li>
              ))}
            </ul>
          </Card>
        </ScrollReveal>
      </Section>

      <Section>
        <ScrollReveal className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
          <Card>
            <h2 className="text-2xl font-semibold uppercase tracking-wide">{siteConfig.forge.tracking.title}</h2>
            <p className="mt-3 text-sm text-white/70">{siteConfig.forge.tracking.description}</p>
          </Card>
          <TestimonialSlider testimonials={siteConfig.results.testimonials} />
        </ScrollReveal>
      </Section>

      <Section>
        <ScrollReveal className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <h2 className="text-2xl font-semibold uppercase tracking-wide">FAQ</h2>
            <FAQAccordion items={siteConfig.pricing.faq} />
          </div>
          <LeadForm title="Forge application" intentLabel="Forge" />
        </ScrollReveal>
      </Section>
    </div>
  );
}
