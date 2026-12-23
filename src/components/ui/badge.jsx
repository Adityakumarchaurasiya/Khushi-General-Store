import * as React from 'react';
import { cva } from 'class-variance-authority';
import { cn } from '@/lib/utils';

const badgeVariants = cva(
  'inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold tracking-wide transition-colors',
  {
    variants: {
      variant: {
        default: 'border-[#FF7A2F]/35 bg-[#FF7A2F]/15 text-[#FFB07A]',
        gold: 'border-amber-400/35 bg-amber-400/15 text-amber-200',
        emerald: 'border-emerald-400/35 bg-emerald-400/15 text-emerald-200',
        outline: 'border-white/15 bg-white/5 text-white/80',
      },
    },
    defaultVariants: {
      variant: 'default',
    },
  }
);

function Badge({ className, variant, ...props }) {
  return <span className={cn(badgeVariants({ variant }), className)} {...props} />;
}

export { Badge, badgeVariants };
