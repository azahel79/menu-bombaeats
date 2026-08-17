"use client";

import { motion } from "framer-motion";

export default function ComboHighlight({
  title,
  price,
  detail,
}: {
  title: string;
  price: number;
  detail: string;
}) {
  return (
    <motion.section
      initial={{ opacity: 0, scale: 0.92 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ type: "spring", stiffness: 200, damping: 20 }}
      className="relative mb-8 overflow-hidden rounded-xl border-2 border-on-surface bg-inverse-surface p-card-padding shadow-[0_8px_20px_rgba(217,43,35,0.4)]"
    >
      <div className="relative z-10">
        <h3 className="mb-2 font-headline text-headline-lg text-secondary">
          {title}{" "}
          <span className="inline-block -rotate-2 rounded-md border-2 border-surface-container-lowest bg-primary px-2 text-surface-container-lowest">
            ${price}
          </span>
        </h3>
        <p className="font-body text-body-lg text-inverse-on-surface">{detail}</p>
      </div>
    </motion.section>
  );
}
