"use client";

import { motion, useReducedMotion } from "framer-motion";
import Image from "next/image";
import type { MenuItem } from "@/lib/types";
import { categoryImages } from "../category-images";
import PriceBadge from "./PriceBadge";

export default function ProductCard({
  item,
  index,
  categoryIcon,
  categoryTitle,
  categorySlug,
}: {
  item: MenuItem;
  index: number;
  categoryIcon: string;
  categoryTitle: string;
  categorySlug: string;
}) {
  const images = categoryImages[categorySlug];
  const image = images?.[index % images.length];
  const reduceMotion = useReducedMotion();

  return (
    <motion.article
      initial={{ opacity: 0, y: 32, scale: 0.9, rotate: index % 2 === 0 ? -2 : 2 }}
      whileInView={{ opacity: 1, y: 0, scale: 1, rotate: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ type: "spring", stiffness: 220, damping: 20, delay: reduceMotion ? 0 : Math.min(index * 0.07, 0.35) }}
      whileHover={reduceMotion ? undefined : { y: -6, rotate: index % 2 === 0 ? -1 : 1, transition: { type: "spring", stiffness: 300, damping: 15 } }}
      className="group relative flex h-full flex-col rounded-3xl border-2 border-on-surface bg-surface-container-lowest p-card-padding shadow-lg"
    >
      {item.badge && (
        <motion.span
          animate={reduceMotion ? undefined : { rotate: [-8, -3, -8] }}
          transition={reduceMotion ? undefined : { duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -left-3 -top-3 z-20 rounded-lg border-2 border-on-surface bg-primary px-3 py-1 font-body text-[11px] font-bold uppercase text-on-primary shadow-md"
        >
          {item.badge}
        </motion.span>
      )}
      <div className="absolute -right-4 -top-4 z-20">
        <PriceBadge price={item.price} size="md" />
      </div>

      <div className="relative mb-3 flex h-28 items-center justify-center overflow-hidden rounded-2xl border-2 border-on-surface bg-surface-container-high">
        {image ? (
          <Image
            src={image}
            alt={categoryTitle}
            fill
            sizes="(min-width: 768px) 320px, 45vw"
            className="object-cover transition-transform duration-500 group-hover:scale-110"
          />
        ) : (
          <span className="material-symbols-outlined filled text-5xl text-on-surface-variant opacity-70">
            {categoryIcon}
          </span>
        )}
      </div>

      <div className="flex-1">
        <h3 className="mb-2 font-headline text-headline-md text-on-surface">{item.name}</h3>
        {item.detail && (
          <p className="font-body text-body-md text-on-surface-variant">{item.detail}</p>
        )}
      </div>
    </motion.article>
  );
}
