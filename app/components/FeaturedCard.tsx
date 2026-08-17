"use client";

import { motion, useReducedMotion } from "framer-motion";
import Image from "next/image";
import type { MenuItem } from "@/lib/types";
import { categoryImages } from "../category-images";
import PriceBadge from "./PriceBadge";

export default function FeaturedCard({
  item,
  categoryIcon,
  categoryTitle,
  categorySlug,
}: {
  item: MenuItem;
  categoryIcon: string;
  categoryTitle: string;
  categorySlug: string;
}) {
  const images = categoryImages[categorySlug];
  const image = images?.[images.length - 1];
  const reduceMotion = useReducedMotion();

  return (
    <motion.section
      initial={{ opacity: 0, y: 28, scale: 0.94 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ type: "spring", stiffness: 200, damping: 20 }}
      whileHover={reduceMotion ? undefined : { y: -4 }}
      className="relative mb-section-gap overflow-hidden rounded-3xl border-2 border-on-surface bg-surface-container-lowest p-card-padding shadow-xl"
    >
      <motion.div
        initial={{ scale: 0, rotate: -12 }}
        whileInView={{ scale: 1, rotate: -6 }}
        viewport={{ once: true }}
        animate={reduceMotion ? undefined : { rotate: [-6, -2, -6] }}
        transition={
          reduceMotion
            ? { type: "spring", stiffness: 260, damping: 14, delay: 0.2 }
            : { rotate: { duration: 2.6, repeat: Infinity, ease: "easeInOut", delay: 0.6 }, scale: { type: "spring", stiffness: 260, damping: 14, delay: 0.2 } }
        }
        className="absolute right-4 top-4 z-20 rounded-full border-2 border-on-surface bg-primary px-4 py-1 font-body text-label-sticker font-bold uppercase text-on-primary shadow-md"
      >
        Favorito
      </motion.div>
      <div className="relative mb-4 flex h-48 items-center justify-center overflow-hidden rounded-2xl border-2 border-on-surface bg-surface-container-high">
        {image ? (
          <Image
            src={image}
            alt={categoryTitle}
            fill
            sizes="(min-width: 768px) 640px, 90vw"
            className="object-cover"
          />
        ) : (
          <span className="material-symbols-outlined filled text-8xl text-on-surface-variant opacity-70">
            {categoryIcon}
          </span>
        )}
      </div>
      <div className="flex items-start justify-between gap-4">
        <h3 className="font-headline text-headline-lg text-on-surface">{item.name}</h3>
        <PriceBadge price={item.price} size="lg" />
      </div>
      {item.detail && (
        <p className="mt-2 font-body text-body-md text-on-surface-variant">{item.detail}</p>
      )}
    </motion.section>
  );
}
