export const siteConfig = {
  brand: {
    name: 'FitFuel',
    wordmark: 'FITFUEL',
    description: 'Discipline forged. Results tracked. Standards enforced.'
  },
  contact: {
    whatsapp: '+27710000000',
    email: 'hello@fitfuel.co.za',
    location: 'West Rand, South Africa',
    hours: 'Mon–Sat: 05:00–19:00'
  },
  leadCapture: {
    sheetName: 'ff leads',
    notifyEmail: 'lebzantai@gmail.com',
    webhookEnv: 'GOOGLE_SHEETS_WEBHOOK_URL'
  },
  socials: {
    instagram: '#',
    tiktok: '#',
    youtube: '#',
    facebook: '#'
  },
  nav: [
    { label: 'Forge', href: '/forge' },
    { label: 'Threads', href: '/threads' },
    { label: 'Games', href: '/games' },
    { label: 'Results', href: '/results' },
    { label: 'Pricing', href: '/pricing' },
    { label: 'About', href: '/about' },
    { label: 'Contact', href: '/contact' }
  ],
  messages: {
    default: 'I want to apply to FitFuel. Please send next steps.',
    forge: 'I want to apply for FitFuel Forge coaching. Please send next steps.',
    threads: 'I want to join the FitFuel Threads waitlist. Please share drop details.',
    games: 'I want to register interest for FitFuel Games. Please share the next event info.',
    apply: 'I want to apply to FitFuel. I am ready to commit and would like an assessment.'
  },
  home: {
    hero: {
      title: 'Forge discipline. Execute without noise.',
      subtitle: 'FitFuel is a premium training forge for clients who show up, follow systems, and demand proof of progress.',
      primaryCta: 'Apply on WhatsApp',
      secondaryCta: 'View Pricing'
    },
    trust: ['Results tracked', 'Standards enforced', 'Systems > hype', 'West Rand / SA-ready'],
    forge: {
      title: 'The Forge',
      bullets: [
        'Training, nutrition, and accountability built around execution.',
        'Clear standards for punctuality, payment reliability, and respect.',
        'Progress measured weekly — not guessed.'
      ]
    },
    paths: [
      {
        title: 'FitFuel Forge',
        description: 'Personal coaching, structured programs, and execution systems.',
        href: '/forge'
      },
      {
        title: 'FitFuel Threads',
        description: 'Apparel engineered for hard training and clean lines.',
        href: '/threads'
      },
      {
        title: 'FitFuel Games',
        description: 'A proving ground for the committed.',
        href: '/games'
      }
    ],
    standards: {
      title: 'Forge Standards',
      description: 'We work with serious clients who respect the process. Proof of income may be requested politely to confirm long-term commitment.'
    },
    howItWorks: ['Apply', 'Assessment', 'Plan', 'Execution', 'Tracking'],
    pricingPreview: ['Essential', 'Forge', 'Sovereign'],
    faqPreview: [
      'How fast can I start?',
      'Do you train beginners?',
      'What locations do you serve?',
      'Can I pause my plan?',
      'Is nutrition included?',
      'How do I apply?'
    ]
  },
  forge: {
    hero: {
      title: 'FitFuel Forge',
      subtitle: 'Premium coaching built on assessment, execution, and proof. No fluff. No guessing.'
    },
    offers: [
      {
        title: '1-on-1 Coaching',
        description: 'Private coaching for clients who want full focus and elite accountability.'
      },
      {
        title: 'Small Group Coaching',
        description: 'Small pods with strict standards and shared momentum.'
      },
      {
        title: 'Programs Only',
        description: 'Structured training and nutrition guidance with remote check-ins.'
      }
    ],
    included: [
      'Movement assessment & performance baseline',
      'Customized training plan and progression',
      'Nutrition principles and adherence system',
      'Weekly check-ins and performance tracking',
      'Technique guidance and form feedback',
      'Standards for punctuality and communication'
    ],
    standards: [
      'On-time sessions and clear communication',
      'Reliable monthly payments',
      'Respect for coaching direction',
      'Professional conduct in shared spaces'
    ],
    tracking: {
      title: 'Tracking & Execution',
      description: 'Every plan is tied to measurable outputs: session attendance, load progressions, body composition targets, and recovery markers. We track, we adjust, we execute.'
    }
  },
  threads: {
    hero: {
      title: 'FitFuel Threads',
      subtitle: 'Minimal, durable, and cut for training. No loud branding. No noise.'
    },
    categories: ['Tees', 'Hoodies', 'Compression', 'Tights', 'Socks', 'Caps'],
    drops: {
      title: 'Limited Drops',
      description: 'Join the waitlist to secure first access when drops open.'
    },
    sizeGuide: ['True-to-size fit', 'Athletic taper', 'Unisex silhouettes'],
    care: ['Cold wash', 'Hang dry', 'Built for repeat sessions']
  },
  games: {
    hero: {
      title: 'FitFuel Games',
      subtitle: 'A proving ground for disciplined athletes and serious brands.'
    },
    purpose: [
      'Showcase discipline under pressure',
      'Activate the FitFuel community',
      'Create a premium competitive experience'
    ],
    format: [
      'Multiple training-based events across a single day',
      'Divisions for men, women, and teams (final format to be announced)',
      'Clear rules, clean judging, and professional conduct'
    ],
    sponsors: [
      { tier: 'Bronze', benefit: 'Brand visibility and on-site placement.' },
      { tier: 'Silver', benefit: 'Activation space and digital promotion.' },
      { tier: 'Gold', benefit: 'Primary event partner with category exclusivity.' }
    ]
  },
  results: {
    hero: {
      title: 'Results with receipts.',
      subtitle: 'Standards create outcomes. Proof beats promises.'
    },
    testimonials: [
      {
        name: 'Nandi M.',
        role: 'Client, 11 months',
        quote: 'FitFuel forced structure into my training. Strength up, fatigue down. It works because the standards are real.'
      },
      {
        name: 'Jason K.',
        role: 'Client, 6 months',
        quote: 'No hype. Just work and tracking. The system kept me accountable when motivation dipped.'
      },
      {
        name: 'Lebohang T.',
        role: 'Client, 14 months',
        quote: 'I joined for discipline, stayed for the results. FitFuel respects your time and demands the same.'
      }
    ]
  },
  pricing: {
    tiers: [
      {
        name: 'Essential',
        price: 'From R___/month',
        summary: 'Programs and systems for self-led execution.',
        includes: ['Training plan', 'Nutrition principles', 'Monthly check-in', 'Progress tracking'],
        forWho: 'Experienced trainees who can execute independently.'
      },
      {
        name: 'Forge',
        price: 'From R___/month',
        summary: 'Coached execution with weekly accountability.',
        includes: ['Everything in Essential', 'Weekly coaching check-ins', 'Technique feedback', 'Adjusted programming'],
        forWho: 'Clients who want structure and accountability without daily supervision.'
      },
      {
        name: 'Sovereign',
        price: 'From R___/month',
        summary: 'Premium 1-on-1 focus and high-touch execution.',
        includes: ['Private coaching', 'Priority scheduling', 'Performance diagnostics', 'Full progress reporting'],
        forWho: 'High-performing clients who demand precision.'
      }
    ],
    addOns: ['Additional sessions', 'Program upgrades', 'Competition prep'],
    faq: [
      {
        question: 'Can I cancel or freeze?',
        answer: 'We allow structured pauses with notice. Short-term freezes depend on availability and active commitments.'
      },
      {
        question: 'What about refunds?',
        answer: 'Refunds are rare and limited to unused sessions in specific circumstances. We prioritize clarity before onboarding.'
      },
      {
        question: 'Do you request proof of income?',
        answer: 'In some cases, yes. It is a respectful step to confirm long-term commitment and avoid interruptions.'
      }
    ]
  },
  about: {
    hero: {
      title: 'Why FitFuel exists.',
      subtitle: 'We build disciplined systems for clients who endure. Execution is the differentiator.'
    },
    philosophy: [
      'Discipline above motivation.',
      'Systems over slogans.',
      'Respect and reliability at all times.'
    ],
    values: ['Execution', 'Integrity', 'Discipline', 'Respect', 'Standards']
  },
  contact: {
    hero: {
      title: 'Apply with intent.',
      subtitle: 'WhatsApp is the fastest channel. We prioritize serious applicants.'
    },
    standardsNote: 'We respond first to applicants who demonstrate readiness, consistency, and respect for the process.'
  },
  policies: {
    sections: [
      {
        title: 'Terms & Conditions',
        items: [
          'FitFuel provides training guidance, programming, and accountability services based on the selected plan.',
          'All programs require adherence to scheduled sessions, communication standards, and payment terms.',
          'FitFuel may adjust schedules, facilities, or coaches to maintain service quality.'
        ]
      },
      {
        title: 'Privacy Policy',
        items: [
          'We collect only necessary personal information for coaching and communication.',
          'Information is stored securely and never sold.',
          'You may request access or deletion of personal data at any time.'
        ]
      },
      {
        title: 'Payments',
        items: [
          'Payments are due in advance by debit order or EFT (where applicable).',
          'Failed payments must be resolved within 5 business days to retain scheduling priority.',
          'Repeated payment issues may result in suspension or termination of services.'
        ]
      },
      {
        title: 'Refund Policy',
        items: [
          'Refunds are limited to unused sessions within the same billing cycle.',
          'No refunds are provided for missed sessions outside approved rescheduling terms.',
          'Program-only purchases are non-refundable once delivered.'
        ]
      },
      {
        title: 'Conduct & Safety',
        items: [
          'Clients are responsible for medical clearance and disclose injuries or limitations.',
          'Respectful conduct is required for coaches, staff, and fellow clients.',
          'FitFuel is not liable for injuries resulting from ignoring coaching direction.'
        ]
      },
      {
        title: 'Commitment & Attendance',
        items: [
          'Cancellations require 24-hour notice to reschedule.',
          'Late arrivals reduce session time to maintain schedule integrity.',
          'Repeated no-shows may lead to plan termination.'
        ]
      }
    ]
  },
  faqs: [
    {
      question: 'Do you work with beginners?',
      answer: 'Yes, if you are committed and coachable. We will start with fundamentals and build upward.'
    },
    {
      question: 'Is nutrition coaching included?',
      answer: 'Nutrition principles are included in every plan. Full meal plans are available for select tiers.'
    },
    {
      question: 'Where do sessions take place?',
      answer: 'Sessions are primarily based in the West Rand with flexible options for trusted clients.'
    },
    {
      question: 'How do I apply?',
      answer: 'Complete the form or WhatsApp us. We book an assessment before onboarding.'
    },
    {
      question: 'Can I pause my membership?',
      answer: 'Short pauses are possible with notice. Long pauses require re-assessment.'
    },
    {
      question: 'Do you offer corporate or event services?',
      answer: 'Yes, FitFuel Games and special activations are available on request.'
    }
  ]
};

export type SiteConfig = typeof siteConfig;
