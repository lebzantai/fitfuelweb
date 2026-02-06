import Link from 'next/link';
import { cn } from '@/lib/utils';

interface ButtonProps {
  href?: string;
  onClick?: () => void;
  children: React.ReactNode;
  variant?: 'primary' | 'secondary' | 'ghost';
  className?: string;
  type?: 'button' | 'submit' | 'reset';
}

const baseStyles =
  'inline-flex items-center justify-center rounded-full px-5 py-2.5 text-sm font-semibold transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ember-400';

const variants = {
  primary: 'bg-ember-500 text-black hover:bg-ember-400',
  secondary: 'border border-white/20 text-white hover:border-white/50',
  ghost: 'text-white/80 hover:text-white'
};

const Button = ({ href, onClick, children, variant = 'primary', className, type = 'button' }: ButtonProps) => {
  const classes = cn(baseStyles, variants[variant], className);
  if (href) {
    return (
      <Link href={href} className={classes}>
        {children}
      </Link>
    );
  }
  return (
    <button type={type} onClick={onClick} className={classes}>
      {children}
    </button>
  );
};

export default Button;
