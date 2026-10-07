const env = import.meta.env;

export interface BusinessConfig {
  name: string;
  /** True while the brand name is a stand-in that must be replaced before launch. */
  isPlaceholderBrand: boolean;
  contact: {
    whatsappNumber: string;
    email: string;
    bookingUrl: string;
    formEndpoint: string;
  };
}

export const business: BusinessConfig = {
  name: "Lumen",
  isPlaceholderBrand: true,
  contact: {
    whatsappNumber: (env.VITE_WHATSAPP_NUMBER ?? "").replace(/\D/g, ""),
    email: env.VITE_CONTACT_EMAIL ?? "",
    bookingUrl: env.VITE_BOOKING_URL ?? "",
    formEndpoint: env.VITE_CONTACT_ENDPOINT ?? "",
  },
};

export function whatsappLink(message: string): string | null {
  const { whatsappNumber } = business.contact;
  if (!whatsappNumber) return null;
  return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
}
