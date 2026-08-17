"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { MenuExtra } from "@/lib/types";

export default function ExtrasRow({ title, extras }: { title?: string; extras: MenuExtra[] }) {
  const reduceMotion = useReducedMotion();

  return (
    <section className="mb-section-gap">
      {title && (
        <motion.h3
          initial={{ opacity: 0, x: -16 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="mb-4 inline-block -rotate-1 rounded-lg border-2 border-on-surface bg-secondary px-4 py-2 font-headline text-headline-md text-on-surface shadow-md"
        >
          {title}
        </motion.h3>
      )}
      <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
        {extras.map((extra, index) => (
          <motion.span
            key={extra.name}
            initial={{ opacity: 0, scale: 0.85 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            whileHover={reduceMotion ? undefined : { scale: 1.08, rotate: index % 2 === 0 ? 2 : -2 }}
            whileTap={reduceMotion ? undefined : { scale: 0.95 }}
            transition={{ type: "spring", stiffness: 300, damping: 20, delay: reduceMotion ? 0 : Math.min(index * 0.05, 0.25) }}
            className="flex items-center justify-between gap-3 rounded-full border-2 border-on-surface bg-surface-container-lowest px-5 py-3 font-body text-body-md font-bold text-on-surface shadow-sm"
          >
            {extra.name} <span className="text-primary">+${extra.price}</span>
          </motion.span>
        ))}
      </div>
    </section>
  );
}
