'use client';

import { useState } from 'react';
import { cn } from '@/lib/utils';

interface FAQItem {
  question: string;
  answer: string;
}

interface FAQAccordionProps {
  items: FAQItem[];
}

const FAQAccordion = ({ items }: FAQAccordionProps) => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="space-y-4">
      {items.map((item, index) => {
        const open = openIndex === index;
        return (
          <button
            key={item.question}
            onClick={() => setOpenIndex(open ? null : index)}
            className="w-full rounded-2xl border border-white/10 bg-forge-900/60 p-5 text-left transition hover:border-white/30"
          >
            <div className="flex items-center justify-between">
              <span className="text-sm font-semibold uppercase tracking-wide text-white">{item.question}</span>
              <span className="text-xl text-white/40">{open ? '−' : '+'}</span>
            </div>
            <div className={cn('mt-3 text-sm text-white/70', open ? 'block' : 'hidden')}>{item.answer}</div>
          </button>
        );
      })}
    </div>
  );
};

export default FAQAccordion;
