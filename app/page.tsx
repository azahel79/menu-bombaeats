"use client";

import { motion, useReducedMotion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { FaFacebook, FaInstagram, FaTiktok } from "react-icons/fa6";
import logo from "../img-template/logo.png";
import { defaultWhatsappMessage, site, whatsappLink } from "./site-data";

const container = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.09, delayChildren: 0.1 },
  },
};

const item = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { type: "spring" as const, stiffness: 260, damping: 22 } },
};

export default function Home() {
  const reduceMotion = useReducedMotion();

  return (
    <div className="relative flex min-h-dvh flex-col items-center justify-center overflow-hidden bg-secondary px-margin-mobile py-16">
      <motion.div
        animate={reduceMotion ? undefined : { scale: [1, 1.2, 1], opacity: [0.5, 0.7, 0.5] }}
        transition={reduceMotion ? undefined : { duration: 6, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute -left-14 -top-14 h-40 w-40 rounded-full bg-primary opacity-50 blur-[70px]"
      />
      <motion.div
        animate={reduceMotion ? undefined : { scale: [1, 1.25, 1], opacity: [0.6, 0.4, 0.6] }}
        transition={reduceMotion ? undefined : { duration: 7, repeat: Infinity, ease: "easeInOut", delay: 1 }}
        className="pointer-events-none absolute -right-16 top-1/4 h-44 w-44 rounded-full opacity-50 blur-[70px]"
        style={{ backgroundColor: "var(--color-bomba-mint)" }}
      />
      <motion.div
        animate={reduceMotion ? undefined : { scale: [1, 1.15, 1], opacity: [0.55, 0.35, 0.55] }}
        transition={reduceMotion ? undefined : { duration: 8, repeat: Infinity, ease: "easeInOut", delay: 2 }}
        className="pointer-events-none absolute -bottom-16 -left-10 h-48 w-48 rounded-full opacity-50 blur-[80px]"
        style={{ backgroundColor: "var(--color-bomba-pink)" }}
      />

      {!reduceMotion &&
        [
          { top: "12%", left: "8%", size: 14, dur: 4.5, color: "var(--color-primary)" },
          { top: "20%", right: "10%", size: 10, dur: 5.2, color: "var(--color-bomba-mint)" },
          { top: "68%", left: "6%", size: 12, dur: 6, color: "var(--color-bomba-pink)" },
          { top: "78%", right: "8%", size: 16, dur: 5.6, color: "var(--color-on-surface)" },
          { top: "45%", left: "88%", size: 9, dur: 4.8, color: "var(--color-primary)" },
        ].map((dot, i) => (
          <motion.span
            key={i}
            className="pointer-events-none absolute rounded-full"
            style={{
              top: dot.top,
              left: dot.left,
              right: dot.right,
              width: dot.size,
              height: dot.size,
              backgroundColor: dot.color,
            }}
            animate={{ y: [0, -18, 0], opacity: [0.35, 0.9, 0.35] }}
            transition={{ duration: dot.dur, repeat: Infinity, ease: "easeInOut", delay: i * 0.4 }}
          />
        ))}

      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="relative z-10 mx-auto flex w-full max-w-md flex-col items-center text-center"
      >
        <motion.div
          variants={item}
          className="mb-6 inline-flex items-center gap-2 whitespace-nowrap rounded-full border border-on-surface/10 bg-surface px-4 py-2 font-body text-label-sticker uppercase text-on-surface shadow-lg"
        >
          <motion.span
            animate={reduceMotion ? undefined : { rotate: [0, -15, 15, 0] }}
            transition={reduceMotion ? undefined : { duration: 1.6, repeat: Infinity, repeatDelay: 1.5 }}
            className="material-symbols-outlined filled text-lg"
          >
            two_wheeler
          </motion.span>
          Servicio a domicilio
        </motion.div>

        <motion.div
          variants={item}
          animate={
            reduceMotion
              ? undefined
              : { y: [0, -16, 0], rotate: [-4, 4, -4] }
          }
          transition={
            reduceMotion
              ? undefined
              : {
                  y: { duration: 3.2, repeat: Infinity, ease: "easeInOut" },
                  rotate: { duration: 5, repeat: Infinity, ease: "easeInOut" },
                }
          }
          className="relative mb-4 h-60 w-60"
        >
          <Image
            src={logo}
            alt="Bomba Eats"
            fill
            sizes="240px"
            className="object-contain drop-shadow-2xl"
            priority
          />
        </motion.div>

        <motion.h1
          variants={item}
          className="mb-2 flex flex-col items-center -space-y-2 font-headline"
        >
          <span className="text-5xl text-on-surface">Bomba</span>
          <span className="text-6xl text-primary">Eats</span>
        </motion.h1>
        <motion.p
          variants={item}
          className="font-accent text-accent-quote text-on-surface"
        >
          {site.tagline}
        </motion.p>

        <motion.div variants={item} className="mb-10 mt-8 w-full max-w-sm">
          <Link href="/menu">
            <motion.span
              animate={reduceMotion ? undefined : { boxShadow: ["0 8px 24px rgba(33,26,23,0.25)", "0 14px 34px rgba(33,26,23,0.35)", "0 8px 24px rgba(33,26,23,0.25)"] }}
              transition={reduceMotion ? undefined : { duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
              whileHover={reduceMotion ? undefined : { scale: 1.05 }}
              whileTap={reduceMotion ? undefined : { scale: 0.95, y: 3 }}
              className="flex items-center justify-center gap-3 rounded-2xl bg-on-surface px-6 py-4 font-headline text-headline-md uppercase text-surface transition-colors hover:bg-primary"
            >
              Ver menú completo
              <motion.span
                animate={reduceMotion ? undefined : { x: [0, 6, 0] }}
                transition={reduceMotion ? undefined : { duration: 1.2, repeat: Infinity, ease: "easeInOut" }}
                className="material-symbols-outlined"
              >
                arrow_forward
              </motion.span>
            </motion.span>
          </Link>
        </motion.div>

        <div className="flex w-full max-w-xs flex-col gap-4">
          <motion.a
            variants={item}
            href={whatsappLink(defaultWhatsappMessage)}
            target="_blank"
            rel="noreferrer"
            whileHover={reduceMotion ? undefined : { scale: 1.04, y: -4, rotate: -1 }}
            whileTap={reduceMotion ? undefined : { scale: 0.97 }}
            className="flex items-center gap-3 rounded-2xl bg-surface p-3 shadow-lg"
          >
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary text-on-primary">
              <span className="material-symbols-outlined filled">chat</span>
            </span>
            <span className="font-body text-body-lg text-on-surface">{site.whatsappDisplay}</span>
          </motion.a>
          <motion.a
            variants={item}
            href={site.social.instagram.url}
            target="_blank"
            rel="noreferrer"
            whileHover={reduceMotion ? undefined : { scale: 1.04, y: -4, rotate: 1 }}
            whileTap={reduceMotion ? undefined : { scale: 0.97 }}
            className="flex items-center gap-3 rounded-2xl bg-surface p-3 shadow-lg"
          >
            <span
              className="flex h-10 w-10 items-center justify-center rounded-xl text-on-surface"
              style={{ backgroundColor: "var(--color-bomba-pink)" }}
            >
              <FaInstagram size={18} />
            </span>
            <span className="font-body text-body-lg text-on-surface">{site.social.instagram.handle}</span>
          </motion.a>
          <motion.a
            variants={item}
            href={site.social.tiktok.url}
            target="_blank"
            rel="noreferrer"
            whileHover={reduceMotion ? undefined : { scale: 1.04, y: -4, rotate: -1 }}
            whileTap={reduceMotion ? undefined : { scale: 0.97 }}
            className="flex items-center gap-3 rounded-2xl bg-surface p-3 shadow-lg"
          >
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-on-surface text-surface">
              <FaTiktok size={16} />
            </span>
            <span className="font-body text-body-lg text-on-surface">{site.social.tiktok.handle}</span>
          </motion.a>
          <motion.a
            variants={item}
            href={site.social.facebook.url}
            target="_blank"
            rel="noreferrer"
            whileHover={reduceMotion ? undefined : { scale: 1.04, y: -4, rotate: 1 }}
            whileTap={reduceMotion ? undefined : { scale: 0.97 }}
            className="flex items-center gap-3 rounded-2xl bg-surface p-3 shadow-lg"
          >
            <span
              className="flex h-10 w-10 items-center justify-center rounded-xl text-on-surface"
              style={{ backgroundColor: "var(--color-bomba-mint)" }}
            >
              <FaFacebook size={18} />
            </span>
            <span className="font-body text-body-lg text-on-surface">{site.social.facebook.handle}</span>
          </motion.a>
        </div>
      </motion.div>
    </div>
  );
}
