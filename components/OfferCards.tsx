import Card from '@/components/Card';

interface Offer {
  title: string;
  description: string;
}

interface OfferCardsProps {
  offers: Offer[];
}

const OfferCards = ({ offers }: OfferCardsProps) => {
  return (
    <div className="grid gap-6 md:grid-cols-3">
      {offers.map((offer) => (
        <Card key={offer.title}>
          <h3 className="text-lg font-semibold uppercase tracking-wide text-white">{offer.title}</h3>
          <p className="mt-3 text-sm text-white/70">{offer.description}</p>
        </Card>
      ))}
    </div>
  );
};

export default OfferCards;
