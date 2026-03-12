import { cva, type VariantProps } from "class-variance-authority";

/**
 * Input3 Variants
 * Extracted from: https://www.home24.de/produkt/massiver-esstisch-vikalo-akazie-massiv-durchmesser-120-cm
 * Usage count: 1x
 */
export const input3Variants = cva(
  // Base styles observed
  "emotion-cache-pahqu2 e1i9at8n1",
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

export type Input3Variants = VariantProps<typeof input3Variants>;
