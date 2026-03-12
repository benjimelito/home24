import { cva, type VariantProps } from "class-variance-authority";

/**
 * Nav3 Variants
 * Extracted from: https://www.home24.de
 * Usage count: 1x
 */
export const nav3Variants = cva(
  // Base styles observed
  "emotion-cache-1adrxml ebcerd40",
  {
    variants: {
      variant: {
        default: "",
        // Add more variants based on observed patterns
      },
      size: {
        default: "",
        // Add size variants if detected
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
);

export type Nav3Variants = VariantProps<typeof nav3Variants>;
