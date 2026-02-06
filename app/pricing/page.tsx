import { Metadata } from 'next';
import { siteConfig } from '@/content/site';
import Section from '@/components/Section';
import Badge from '@/components/Badge';
import PricingTable from '@/components/PricingTable';
import Card from '@/components/Card';
import Button from '@/components/Button';
import FAQAccordion from '@/components/FAQAccordion';
import ScrollReveal from '@/components/ScrollReveal';
import { generateWhatsAppLink } from '@/lib/utils';

export const metadata: Metadata = {
  title: 'Pricing',
  description: 'Clear FitFuel pricing tiers with standards and expectations.'
};

export default function PricingPage() {
  return (
    <div>
      <Section className="pt-24">
        <ScrollReveal className="space-y-6">
          <Badge>Pricing</Badge>
          <h1 className="text-4xl font-semibold uppercase tracking-tight md:text-5xl">Make the decision clean.</h1>
          <p className="max-w-2xl text-base text-white/70 md:text-lg">Premium coaching tiers with clear standards and commitment.</p>
          <Button href={generateWhatsAppLink(siteConfig.messages.apply, siteConfig.contact.whatsapp)}>Apply on WhatsApp</Button>
        </ScrollReveal>
      </Section>

      <Section>
        <ScrollReveal>
          <PricingTable tiers={siteConfig.pricing.tiers} />
        </ScrollReveal>
      </Section>

      <Section>
        <ScrollReveal className="grid gap-6 md:grid-cols-2">
          <Card>
            <h2 className="text-2xl font-semibold uppercase tracking-wide">Add-ons</h2>
            <ul className="mt-4 space-y-2 text-sm text-white/70">
              {siteConfig.pricing.addOns.map((item) => (
                <li key={item}>• {item}</li>
              ))}
            </ul>
          </Card>
          <Card>
            <h2 className="text-2xl font-semibold uppercase tracking-wide">Commitment expectations</h2>
            <ul className="mt-4 space-y-2 text-sm text-white/70">
              <li>• Consistent weekly attendance.</li>
              <li>• Clear communication and punctuality.</li>
              <li>• Reliable monthly payments.</li>
              <li>• Respect for coaching direction.</li>
            </ul>
          </Card>
        </ScrollReveal>
      </Section>

      <Section>
        <ScrollReveal className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <h2 className="text-2xl font-semibold uppercase tracking-wide">Pricing FAQ</h2>
            <FAQAccordion items={siteConfig.pricing.faq} />
          </div>
          <Card>
            <h3 className="text-lg font-semibold uppercase tracking-wide">Proof of income note</h3>
            <p className="mt-3 text-sm text-white/70">
              We occasionally request proof of income as a respectful step to confirm long-term commitment. It keeps scheduling
              stable for every client.
            </p>
          </Card>
        </ScrollReveal>
      </Section>
    </div>
  );
}
