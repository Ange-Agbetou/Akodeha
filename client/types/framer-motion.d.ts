// Type augmentation for Framer Motion to accept string easing values
declare module 'framer-motion' {
  // Relax Variants type constraints
  export interface Variants {
    [key: string]: any;
  }

  // Relax Transition constraints to accept string easing
  export type Transition = any;
  
  // Allow any object as TargetAndTransition
  export interface TargetAndTransition {
    [key: string]: any;
  }

  // Relax Variant constraints
  export type Variant = any;
}

export {};
