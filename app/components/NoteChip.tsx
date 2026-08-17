"use client";

import { motion, useReducedMotion } from "framer-motion";

export default function NoteChip({ note }: { note: string }) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      initial={{ opacity: 0, rotate: -6, scale: 0.9 }}
      whileInView={{ opacity: 1, rotate: -1, scale: 1 }}
      viewport={{ once: true }}
      animate={reduceMotion ? undefined : { rotate: [-1, 1, -1] }}
      transition={
        reduceMotion
          ? { duration: 0.2 }
          : { rotate: { duration: 4, repeat: Infinity, ease: "easeInOut", delay: 0.6 } }
      }
      className="mb-section-gap mt-2 inline-block rounded-lg border-2 border-on-surface bg-surface-container-lowest px-4 py-2 hard-shadow-sm"
    >
      <p className="font-accent text-accent-quote text-primary">&ldquo;{note}&rdquo;</p>
    </motion.div>
  );
}
