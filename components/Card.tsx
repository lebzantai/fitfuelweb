import { cn } from '@/lib/utils';

interface CardProps {
  children: React.ReactNode;
  className?: string;
}

const Card = ({ children, className }: CardProps) => {
  return (
    <div className={cn('rounded-2xl border border-white/10 bg-forge-900/70 p-6 shadow-forge', className)}>
      {children}
    </div>
  );
};

export default Card;
