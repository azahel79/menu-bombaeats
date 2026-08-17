export const site = {
  name: "Bomba Eats",
  tagline: "Restaurante Familiar",
  whatsappNumber: "522282518373",
  whatsappDisplay: "228 251 8373",
  social: {
    // TODO: reemplazar por la URL exacta de la página de Facebook cuando la tengas a mano.
    facebook: { handle: "Bomba Eats", url: "https://www.facebook.com/search/top?q=Bomba%20Eats" },
    instagram: { handle: "@Bombaeats_", url: "https://instagram.com/Bombaeats_" },
    tiktok: { handle: "@Bombaeats5", url: "https://www.tiktok.com/@Bombaeats5" },
  },
};

export function whatsappLink(message: string) {
  return `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export const defaultWhatsappMessage = "Hola, quiero hacer un pedido en Bomba Eats 🧨";
