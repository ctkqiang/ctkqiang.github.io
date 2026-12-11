import * as React from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/lib/utils';

const badgeVariants = cva(
  'inline-flex items-center gap-1 rounded-sm border px-2 py-0.5 text-[11px] font-mono tracking-wide transition-colors',
  {
    variants: {
      variant: {
        default: 'border-primary/40 bg-primary/12 text-primary',
        bronze: 'border-bronze/40 bg-bronze/10 text-bronze',
        pearl: 'border-pearl/40 bg-pearl/10 text-pearl',
        secondary: 'border-border bg-secondary/80 text-secondary-foreground',
        outline: 'border-border text-muted-foreground',
      },
    },
    defaultVariants: {
      variant: 'secondary',
    },
  }
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof badgeVariants> {}

export function Badge({ className, variant, ...props }: BadgeProps) {
  return <span className={cn(badgeVariants({ variant }), className)} {...props} />;
}
