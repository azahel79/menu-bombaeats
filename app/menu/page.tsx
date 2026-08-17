import type { Metadata } from "next";
import MenuIndexContent from "./MenuIndexContent";

export const metadata: Metadata = { title: "Menú completo | Bomba Eats" };

export default function MenuIndexPage() {
  return <MenuIndexContent />;
}
