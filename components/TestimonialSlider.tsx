'use client';

import { useEffect, useState } from 'react';
import { cn } from '@/lib/utils';

interface Testimonial {
  name: string;
  role: string;
  quote: string;
}

interface TestimonialSliderProps {
  testimonials: Testimonial[];
}

const TestimonialSlider = ({ testimonials }: TestimonialSliderProps) => {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % testimonials.length);
    }, 6000);
    return () => clearInterval(interval);
  }, [testimonials.length]);

  return (
    <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-forge-900/60 p-6 shadow-forge">
      {testimonials.map((testimonial, idx) => (
        <div
          key={testimonial.name}
          className={cn('transition-opacity duration-700', idx === index ? 'opacity-100' : 'absolute inset-0 opacity-0')}
        >
          <p className="text-lg text-white">“{testimonial.quote}”</p>
          <div className="mt-4 text-xs uppercase tracking-[0.3em] text-white/60">
            {testimonial.name} · {testimonial.role}
          </div>
        </div>
      ))}
      <div className="mt-6 flex gap-2">
        {testimonials.map((_, idx) => (
          <span key={idx} className={cn('h-1 w-6 rounded-full', idx === index ? 'bg-ember-400' : 'bg-white/20')} />
        ))}
      </div>
    </div>
  );
};

export default TestimonialSlider;
