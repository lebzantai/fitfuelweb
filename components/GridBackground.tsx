import { cn } from '@/lib/utils';

interface GridBackgroundProps {
  className?: string;
}

const GridBackground = ({ className }: GridBackgroundProps) => (
  <div
    aria-hidden
    className={cn(
      'pointer-events-none absolute inset-0 -z-10 bg-forge-950/80 [background-size:40px_40px] bg-forge-grid',
      className
    )}
  />
);

export default GridBackground;
