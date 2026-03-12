import * as React from "react";
import { cn } from "@/lib/utils";
import { form2Variants, type Form2Variants } from "./variants";

/**
 * Form2
 * 
 * Extracted from source site.
 * Original structure:
 * <form display="flex" width="1" novalidate="" class="emotion-cache-tzlpz8 ep7zsch0"><label display="flex" class="emotion-cache-2jdej8 ep7zsch2"><input width="1" font-size="fs_16,,,fs_18" color="sys.neu
 * 
 * Observed on: https://www.home24.de
 * Usage count: 1x
 */
export interface Form2Props
  extends React.HTMLAttributes<HTMLDivElement>,
    Form2Variants {}

export const Form2 = React.forwardRef<HTMLDivElement, Form2Props>(
  ({ className, variant, size, ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn(form2Variants({ variant, size, className }))}
        {...props}
      />
    );
  }
);

Form2.displayName = "Form2";
