import Card from '@/components/Card';

interface PricingTier {
  name: string;
  price: string;
  summary: string;
  includes: string[];
  forWho: string;
}

interface PricingTableProps {
  tiers: PricingTier[];
}

const PricingTable = ({ tiers }: PricingTableProps) => {
  return (
    <div className="grid gap-6 md:grid-cols-3">
      {tiers.map((tier) => (
        <Card key={tier.name} className="flex h-full flex-col">
          <h3 className="text-lg font-semibold uppercase tracking-widest text-white">{tier.name}</h3>
          <p className="mt-2 text-2xl font-semibold text-ember-400">{tier.price}</p>
          <p className="mt-3 text-sm text-white/70">{tier.summary}</p>
          <ul className="mt-4 space-y-2 text-sm text-white/70">
            {tier.includes.map((item) => (
              <li key={item}>• {item}</li>
            ))}
          </ul>
          <div className="mt-auto pt-4 text-xs uppercase tracking-wide text-white/50">{tier.forWho}</div>
        </Card>
      ))}
    </div>
  );
};

export default PricingTable;
