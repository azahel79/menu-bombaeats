"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import type { CategoryAccent } from "@/lib/types";
import { menuCategories } from "../menu-data";

const tileColors: Record<CategoryAccent, string> = {
  yellow: "var(--bg-yellow)",
  pink: "var(--bg-pink)",
  red: "var(--bg-red)",
  mint: "var(--bg-mint)",
};

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.05 } },
};

const tile = {
  hidden: { opacity: 0, y: 24, scale: 0.85 },
  show: { opacity: 1, y: 0, scale: 1, transition: { type: "spring" as const, stiffness: 260, damping: 20 } },
};

export default function MenuIndexContent() {
  return (
    <div className="min-h-dvh bg-surface">
      <div className="mx-auto max-w-5xl px-margin-mobile py-8 md:py-12">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ type: "spring", stiffness: 220, damping: 20 }}
          className="relative mb-10 inline-block"
        >
          <h1 className="relative z-10 font-headline text-headline-xl text-on-surface">
            Categorías
          </h1>
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 0.5, delay: 0.3, ease: "easeOut" }}
            style={{ originX: 0 }}
            className="absolute -bottom-1 left-0 z-0 h-4 w-full bg-secondary"
          />
        </motion.div>
        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          className="grid grid-cols-2 gap-4 md:grid-cols-3"
        >
          {menuCategories.map((category, index) => (
            <motion.div key={category.slug} variants={tile}>
              <Link
                href={`/menu/${category.slug}`}
                className="group relative flex h-full flex-col items-start justify-between gap-6 overflow-hidden rounded-3xl border-2 border-on-surface p-4 text-left shadow-md transition-shadow hover:shadow-xl"
                style={{ backgroundColor: tileColors[category.accent] }}
              >
                <motion.span
                  whileHover={{ x: 4 }}
                  className="material-symbols-outlined absolute right-4 top-4 text-on-surface"
                >
                  arrow_forward
                </motion.span>
                <span className="font-body text-label-sticker font-black text-on-surface/40">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="w-full font-headline text-lg leading-tight text-on-surface">
                  {category.shortTitle}
                </span>
                <motion.span
                  whileHover={{ rotate: 12, scale: 1.1 }}
                  transition={{ type: "spring", stiffness: 300, damping: 15 }}
                  className="material-symbols-outlined filled pointer-events-none absolute -bottom-4 -right-4 text-[100px] text-on-surface opacity-15"
                >
                  {category.icon}
                </motion.span>
              </Link>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </div>
  );
}
