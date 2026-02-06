import { Metadata } from 'next';
import { siteConfig } from '@/content/site';
import Section from '@/components/Section';
import Badge from '@/components/Badge';
import Card from '@/components/Card';
import ScrollReveal from '@/components/ScrollReveal';

export const metadata: Metadata = {
  title: 'Policies',
  description: 'FitFuel policies for terms, privacy, payments, conduct, and commitment.'
};

export default function PoliciesPage() {
  return (
    <div>
      <Section className="pt-24">
        <ScrollReveal className="space-y-6">
          <Badge>Policies</Badge>
          <h1 className="text-4xl font-semibold uppercase tracking-tight md:text-5xl">Professional standards in writing.</h1>
          <p className="max-w-2xl text-base text-white/70 md:text-lg">
            Clear terms, payment expectations, and conduct guidelines for disciplined execution.
          </p>
        </ScrollReveal>
      </Section>

      <Section>
        <ScrollReveal className="grid gap-6">
          {siteConfig.policies.sections.map((section) => (
            <Card key={section.title}>
              <h2 className="text-2xl font-semibold uppercase tracking-wide">{section.title}</h2>
              <ul className="mt-4 space-y-2 text-sm text-white/70">
                {section.items.map((item) => (
                  <li key={item}>• {item}</li>
                ))}
              </ul>
            </Card>
          ))}
        </ScrollReveal>
      </Section>
    </div>
  );
}
