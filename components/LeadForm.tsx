'use client';

import { useMemo, useState } from 'react';
import Button from '@/components/Button';
import { formatFormMessage, generateWhatsAppLink } from '@/lib/utils';
import { siteConfig } from '@/content/site';

interface LeadFormProps {
  title?: string;
  subtitle?: string;
  intentLabel?: string;
}

const initialState = {
  name: '',
  email: '',
  phone: '',
  city: '',
  goal: '',
  history: '',
  budget: '',
  availability: '',
  referral: ''
};

const LeadForm = ({ title = 'Apply to FitFuel', subtitle, intentLabel = 'Application' }: LeadFormProps) => {
  const [values, setValues] = useState(initialState);
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  const message = useMemo(() => {
    return formatFormMessage({
      Intent: intentLabel,
      Name: values.name,
      Email: values.email,
      Phone: values.phone,
      City: values.city,
      Goal: values.goal,
      'Training history': values.history,
      'Budget range': values.budget,
      Availability: values.availability,
      Referral: values.referral
    });
  }, [values, intentLabel]);

  const whatsappLink = generateWhatsAppLink(message, siteConfig.contact.whatsapp);

  const handleChange = (field: keyof typeof initialState) => (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setValues((prev) => ({ ...prev, [field]: event.target.value }));
  };

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setSubmitting(true);
    setError('');
    try {
      const response = await fetch('/api/leads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          intent: intentLabel,
          ...values
        })
      });
      if (!response.ok) {
        throw new Error('Submission failed');
      }
    } catch (err) {
      setError('We could not save your details automatically. Please continue via WhatsApp.');
    } finally {
      setSubmitting(false);
      setSubmitted(true);
    }
  };

  return (
    <div className="rounded-2xl border border-white/10 bg-forge-900/60 p-6 shadow-forge">
      <div className="mb-6">
        <h3 className="text-lg font-semibold uppercase tracking-wide text-white">{title}</h3>
        {subtitle && <p className="mt-2 text-sm text-white/70">{subtitle}</p>}
      </div>
      {!submitted ? (
        <form onSubmit={handleSubmit} className="grid gap-4">
          <input
            className="rounded-xl border border-white/10 bg-forge-950/70 px-4 py-3 text-sm text-white/80"
            placeholder="Full name"
            value={values.name}
            onChange={handleChange('name')}
            required
          />
          <input
            className="rounded-xl border border-white/10 bg-forge-950/70 px-4 py-3 text-sm text-white/80"
            placeholder="Email address"
            type="email"
            value={values.email}
            onChange={handleChange('email')}
            required
          />
          <input
            className="rounded-xl border border-white/10 bg-forge-950/70 px-4 py-3 text-sm text-white/80"
            placeholder="WhatsApp number"
            value={values.phone}
            onChange={handleChange('phone')}
            required
          />
          <input
            className="rounded-xl border border-white/10 bg-forge-950/70 px-4 py-3 text-sm text-white/80"
            placeholder="City / area"
            value={values.city}
            onChange={handleChange('city')}
            required
          />
          <input
            className="rounded-xl border border-white/10 bg-forge-950/70 px-4 py-3 text-sm text-white/80"
            placeholder="Primary goal"
            value={values.goal}
            onChange={handleChange('goal')}
            required
          />
          <textarea
            className="min-h-[100px] rounded-xl border border-white/10 bg-forge-950/70 px-4 py-3 text-sm text-white/80"
            placeholder="Training history"
            value={values.history}
            onChange={handleChange('history')}
            required
          />
          <select
            className="rounded-xl border border-white/10 bg-forge-950/70 px-4 py-3 text-sm text-white/80"
            value={values.budget}
            onChange={handleChange('budget')}
            required
          >
            <option value="">Budget range</option>
            <option value="R1500–R3000">R1500–R3000</option>
            <option value="R3000–R5000">R3000–R5000</option>
            <option value="R5000+">R5000+</option>
          </select>
          <input
            className="rounded-xl border border-white/10 bg-forge-950/70 px-4 py-3 text-sm text-white/80"
            placeholder="Availability (days/times)"
            value={values.availability}
            onChange={handleChange('availability')}
            required
          />
          <input
            className="rounded-xl border border-white/10 bg-forge-950/70 px-4 py-3 text-sm text-white/80"
            placeholder="How did you hear about FitFuel?"
            value={values.referral}
            onChange={handleChange('referral')}
            required
          />
          <Button type="submit" className="w-full">
            {submitting ? 'Submitting...' : 'Submit application'}
          </Button>
        </form>
      ) : (
        <div className="space-y-4">
          <p className="text-sm text-white/80">Application captured. Send your details to WhatsApp to lock in your assessment.</p>
          {error && <p className="text-sm text-ember-300">{error}</p>}
          <Button href={whatsappLink} className="w-full">
            Send on WhatsApp
          </Button>
        </div>
      )}
    </div>
  );
};

export default LeadForm;
