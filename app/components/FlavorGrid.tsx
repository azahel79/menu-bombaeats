"use client";

import { motion, useReducedMotion } from "framer-motion";

export default function FlavorGrid({
  title = "Sabores disponibles",
  note,
  flavors,
}: {
  title?: string;
  note?: string;
  flavors: string[];
}) {
  const reduceMotion = useReducedMotion();

  return (
    <section className="mb-section-gap border-t border-outline-variant pt-6">
      <h3 className="font-headline text-headline-md text-on-surface">{title}</h3>
      {note && <p className="mb-4 mt-1 font-body text-body-md text-on-surface-variant">{note}</p>}
      <div className="mt-4 flex flex-wrap gap-2">
        {flavors.map((flavor, index) => (
          <motion.span
            key={flavor}
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            whileHover={reduceMotion ? undefined : { scale: 1.1, rotate: index % 2 === 0 ? 4 : -4, backgroundColor: "var(--color-secondary)" }}
            whileTap={reduceMotion ? undefined : { scale: 0.94 }}
            transition={{ duration: 0.25, delay: reduceMotion ? 0 : Math.min(index * 0.02, 0.4) }}
            className="rounded-full border-2 border-on-surface bg-surface-container-lowest px-3 py-2 font-body text-label-sticker text-on-surface shadow-sm"
          >
            {flavor}
          </motion.span>
        ))}
      </div>
    </section>
  );
}
