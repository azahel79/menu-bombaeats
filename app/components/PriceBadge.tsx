"use client";

import NumberFlow from "@number-flow/react";
import { motion, useReducedMotion } from "framer-motion";

const sizeClasses = {
  sm: "h-12 w-12 text-[11px]",
  md: "h-14 w-14 text-xs",
  lg: "h-16 w-16 text-sm",
};

export default function PriceBadge({
  price,
  size = "md",
}: {
  price: number;
  size?: "sm" | "md" | "lg";
}) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      initial={{ scale: 0.4, opacity: 0, rotate: -15 }}
      whileInView={{ scale: 1, opacity: 1, rotate: 0 }}
      viewport={{ once: true }}
      transition={{ type: "spring", stiffness: 240, damping: 14 }}
      whileHover={reduceMotion ? undefined : { scale: 1.15, rotate: -6 }}
      whileTap={reduceMotion ? undefined : { scale: 0.92 }}
      className={`flex ${sizeClasses[size]} items-center justify-center rounded-full border-2 border-on-surface bg-secondary font-body font-bold text-on-secondary shadow-lg`}
    >
      <span aria-hidden="true">$</span>
      <NumberFlow value={price} locales="es-MX" willChange aria-hidden="true" />
      <span className="sr-only">{price} pesos</span>
    </motion.div>
  );
}
