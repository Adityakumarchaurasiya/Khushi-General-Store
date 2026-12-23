import * as React from 'react';
import { Slot } from '@radix-ui/react-slot';
import { cva } from 'class-variance-authority';
import { cn } from '@/lib/utils';

const buttonVariants = cva(
  'inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-xl text-sm font-bold tracking-wide focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-[#061311] disabled:pointer-events-none disabled:opacity-50 active:translate-y-[2px]',
  {
    variants: {
      variant: {
        default:
          'border border-[#FDE68A]/50 border-b-[4px] border-b-[#9A3412] bg-gradient-to-b from-[#FF8A3D] via-[#F97316] to-[#D97706] text-[#061311] shadow-[inset_0_1px_0_rgba(255,255,255,0.45),0_8px_18px_rgba(0,0,0,0.45)] hover:brightness-105',
        secondary:
          'border border-[#E6B87A]/30 border-b-[4px] border-b-[#040D0B] bg-gradient-to-b from-[#163A33] to-[#0B211D] text-[#F5EFE6] shadow-[inset_0_1px_0_rgba(253,230,138,0.18),0_6px_14px_rgba(0,0,0,0.35)] hover:border-[#E6B87A]/55',
        outline:
          'border border-[#E6B87A]/40 border-b-[3px] border-b-[#8A6A3E] bg-[#091C18]/90 text-[#FDE68A] shadow-[inset_0_1px_0_rgba(253,230,138,0.14),0_6px_14px_rgba(0,0,0,0.3)] hover:bg-[#102C26]',
        ghost:
          'border border-transparent text-[#F5EFE6]/85 hover:border-[#E6B87A]/25 hover:bg-white/5 hover:text-amber-200',
      },
      size: {
        default: 'h-11 px-5 py-2.5',
        sm: 'h-9 rounded-lg px-3.5 text-xs',
        lg: 'h-12 rounded-xl px-7 text-base',
        icon: 'h-10 w-10',
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'default',
    },
  }
);

const Button = React.forwardRef(({ className, variant, size, asChild = false, ...props }, ref) => {
  const Comp = asChild ? Slot : 'button';
  return (
    <Comp className={cn(buttonVariants({ variant, size, className }))} ref={ref} {...props} />
  );
});
Button.displayName = 'Button';

export { Button, buttonVariants };
