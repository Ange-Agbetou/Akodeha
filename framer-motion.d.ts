// Global type augmentation for Framer Motion
// This file ensures string easing values are accepted in motion component variants

declare module 'framer-motion' {
  interface Transition {
    [key: string]: any;
  }

  interface TargetAndTransition {
    transition?: {
      [key: string]: any;
    };
    [key: string]: any;
  }

  interface Variants {
    [key: string]: TargetAndTransition | boolean | VariantLabels;
  }

  type Variant = TargetAndTransition | boolean | VariantLabels;
  type VariantLabels = string;

  export { motion };
}
