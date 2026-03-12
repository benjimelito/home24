import * as React from "react";
import { cn } from "@/lib/utils";
import { nav3Variants, type Nav3Variants } from "./variants";

/**
 * Nav3
 * 
 * Extracted from source site.
 * Original structure:
 * <nav width="1" data-testid="grid-wrapper" class="emotion-cache-1adrxml ebcerd40"><div class="emotion-cache-1oom3cj ebcerd41"><div width="1,,0.5" class="emotion-cache-jpair0 ebcerd42"><section id="acco
 * 
 * Observed on: https://www.home24.de
 * Usage count: 1x
 */
export interface Nav3Props
  extends React.HTMLAttributes<HTMLDivElement>,
    Nav3Variants {}

export const Nav3 = React.forwardRef<HTMLDivElement, Nav3Props>(
  ({ className, variant, size, ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn(nav3Variants({ variant, size, className }))}
        {...props}
      />
    );
  }
);

Nav3.displayName = "Nav3";
