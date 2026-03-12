import { cva, type VariantProps } from "class-variance-authority";

/**
 * Form3 Variants
 * Extracted from: https://www.home24.de/produkt/massiver-esstisch-vikalo-akazie-massiv-durchmesser-120-cm
 * Usage count: 1x
 */
export const form3Variants = cva(
  // Base styles observed
  "emotion-cache-pdz77g e1xa2yid0",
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

export type Form3Variants = VariantProps<typeof form3Variants>;
