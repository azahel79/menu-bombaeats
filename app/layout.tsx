import type { Metadata } from "next";
import { Caveat, Fredoka, Nunito_Sans } from "next/font/google";
import "./globals.css";
import AppShell from "./AppShell";

const fredoka = Fredoka({
  variable: "--font-fredoka",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  display: "swap",
});

const nunitoSans = Nunito_Sans({
  variable: "--font-nunito-sans",
  subsets: ["latin"],
  display: "swap",
});

const caveat = Caveat({
  variable: "--font-caveat",
  subsets: ["latin"],
  weight: ["600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Bomba Eats | Menú Digital",
  description:
    "Menú digital de Bomba Eats, restaurante familiar de comida rápida: hamburguesas, alitas, waffles, papas, frappés y más. Servicio a domicilio, pide por WhatsApp.",
  applicationName: "Bomba Eats",
  keywords: [
    "Bomba Eats",
    "comida rápida",
    "hamburguesas",
    "alitas",
    "waffles",
    "menú digital",
    "servicio a domicilio",
  ],
  formatDetection: { telephone: true },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="es"
      className={`${fredoka.variable} ${nunitoSans.variable} ${caveat.variable}`}
    >
      <head>
        <link
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@20..48,100..700,0..1,-50..200&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="font-body antialiased">
        <AppShell>{children}</AppShell>
      </body>
    </html>
  );
}
