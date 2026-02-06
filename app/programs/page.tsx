import { Metadata } from 'next';
import Section from '@/components/Section';
import Badge from '@/components/Badge';
import Card from '@/components/Card';
import Button from '@/components/Button';
import ScrollReveal from '@/components/ScrollReveal';
import { generateWhatsAppLink } from '@/lib/utils';
import { siteConfig } from '@/content/site';

export const metadata: Metadata = {
  title: 'Programs',
  description: 'FitFuel Forge programs built for disciplined execution.'
};

export default function ProgramsPage() {
  return (
    <div>
      <Section className="pt-24">
        <ScrollReveal className="space-y-6">
          <Badge>Programs</Badge>
          <h1 className="text-4xl font-semibold uppercase tracking-tight md:text-5xl">Programs built for execution.</h1>
          <p className="max-w-2xl text-base text-white/70 md:text-lg">
            Short-cycle programs for strength, body recomposition, and performance foundations.
          </p>
          <Button href={generateWhatsAppLink(siteConfig.messages.forge, siteConfig.contact.whatsapp)}>Request programs</Button>
        </ScrollReveal>
      </Section>

      <Section>
        <ScrollReveal className="grid gap-6 md:grid-cols-3">
          {['Strength Foundation', 'Body Recomposition', 'Performance Engine'].map((program) => (
            <Card key={program}>
              <h3 className="text-lg font-semibold uppercase tracking-wide text-white">{program}</h3>
              <p className="mt-3 text-sm text-white/70">Structured cycles with progression and accountability checkpoints.</p>
            </Card>
          ))}
        </ScrollReveal>
      </Section>
    </div>
  );
}
