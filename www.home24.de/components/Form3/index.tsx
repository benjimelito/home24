import * as React from "react";
import { cn } from "@/lib/utils";
import { form3Variants, type Form3Variants } from "./variants";

/**
 * Form3
 * 
 * Extracted from source site.
 * Original structure:
 * <form id="zip-code-form" novalidate="" class="emotion-cache-pdz77g e1xa2yid0"><div class="emotion-cache-1qhller e1gvjk1e0"><div class="emotion-cache-1kvijby e1ygkcsa0"><div width="183px" type="text" v
 * 
 * Observed on: https://www.home24.de/produkt/massiver-esstisch-vikalo-akazie-massiv-durchmesser-120-cm
 * Usage count: 1x
 */
export interface Form3Props
  extends React.HTMLAttributes<HTMLDivElement>,
    Form3Variants {}

export const Form3 = React.forwardRef<HTMLDivElement, Form3Props>(
  ({ className, variant, size, ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn(form3Variants({ variant, size, className }))}
        {...props}
      />
    );
  }
);

Form3.displayName = "Form3";
