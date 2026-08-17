"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { CategoryAccent } from "@/lib/types";

const accentColors: Record<CategoryAccent, string> = {
  yellow: "var(--bg-yellow)",
  pink: "var(--bg-pink)",
  red: "var(--bg-red)",
  mint: "var(--bg-mint)",
};

export default function CategoryTheme({
  accent,
  children,
}: {
  accent: CategoryAccent;
  children: React.ReactNode;
}) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      animate={{ backgroundColor: accentColors[accent] }}
      transition={{ duration: reduceMotion ? 0 : 0.5, ease: "easeOut" }}
      className="min-h-[calc(100dvh-4rem)]"
    >
      {children}
    </motion.div>
  );
}
