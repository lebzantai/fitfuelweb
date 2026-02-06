import { Metadata } from 'next';
import { siteConfig } from '@/content/site';
import Section from '@/components/Section';
import Badge from '@/components/Badge';
import FAQAccordion from '@/components/FAQAccordion';
import ScrollReveal from '@/components/ScrollReveal';

export const metadata: Metadata = {
  title: 'FAQ',
  description: 'Answers to common FitFuel questions.'
};

export default function FAQPage() {
  return (
    <div>
      <Section className="pt-24">
        <ScrollReveal className="space-y-6">
          <Badge>FAQ</Badge>
          <h1 className="text-4xl font-semibold uppercase tracking-tight md:text-5xl">Direct answers. Clear standards.</h1>
          <p className="max-w-2xl text-base text-white/70 md:text-lg">Everything you need before applying.</p>
        </ScrollReveal>
      </Section>
      <Section>
        <ScrollReveal>
          <FAQAccordion items={siteConfig.faqs} />
        </ScrollReveal>
      </Section>
    </div>
  );
}
