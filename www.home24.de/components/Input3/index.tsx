import * as React from "react";
import { cn } from "@/lib/utils";
import { input3Variants, type Input3Variants } from "./variants";

/**
 * Input3
 * 
 * Extracted from source site.
 * Original structure:
 * <input type="checkbox" opacity="0" role="checkbox" id="checkbox-_R_16cl8j6l3klubsnpfivtb_" data-testid="checkbox" class="emotion-cache-pahqu2 e1i9at8n1">
 * 
 * Observed on: https://www.home24.de/produkt/massiver-esstisch-vikalo-akazie-massiv-durchmesser-120-cm
 * Usage count: 1x
 */
export interface Input3Props
  extends React.HTMLAttributes<HTMLDivElement>,
    Input3Variants {}

export const Input3 = React.forwardRef<HTMLDivElement, Input3Props>(
  ({ className, variant, size, ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn(input3Variants({ variant, size, className }))}
        {...props}
      />
    );
  }
);

Input3.displayName = "Input3";
