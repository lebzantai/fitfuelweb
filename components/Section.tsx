import { cn } from '@/lib/utils';

interface SectionProps {
  children: React.ReactNode;
  className?: string;
  id?: string;
}

const Section = ({ children, className, id }: SectionProps) => {
  return (
    <section id={id} className={cn('py-16 md:py-24', className)}>
      <div className="mx-auto w-full max-w-6xl px-6">{children}</div>
    </section>
  );
};

export default Section;
