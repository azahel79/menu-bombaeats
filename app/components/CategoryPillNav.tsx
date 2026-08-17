"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { menuCategories } from "../menu-data";

export default function CategoryPillNav({ activeSlug }: { activeSlug: string }) {
  const index = menuCategories.findIndex((category) => category.slug === activeSlug);
  const progress = ((index + 1) / menuCategories.length) * 100;
  const reduceMotion = useReducedMotion();
  const springTransition = reduceMotion
    ? { duration: 0 }
    : { type: "spring" as const, stiffness: 380, damping: 30 };

  return (
    <nav className="mb-section-gap md:hidden">
      <div className="no-scrollbar flex gap-3 overflow-x-auto pb-2">
        {menuCategories.map((category) => {
          const active = category.slug === activeSlug;
          return (
            <Link
              key={category.slug}
              href={`/menu/${category.slug}`}
              className={`relative flex shrink-0 items-center gap-2 whitespace-nowrap rounded-full border-2 border-on-surface px-5 py-2.5 font-body text-label-sticker uppercase transition-transform ${
                active ? "text-on-secondary" : "bg-surface-container-lowest text-on-surface shadow-sm"
              }`}
            >
              {active && (
                <motion.span
                  layoutId="active-category-pill"
                  className="absolute inset-0 -z-10 rounded-full bg-secondary shadow-md"
                  transition={springTransition}
                />
              )}
              <span className="material-symbols-outlined text-lg">{category.icon}</span>
              {category.shortTitle}
            </Link>
          );
        })}
      </div>
      <div className="mt-3 h-3 w-full overflow-hidden rounded-full border-2 border-on-surface bg-surface-container-high">
        <motion.div
          className="h-full bg-primary"
          animate={{ width: `${progress}%` }}
          transition={reduceMotion ? { duration: 0 } : { type: "spring", stiffness: 200, damping: 26 }}
        />
      </div>
    </nav>
  );
}
