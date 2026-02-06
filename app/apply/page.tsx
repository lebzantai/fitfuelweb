import { Metadata } from 'next';
import { siteConfig } from '@/content/site';
import Section from '@/components/Section';
import Badge from '@/components/Badge';
import Card from '@/components/Card';
import LeadForm from '@/components/LeadForm';
import Button from '@/components/Button';
import ScrollReveal from '@/components/ScrollReveal';
import { generateWhatsAppLink } from '@/lib/utils';

export const metadata: Metadata = {
  title: 'Apply',
  description: 'Dedicated FitFuel application funnel for disciplined clients.'
};

export default function ApplyPage() {
  return (
    <div>
      <Section className="pt-24">
        <ScrollReveal className="space-y-6">
          <Badge>Apply</Badge>
          <h1 className="text-4xl font-semibold uppercase tracking-tight md:text-5xl">Application: FitFuel Forge</h1>
          <p className="max-w-2xl text-base text-white/70 md:text-lg">
            We accept clients who commit to the system, show up on time, and follow direction.
          </p>
          <Button href={generateWhatsAppLink(siteConfig.messages.apply, siteConfig.contact.whatsapp)}>Apply on WhatsApp</Button>
        </ScrollReveal>
      </Section>

      <Section>
        <ScrollReveal className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
          <LeadForm title="Full application" intentLabel="Apply" subtitle="Complete all fields to accelerate approval." />
          <Card>
            <h2 className="text-2xl font-semibold uppercase tracking-wide">Who we reject</h2>
            <ul className="mt-4 space-y-2 text-sm text-white/70">
              <li>• Applicants who miss payments or avoid accountability.</li>
              <li>• Those seeking shortcuts or motivation-only coaching.</li>
              <li>• People unwilling to follow structured programming.</li>
            </ul>
          </Card>
        </ScrollReveal>
      </Section>
    </div>
  );
}
