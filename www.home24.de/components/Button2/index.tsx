import * as React from "react";
import { cn } from "@/lib/utils";
import { button2Variants, type Button2Variants } from "./variants";

/**
 * Button2
 * 
 * Extracted from source site.
 * Original structure:
 * <button display="flex" cursor="pointer" data-testid="search-back-button" aria-label="zurück" aria-hidden="true" tabindex="-1" class="e19517is0 emotion-cache-2h9ouu edu9ivb0" kind="bare" type="button" 
 * 
 * Observed on: https://www.home24.de, https://www.home24.de/produkt/fernsehtisch-werpen-weiss-holzwerkstoff-120-x-35-x-40-cm, https://www.home24.de/produkt/sideboard-mit-granit-optik-beige-holzwerkstoff-180-x-75-x-46-cm, https://www.home24.de/produkt/sideboard-kotka-mit-3-tueren-weiss-stahl-113-x-58-x-40-cm, https://www.home24.de/produkt/massiver-esstisch-vikalo-akazie-massiv-durchmesser-120-cm, https://www.home24.de/produkt/tv-haengeboard-luvio-grau-melamin-175-x-20-x-39-cm
 * Usage count: 6x
 */
export interface Button2Props
  extends React.HTMLAttributes<HTMLDivElement>,
    Button2Variants {}

export const Button2 = React.forwardRef<HTMLDivElement, Button2Props>(
  ({ className, variant, size, ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn(button2Variants({ variant, size, className }))}
        {...props}
      />
    );
  }
);

Button2.displayName = "Button2";
