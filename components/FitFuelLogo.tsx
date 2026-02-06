import Image from 'next/image';
import { cn } from '@/lib/utils';

interface FitFuelLogoProps {
  className?: string;
}

const FitFuelLogo = ({ className }: FitFuelLogoProps) => {
  return (
    <Image
      src="/fitfuel-logo-v2.png"
      alt="FitFuel logo"
      width={200}
      height={60}
      quality={100}
      sizes="(max-width: 768px) 140px, 200px"
      className={cn('h-10 w-auto object-contain', className)}
      priority
    />
  );
};

export default FitFuelLogo;
