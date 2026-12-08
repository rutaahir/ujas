import React from 'react';
import { motion } from 'motion/react';

type RevealDirection = 'up' | 'down' | 'left' | 'right' | 'scale' | 'flip3d';

interface ScrollRevealProps {
  children: React.ReactNode;
  direction?: RevealDirection;
  delay?: number;
  duration?: number;
  className?: string;
}

/**
 * Reusable 2D/3D GPU-composited scroll-reveal container.
 * Uses amount: 0.12 so tall elements on small mobile screens trigger reliably.
 */
export const ScrollReveal: React.FC<ScrollRevealProps> = ({
  children,
  direction = 'up',
  delay = 0,
  duration = 0.68,
  className = '',
}) => {
  const initialMap: Record<RevealDirection, Record<string, number>> = {
    up: { opacity: 0, y: 28 },
    down: { opacity: 0, y: -24 },
    left: { opacity: 0, x: -32 },
    right: { opacity: 0, x: 32 },
    scale: { opacity: 0, scale: 0.92, y: 16 },
    flip3d: { opacity: 0, y: 26, rotateX: 12, scale: 0.96 },
  };

  return (
    <motion.div
      initial={initialMap[direction]}
      whileInView={{ opacity: 1, x: 0, y: 0, scale: 1, rotateX: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{
        duration,
        delay,
        ease: [0.16, 1, 0.3, 1],
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

