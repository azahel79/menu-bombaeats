"use client";

import NumberFlow from "@number-flow/react";
import { ReactLenis } from "lenis/react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, MotionConfig, useReducedMotion } from "framer-motion";
import { useEffect, useMemo, useState } from "react";
import logo from "../img-template/logo.png";
import { menuCategories, searchItems } from "./menu-data";
import { defaultWhatsappMessage, whatsappLink } from "./site-data";

const MotionLink = motion.create(Link);

function Icon({
  name,
  filled = false,
  className = "",
}: {
  name: string;
  filled?: boolean;
  className?: string;
}) {
  return (
    <span className={`material-symbols-outlined ${filled ? "filled" : ""} ${className}`}>
      {name}
    </span>
  );
}

export default function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState("");

  useEffect(() => {
    if (!searchOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setSearchOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [searchOpen]);

  const results = useMemo(() => searchItems(query), [query]);
  const activeSlug = pathname?.startsWith("/menu/") ? pathname.split("/")[2] : undefined;
  const reduceMotion = useReducedMotion();
  const isHome = pathname === "/";

  if (isHome) {
    return (
      <MotionConfig reducedMotion="user">
        <ReactLenis root options={{ lerp: 0.1, duration: 1.2 }} />
        {children}
      </MotionConfig>
    );
  }

  return (
    <MotionConfig reducedMotion="user">
      <ReactLenis root options={{ lerp: 0.1, duration: 1.2 }} />
      <motion.header
        initial={{ y: -64 }}
        animate={{ y: 0 }}
        transition={{ type: "spring", stiffness: 260, damping: 26 }}
        className="sticky top-0 z-40 flex h-16 w-full items-center justify-between border-b border-outline-variant bg-surface px-margin-mobile hard-shadow-sm"
      >
        <Link href="/" className="flex items-center gap-3">
          <motion.span
            whileHover={reduceMotion ? undefined : { rotate: [0, -10, 10, 0] }}
            transition={{ duration: 0.5 }}
            className="relative h-10 w-10 overflow-hidden rounded-full border border-outline-variant bg-secondary-container"
          >
            <Image src={logo} alt="Bomba Eats" fill sizes="40px" className="object-contain p-0.5" />
          </motion.span>
          <span className="font-headline text-headline-md tracking-tight text-primary">
            Bomba Eats
          </span>
        </Link>
        <div className="flex items-center gap-2">
          {activeSlug && (
            <span className="flex items-center rounded-full border border-outline-variant bg-secondary-container px-3 py-1 font-body text-label-sticker text-on-secondary-container">
              <NumberFlow
                value={menuCategories.findIndex((c) => c.slug === activeSlug) + 1}
                format={{ minimumIntegerDigits: 2 }}
                willChange
              />
              /{String(menuCategories.length).padStart(2, "0")}
            </span>
          )}
          <motion.button
            type="button"
            onClick={() => setSearchOpen(true)}
            aria-label="Buscar en el menú"
            whileHover={reduceMotion ? undefined : { scale: 1.1 }}
            whileTap={reduceMotion ? undefined : { scale: 0.9 }}
            className="rounded-full p-2 text-primary hover:bg-secondary-container"
          >
            <Icon name="search" />
          </motion.button>
        </div>
      </motion.header>

      <div className="flex w-full">
        <aside className="sticky top-16 hidden h-[calc(100dvh-4rem)] w-[280px] shrink-0 overflow-y-auto border-r border-outline-variant bg-surface-container md:block">
          <div className="p-4">
            <h2 className="mb-2 px-2 font-headline text-headline-md text-primary">
              Categorías
            </h2>
            <nav className="flex flex-col gap-2">
              <Link
                href="/menu"
                className={`relative flex items-center gap-3 rounded-2xl px-4 py-3 font-bold uppercase transition-transform ${
                  pathname === "/menu" ? "text-on-secondary-container" : "text-on-surface hover:translate-x-1"
                }`}
              >
                {pathname === "/menu" && (
                  <motion.span
                    layoutId="sidebar-active"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    className="absolute inset-0 -z-10 rounded-2xl bg-secondary-container hard-shadow-sm"
                  />
                )}
                <Icon name="grid_view" />
                <span className="font-body text-body-md">Todo el menú</span>
              </Link>
              {menuCategories.map((category) => (
                <Link
                  key={category.slug}
                  href={`/menu/${category.slug}`}
                  className={`relative flex items-center gap-3 rounded-2xl px-4 py-3 font-bold transition-transform ${
                    activeSlug === category.slug ? "text-on-secondary-container" : "text-on-surface hover:translate-x-1"
                  }`}
                >
                  {activeSlug === category.slug && (
                    <motion.span
                      layoutId="sidebar-active"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      className="absolute inset-0 -z-10 rounded-2xl bg-secondary-container hard-shadow-sm"
                    />
                  )}
                  <Icon name={category.icon} />
                  <span className="font-body text-body-md uppercase">{category.shortTitle}</span>
                </Link>
              ))}
              <Link
                href="/contacto"
                className={`relative mt-2 flex items-center gap-3 rounded-2xl px-4 py-3 font-bold uppercase transition-transform ${
                  pathname === "/contacto" ? "text-on-secondary-container" : "text-on-surface hover:translate-x-1"
                }`}
              >
                {pathname === "/contacto" && (
                  <motion.span
                    layoutId="sidebar-active"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    className="absolute inset-0 -z-10 rounded-2xl bg-secondary-container hard-shadow-sm"
                  />
                )}
                <Icon name="storefront" />
                <span className="font-body text-body-md">Contacto</span>
              </Link>
            </nav>
          </div>
        </aside>

        <main className="min-h-[calc(100dvh-4rem)] w-full pb-28 md:pb-0">{children}</main>
      </div>

      <motion.nav
        initial={{ y: 80 }}
        animate={{ y: 0 }}
        transition={{ type: "spring", stiffness: 260, damping: 26, delay: 0.1 }}
        className="fixed bottom-0 left-0 z-40 flex h-20 w-full items-center justify-around rounded-t-xl border-t border-outline-variant bg-secondary-container px-4 pb-[env(safe-area-inset-bottom)] hard-shadow md:hidden"
      >
        <MotionLink
          href="/menu"
          aria-label="Menú"
          whileHover={reduceMotion ? undefined : { scale: 1.15 }}
          whileTap={reduceMotion ? undefined : { scale: 0.85 }}
          className={`rounded-full p-2 ${
            pathname === "/menu"
              ? "bg-primary text-on-primary hard-shadow-sm"
              : "text-on-secondary-container"
          }`}
        >
          <Icon name="grid_view" />
        </MotionLink>
        <motion.a
          href={whatsappLink(defaultWhatsappMessage)}
          target="_blank"
          rel="noreferrer"
          aria-label="Pedir por WhatsApp"
          whileHover={reduceMotion ? undefined : { scale: 1.15 }}
          whileTap={reduceMotion ? undefined : { scale: 0.85 }}
          className="rounded-full bg-primary p-2 text-on-primary hard-shadow-sm"
        >
          <Icon name="chat" filled />
        </motion.a>
        <MotionLink
          href="/contacto"
          aria-label="Contacto"
          whileHover={reduceMotion ? undefined : { scale: 1.15 }}
          whileTap={reduceMotion ? undefined : { scale: 0.85 }}
          className={`rounded-full p-2 ${
            pathname === "/contacto"
              ? "bg-primary text-on-primary hard-shadow-sm"
              : "text-on-secondary-container"
          }`}
        >
          <Icon name="storefront" />
        </MotionLink>
        <motion.button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          aria-label="Volver arriba"
          whileHover={reduceMotion ? undefined : { scale: 1.15 }}
          whileTap={reduceMotion ? undefined : { scale: 0.85 }}
          className="rounded-full p-2 text-on-secondary-container"
        >
          <Icon name="arrow_upward" />
        </motion.button>
      </motion.nav>

      <AnimatePresence>
        {searchOpen && (
          <motion.div
            className="fixed inset-0 z-50 flex items-end justify-center bg-on-surface/60 backdrop-blur-sm md:items-center"
            role="dialog"
            aria-modal="true"
            aria-labelledby="search-title"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSearchOpen(false)}
          >
            <motion.div
              className="flex h-[85dvh] w-full flex-col rounded-t-[32px] border border-outline-variant bg-surface hard-shadow-lg md:h-[80dvh] md:max-w-2xl md:rounded-[32px]"
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "100%" }}
              transition={{ type: "spring", stiffness: 280, damping: 30 }}
              onClick={(event) => event.stopPropagation()}
            >
              <div className="h-3 w-full shrink-0 rounded-t-[28px] border-b border-outline-variant bg-secondary-container" />
              <div className="flex-1 overflow-y-auto px-margin-mobile pb-section-gap pt-6">
                <div className="mx-auto mb-6 h-2 w-16 rounded-full bg-outline-variant md:hidden" />
                <div className="mb-6 flex items-center justify-between">
                  <h2 id="search-title" className="font-headline text-headline-xl text-on-surface">
                    Buscar
                  </h2>
                  <button
                    type="button"
                    onClick={() => setSearchOpen(false)}
                    aria-label="Cerrar búsqueda"
                    className="hard-shadow-sm btn-press rounded-full border border-outline-variant p-2"
                  >
                    <Icon name="close" />
                  </button>
                </div>
                <div className="group relative mb-8 w-full">
                  <span className="material-symbols-outlined absolute left-4 top-1/2 z-10 -translate-y-1/2 text-[28px] text-on-surface-variant transition-colors group-focus-within:text-primary">
                    search
                  </span>
                  <input
                    autoFocus
                    type="text"
                    value={query}
                    onChange={(event) => setQuery(event.target.value)}
                    placeholder="Ej. hamburguesa, waffle, alitas..."
                    className="w-full rounded-xl border border-outline-variant bg-surface-container py-5 pl-14 pr-4 font-body text-body-lg text-on-surface transition-all placeholder:font-body placeholder:text-body-md placeholder:text-on-surface-variant focus:border-primary focus:outline-none"
                  />
                </div>
                {!query.trim() && (
                  <p className="text-center font-body text-body-md text-on-surface-variant">
                    Escribe el nombre de un platillo o ingrediente.
                  </p>
                )}
                {query.trim() && results.length === 0 && (
                  <p className="text-center font-body text-body-md text-on-surface-variant">
                    No encontramos coincidencias. Prueba con otra palabra.
                  </p>
                )}
                <div className="flex flex-col gap-4">
                  {results.map(({ item, category }) => (
                    <Link
                      key={`${category.slug}-${item.name}`}
                      href={`/menu/${category.slug}`}
                      onClick={() => setSearchOpen(false)}
                      className="group flex items-center justify-between rounded-xl border-2 border-on-surface bg-surface-container-low p-card-padding shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-lg"
                    >
                      <div className="flex items-center gap-4">
                        <span className="flex h-12 w-12 items-center justify-center rounded-lg border-2 border-on-surface bg-surface-container-highest">
                          <Icon name={category.icon} className="text-primary" />
                        </span>
                        <div>
                          <h4 className="font-headline text-[20px] text-on-surface group-hover:text-primary">
                            {item.name}
                          </h4>
                          <span className="mt-1 inline-block rounded-full border-2 border-on-surface bg-secondary px-3 py-1 font-body text-label-sticker font-bold uppercase text-on-secondary">
                            {category.shortTitle}
                          </span>
                        </div>
                      </div>
                      <div className="rounded-full border-2 border-on-surface bg-surface px-4 py-1 font-headline text-on-surface">
                        ${item.price}
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </MotionConfig>
  );
}
