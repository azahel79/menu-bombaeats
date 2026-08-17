import type { Metadata } from "next";
import ContactoContent from "./ContactoContent";

export const metadata: Metadata = { title: "Contacto | Bomba Eats" };

export default function ContactoPage() {
  return <ContactoContent />;
}
