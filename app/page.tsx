import Link from 'next/link';
import { Metadata } from 'next';
import { siteConfig } from '@/content/site';
import Section from '@/components/Section';
import Button from '@/components/Button';
import Card from '@/components/Card';
import Badge from '@/components/Badge';
import Divider from '@/components/Divider';
import GridBackground from '@/components/GridBackground';
import ScrollReveal from '@/components/ScrollReveal';
import TestimonialSlider from '@/components/TestimonialSlider';
import FAQAccordion from '@/components/FAQAccordion';
import PricingTable from '@/components/PricingTable';
import LeadForm from '@/components/LeadForm';
import { generateWhatsAppLink } from '@/lib/utils';

export const metadata: Metadata = {
  title: 'FitFuel Hub',
  description: 'FitFuel Hub is the discipline-first ecosystem for training, apparel, and competitive events.'
};

export default function HomePage() {
  return (
    <div className="relative overflow-hidden">
      <GridBackground />
      <Section className="pt-24">
        <ScrollReveal>
          <div className="grid items-center gap-10 lg:grid-cols-[1.2fr_0.8fr]">
            <div className="space-y-6">
              <Badge>FitFuel Hub</Badge>
              <h1 className="text-4xl font-semibold uppercase tracking-tight md:text-5xl">
                {siteConfig.home.hero.title}
              </h1>
              <p className="max-w-xl text-base text-white/70 md:text-lg">{siteConfig.home.hero.subtitle}</p>
              <div className="flex flex-wrap gap-4">
                <Button href={generateWhatsAppLink(siteConfig.messages.default, siteConfig.contact.whatsapp)}>
                  {siteConfig.home.hero.primaryCta}
                </Button>
                <Button href="/pricing" variant="secondary">
                  {siteConfig.home.hero.secondaryCta}
                </Button>
              </div>
              <div className="flex flex-wrap gap-4 text-xs uppercase tracking-[0.2em] text-white/60">
                {siteConfig.home.trust.map((item) => (
                  <span key={item}>{item}</span>
                ))}
              </div>
            </div>
            <Card className="space-y-4">
              <h3 className="text-lg font-semibold uppercase tracking-wide text-white">Lead capture</h3>
              <p className="text-sm text-white/70">
                Short application to verify commitment. We reply to serious applicants first.
              </p>
              <LeadForm title="Quick Apply" intentLabel="Home" />
            </Card>
          </div>
        </ScrollReveal>
      </Section>

      <Section>
        <ScrollReveal className="space-y-10">
          <div>
            <h2 className="text-2xl font-semibold uppercase tracking-wide">{siteConfig.home.forge.title}</h2>
            <ul className="mt-4 space-y-3 text-sm text-white/70">
              {siteConfig.home.forge.bullets.map((item) => (
                <li key={item}>• {item}</li>
              ))}
            </ul>
          </div>
          <Divider />
          <div className="grid gap-6 md:grid-cols-3">
            {siteConfig.home.paths.map((path) => (
              <Card key={path.title} className="flex flex-col">
                <h3 className="text-lg font-semibold uppercase tracking-wide text-white">{path.title}</h3>
                <p className="mt-3 text-sm text-white/70">{path.description}</p>
                <Button href={path.href} variant="secondary" className="mt-6 w-full">
                  Explore
                </Button>
              </Card>
            ))}
          </div>
        </ScrollReveal>
      </Section>

      <Section>
        <ScrollReveal className="grid gap-10 md:grid-cols-[1fr_1fr]">
          <Card>
            <h3 className="text-lg font-semibold uppercase tracking-wide text-white">{siteConfig.home.standards.title}</h3>
            <p className="mt-3 text-sm text-white/70">{siteConfig.home.standards.description}</p>
          </Card>
          <Card>
            <h3 className="text-lg font-semibold uppercase tracking-wide text-white">How it works</h3>
            <div className="mt-4 flex flex-wrap gap-3">
              {siteConfig.home.howItWorks.map((step, index) => (
                <Badge key={step}>
                  {index + 1}. {step}
                </Badge>
              ))}
            </div>
          </Card>
        </ScrollReveal>
      </Section>

      <Section>
        <ScrollReveal className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="space-y-6">
            <h2 className="text-2xl font-semibold uppercase tracking-wide">Results preview</h2>
            <TestimonialSlider testimonials={siteConfig.results.testimonials} />
            <Button href="/results" variant="secondary">
              View full results
            </Button>
          </div>
          <div className="space-y-6">
            <h2 className="text-2xl font-semibold uppercase tracking-wide">Pricing snapshot</h2>
            <PricingTable tiers={siteConfig.pricing.tiers} />
          </div>
        </ScrollReveal>
      </Section>

      <Section>
        <ScrollReveal className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <h2 className="text-2xl font-semibold uppercase tracking-wide">FAQ</h2>
            <FAQAccordion items={siteConfig.faqs.slice(0, 6)} />
          </div>
          <Card className="space-y-4">
            <h3 className="text-lg font-semibold uppercase tracking-wide">Apply now</h3>
            <p className="text-sm text-white/70">FitFuel is selective. If you are ready, start the process.</p>
            <Button href={generateWhatsAppLink(siteConfig.messages.apply, siteConfig.contact.whatsapp)} className="w-full">
              Apply on WhatsApp
            </Button>
            <Link href="/apply" className="text-xs uppercase tracking-[0.3em] text-white/60">
              Or complete the full application
            </Link>
          </Card>
        </ScrollReveal>
      </Section>
    </div>
  );
}
