import { site } from "./site";

/**
 * Pakistani style number formatting (lakh grouping):
 * 75000 -> "Rs 75,000", 100000 -> "Rs 1,00,000"
 */
export function formatPKR(amount: number): string {
  const s = Math.round(amount).toString();
  if (s.length <= 3) return `Rs ${s}`;
  const last3 = s.slice(-3);
  const rest = s.slice(0, -3).replace(/\B(?=(\d{2})+(?!\d))/g, ",");
  return `Rs ${rest},${last3}`;
}

/** WhatsApp link with prefilled message */
export function whatsappLink(message: string = site.defaultWhatsAppMessage): string {
  return `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

/** Call link */
export const telLink = `tel:${site.phoneE164}`;

/** Product + size ke liye ready WhatsApp message */
export function productMessage(productShortName: string, sizeLabel?: string, rent = false): string {
  if (rent) {
    return `Assalam o Alaikum, mujhe ${productShortName} costume rent par chahiye. Event ki date: ___ City: ___`;
  }
  return sizeLabel
    ? `Assalam o Alaikum, mujhe ${productShortName} ${sizeLabel} costume ki detail chahiye`
    : `Assalam o Alaikum, mujhe ${productShortName} costume ki detail chahiye`;
}
