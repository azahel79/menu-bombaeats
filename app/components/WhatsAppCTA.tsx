"use client";

import { motion, useReducedMotion } from "framer-motion";
import { useRef } from "react";
import ReactCanvasConfetti from "react-canvas-confetti";
import type { TCanvasConfettiInstance } from "react-canvas-confetti/dist/types";
import { defaultWhatsappMessage, whatsappLink } from "../site-data";

const CONFETTI_COLORS = ["#d92b23", "#ffc738", "#79e0bb", "#f7b3d6"];

export default function WhatsAppCTA({
  label = "Pedir por WhatsApp",
  message = defaultWhatsappMessage,
  className = "",
}: {
  label?: string;
  message?: string;
  className?: string;
}) {
  const reduceMotion = useReducedMotion();
  const confettiRef = useRef<TCanvasConfettiInstance | null>(null);

  const fireConfetti = () => {
    if (reduceMotion) return;
    confettiRef.current?.({
      particleCount: 70,
      spread: 75,
      startVelocity: 38,
      origin: { y: 0.75 },
      colors: CONFETTI_COLORS,
    });
  };

  return (
    <>
      <motion.a
        href={whatsappLink(message)}
        target="_blank"
        rel="noreferrer"
        onClick={fireConfetti}
        whileHover={reduceMotion ? undefined : { scale: 1.05, rotate: -1 }}
        whileTap={reduceMotion ? undefined : { scale: 0.95, y: 3 }}
        className={`inline-flex items-center justify-center gap-3 rounded-2xl border-2 border-on-surface bg-primary px-6 py-4 font-headline text-headline-md uppercase text-on-primary shadow-xl transition-colors hover:bg-secondary hover:text-on-secondary ${className}`}
      >
        <motion.span
          animate={reduceMotion ? undefined : { rotate: [0, -12, 12, 0] }}
          transition={reduceMotion ? undefined : { duration: 1.4, repeat: Infinity, repeatDelay: 1 }}
          className="material-symbols-outlined filled text-2xl"
        >
          chat
        </motion.span>
        {label}
      </motion.a>
      <ReactCanvasConfetti
        onInit={({ confetti }) => {
          confettiRef.current = confetti;
        }}
        style={{
          position: "fixed",
          inset: 0,
          width: "100%",
          height: "100%",
          pointerEvents: "none",
          zIndex: 200,
        }}
      />
    </>
  );
}
