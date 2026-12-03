import { cva, type VariantProps } from "class-variance-authority";
import type { AnchorHTMLAttributes } from "react";

import { cn } from "@/lib/utils";

const ctaVariants = cva(
  "inline-flex min-h-12 items-center justify-center gap-3 px-8 py-3 text-xs font-semibold uppercase tracking-[0.24em] transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary",
  {
    variants: {
      variant: {
        gold: "bg-primary text-primary-foreground hover:bg-primary-soft",
        outline:
          "border border-foreground/45 text-foreground hover:border-primary hover:text-primary",
      },
      size: {
        default: "",
        sm: "min-h-10 px-5 py-2 text-[0.68rem]",
      },
    },
    defaultVariants: { variant: "gold", size: "default" },
  },
);

type CtaLinkProps = AnchorHTMLAttributes<HTMLAnchorElement> & VariantProps<typeof ctaVariants>;

export function CtaLink({ className, variant, size, ...props }: CtaLinkProps) {
  return <a className={cn(ctaVariants({ variant, size }), className)} {...props} />;
}
