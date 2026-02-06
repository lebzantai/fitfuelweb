import { Metadata } from 'next';
import { siteConfig } from '@/content/site';
import Section from '@/components/Section';
import Badge from '@/components/Badge';
import Card from '@/components/Card';
import Button from '@/components/Button';
import TestimonialSlider from '@/components/TestimonialSlider';
import ScrollReveal from '@/components/ScrollReveal';
import { generateWhatsAppLink } from '@/lib/utils';

export const metadata: Metadata = {
  title: 'Results',
  description: 'Proof-driven results and client testimonials from FitFuel.'
};

export default function ResultsPage() {
  return (
    <div>
      <Section className="pt-24">
        <ScrollReveal className="space-y-6">
          <Badge>Results</Badge>
          <h1 className="text-4xl font-semibold uppercase tracking-tight md:text-5xl">{siteConfig.results.hero.title}</h1>
          <p className="max-w-2xl text-base text-white/70 md:text-lg">{siteConfig.results.hero.subtitle}</p>
          <Button href={generateWhatsAppLink(siteConfig.messages.apply, siteConfig.contact.whatsapp)}>Apply now</Button>
        </ScrollReveal>
      </Section>

      <Section>
        <ScrollReveal className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="space-y-6">
            <h2 className="text-2xl font-semibold uppercase tracking-wide">Testimonials</h2>
            <div className="grid gap-4 md:grid-cols-2">
              {siteConfig.results.testimonials.map((testimonial) => (
                <Card key={testimonial.name}>
                  <p className="text-sm text-white/70">“{testimonial.quote}”</p>
                  <p className="mt-4 text-xs uppercase tracking-[0.3em] text-white/50">
                    {testimonial.name} · {testimonial.role}
                  </p>
                </Card>
              ))}
            </div>
          </div>
          <TestimonialSlider testimonials={siteConfig.results.testimonials} />
        </ScrollReveal>
      </Section>

      <Section>
        <ScrollReveal className="grid gap-6 md:grid-cols-3">
          {['Transformation placeholders', 'Progress grid', 'Performance markers'].map((item) => (
            <Card key={item} className="flex h-48 items-center justify-center bg-gradient-to-br from-forge-900 to-forge-800">
              <span className="text-xs uppercase tracking-[0.3em] text-white/50">{item}</span>
            </Card>
          ))}
        </ScrollReveal>
      </Section>
    </div>
  );
}
