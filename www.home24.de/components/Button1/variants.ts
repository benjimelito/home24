import { cva, type VariantProps } from "class-variance-authority";

/**
 * Button1 Variants
 * Extracted from: https://www.home24.de, https://www.home24.de/produkt/fernsehtisch-werpen-weiss-holzwerkstoff-120-x-35-x-40-cm, https://www.home24.de/produkt/sideboard-mit-granit-optik-beige-holzwerkstoff-180-x-75-x-46-cm, https://www.home24.de/produkt/sideboard-kotka-mit-3-tueren-weiss-stahl-113-x-58-x-40-cm, https://www.home24.de/produkt/massiver-esstisch-vikalo-akazie-massiv-durchmesser-120-cm, https://www.home24.de/produkt/tv-haengeboard-luvio-grau-melamin-175-x-20-x-39-cm
 * Usage count: 6x
 */
export const button1Variants = cva(
  // Base styles observed
  "e1l8bl70 emotion-cache-gpquzm edu9ivb0",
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

export type Button1Variants = VariantProps<typeof button1Variants>;
