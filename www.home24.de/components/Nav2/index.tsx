import * as React from "react";
import { cn } from "@/lib/utils";
import { nav2Variants, type Nav2Variants } from "./variants";

/**
 * Nav2
 * 
 * Extracted from source site.
 * Original structure:
 * <nav display="flex" aria-label="Konto, Wunschliste &amp; Warenkorb" class="emotion-cache-162tvoi e1gddcp1"><div class="emotion-cache-1bl5uo edi4n960"><div data-testid="action-item" position="relative"
 * 
 * Observed on: https://www.home24.de, https://www.home24.de/produkt/fernsehtisch-werpen-weiss-holzwerkstoff-120-x-35-x-40-cm, https://www.home24.de/produkt/sideboard-mit-granit-optik-beige-holzwerkstoff-180-x-75-x-46-cm, https://www.home24.de/produkt/sideboard-kotka-mit-3-tueren-weiss-stahl-113-x-58-x-40-cm, https://www.home24.de/produkt/massiver-esstisch-vikalo-akazie-massiv-durchmesser-120-cm, https://www.home24.de/produkt/tv-haengeboard-luvio-grau-melamin-175-x-20-x-39-cm
 * Usage count: 6x
 */
export interface Nav2Props
  extends React.HTMLAttributes<HTMLDivElement>,
    Nav2Variants {}

export const Nav2 = React.forwardRef<HTMLDivElement, Nav2Props>(
  ({ className, variant, size, ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn(nav2Variants({ variant, size, className }))}
        {...props}
      />
    );
  }
);

Nav2.displayName = "Nav2";
