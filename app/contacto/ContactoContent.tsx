"use client";

import { motion, useReducedMotion } from "framer-motion";
import Image from "next/image";
import { FaFacebook, FaInstagram, FaTiktok } from "react-icons/fa6";
import logo from "../../img-template/logo.png";
import WhatsAppCTA from "../components/WhatsAppCTA";
import { defaultWhatsappMessage, site } from "../site-data";

const socials = [
  { url: site.social.instagram.url, handle: site.social.instagram.handle, Icon: FaInstagram, size: 18 },
  { url: site.social.facebook.url, handle: site.social.facebook.handle, Icon: FaFacebook, size: 18 },
  { url: site.social.tiktok.url, handle: site.social.tiktok.handle, Icon: FaTiktok, size: 16 },
];

export default function ContactoContent() {
  const reduceMotion = useReducedMotion();

  return (
    <div className="flex min-h-[calc(100dvh-4rem)] items-center justify-center px-margin-mobile py-16">
      <motion.div
        initial={{ opacity: 0, scale: 0.94, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ type: "spring", stiffness: 200, damping: 22 }}
        className="relative w-full max-w-2xl rounded-2xl border-4 border-on-surface bg-surface p-6 text-center hard-shadow-lg sm:p-12"
      >
        <motion.div
          animate={reduceMotion ? undefined : { rotate: [6, 10, 6] }}
          transition={reduceMotion ? undefined : { duration: 3.5, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -right-4 -top-6 z-30 flex items-center gap-2 whitespace-nowrap rounded-full border-4 border-on-surface bg-primary px-4 py-2 font-body text-label-sticker font-bold uppercase text-on-primary hard-shadow sm:-right-8 sm:-top-8 sm:px-6 sm:py-3"
        >
          <span className="material-symbols-outlined filled text-xl">two_wheeler</span>
          Servicio a domicilio
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.7 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ type: "spring", stiffness: 220, damping: 16, delay: 0.15 }}
          className="relative z-10 mx-auto -mt-16 mb-6 h-40 w-40 sm:-mt-24 sm:h-48 sm:w-48"
        >
          <Image
            src={logo}
            alt="Bomba Eats"
            fill
            sizes="192px"
            className="object-contain drop-shadow-[0px_8px_0_rgba(30,28,16,0.3)]"
          />
        </motion.div>

        <h1 className="mb-8 font-headline text-headline-xl uppercase tracking-tight text-on-surface">
          Bomba Eats
        </h1>

        <div className="mb-10 flex justify-center">
          <WhatsAppCTA message={defaultWhatsappMessage} className="w-full sm:w-auto" />
        </div>

        <div className="grid w-full grid-cols-1 gap-4 border-t-4 border-on-surface pt-8 sm:grid-cols-3">
          {socials.map(({ url, handle, Icon, size }, index) => (
            <motion.a
              key={handle}
              href={url}
              target="_blank"
              rel="noreferrer"
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              whileHover={reduceMotion ? undefined : { scale: 1.05, y: -4 }}
              whileTap={reduceMotion ? undefined : { scale: 0.96 }}
              transition={{ duration: 0.35, delay: reduceMotion ? 0 : index * 0.08 }}
              className="flex flex-col items-center justify-center gap-2 rounded-xl border-4 border-on-surface bg-surface-container-high p-4 shadow-[2px_2px_0_0_#1e1c10]"
            >
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-on-surface text-surface">
                <Icon size={size} />
              </span>
              <span className="font-body text-body-lg font-black uppercase text-on-surface">{handle}</span>
            </motion.a>
          ))}
        </div>
      </motion.div>
    </div>
  );
}
