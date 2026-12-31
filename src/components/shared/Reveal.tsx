"use client";

import { motion, MotionConfig } from "motion/react";

// Content only slides, so it stays visible even without JavaScript
export function Reveal({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) {
  return (
    <MotionConfig reducedMotion="user">
      <motion.div
        className="h-full"
        initial={{ y: 24 }}
        whileInView={{ y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.4, delay }}
      >
        {children}
      </motion.div>
    </MotionConfig>
  );
}