"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { MenuCategory } from "@/lib/types";

export default function CategoryHeader({
  category,
  index,
}: {
  category: MenuCategory;
  index: number;
  total: number;
}) {
  const reduceMotion = useReducedMotion();

  return (
    <div className="mb-section-gap">
      <div className="mb-6 flex items-start gap-4">
        <motion.div
          initial={{ scale: 0.3, opacity: 0, rotate: -20 }}
          animate={{ scale: 1, opacity: 1, rotate: -6 }}
          transition={{ type: "spring", stiffness: 260, damping: 16 }}
          className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl border-2 border-on-surface bg-on-surface font-headline text-3xl text-surface-container-lowest shadow-xl"
        >
          {String(index + 1).padStart(2, "0")}
        </motion.div>
        <motion.div
          initial={{ opacity: 0, x: -24 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ type: "spring", stiffness: 220, damping: 20, delay: reduceMotion ? 0 : 0.1 }}
        >
          <p className="font-accent text-accent-quote tracking-wide text-primary">
            {category.eyebrow}
          </p>
          <motion.h1
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ type: "spring", stiffness: 200, damping: 16, delay: reduceMotion ? 0 : 0.15 }}
            className="font-headline text-headline-xl leading-none text-on-surface"
          >
            {category.title}
          </motion.h1>
        </motion.div>
      </div>
      {category.intro && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: reduceMotion ? 0 : 0.25 }}
          className="relative mb-6 max-w-2xl rounded-2xl border-2 border-on-surface bg-surface-container-lowest p-4 shadow-lg"
        >
          <motion.span
            animate={reduceMotion ? undefined : { rotate: [0, 12, 0, -12, 0] }}
            transition={reduceMotion ? undefined : { duration: 3, repeat: Infinity, ease: "easeInOut", delay: 1 }}
            className="material-symbols-outlined filled absolute -left-3 -top-3 flex h-9 w-9 items-center justify-center rounded-full border-2 border-on-surface bg-primary text-[18px] text-surface-container-lowest shadow-md"
          >
            info
          </motion.span>
          <p className="font-body text-body-md italic text-on-surface-variant">{category.intro}</p>
        </motion.div>
      )}
    </div>
  );
}
