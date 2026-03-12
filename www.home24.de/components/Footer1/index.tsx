import * as React from "react";
import { cn } from "@/lib/utils";
import { footer1Variants, type Footer1Variants } from "./variants";

/**
 * Footer1
 * 
 * Extracted from source site.
 * Original structure:
 * <footer><section data-corgi-id="footer-link-section"><hr aria-hidden="true" data-testid="separator" display="none" class="emotion-cache-dboe9e e17bky7x0"><h2 width="1px" height="1px" overflow="hidden"
 * 
 * Observed on: https://www.home24.de, https://www.home24.de/produkt/fernsehtisch-werpen-weiss-holzwerkstoff-120-x-35-x-40-cm, https://www.home24.de/produkt/sideboard-mit-granit-optik-beige-holzwerkstoff-180-x-75-x-46-cm, https://www.home24.de/produkt/sideboard-kotka-mit-3-tueren-weiss-stahl-113-x-58-x-40-cm, https://www.home24.de/produkt/massiver-esstisch-vikalo-akazie-massiv-durchmesser-120-cm, https://www.home24.de/produkt/tv-haengeboard-luvio-grau-melamin-175-x-20-x-39-cm
 * Usage count: 6x
 */
export interface Footer1Props
  extends React.HTMLAttributes<HTMLDivElement>,
    Footer1Variants {}

export const Footer1 = React.forwardRef<HTMLDivElement, Footer1Props>(
  ({ className, variant, size, ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn(footer1Variants({ variant, size, className }))}
        {...props}
      />
    );
  }
);

Footer1.displayName = "Footer1";
