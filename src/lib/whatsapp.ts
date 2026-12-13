import { contact, whatsappMessages } from "@/data/site";

export type WhatsappTipo = keyof typeof whatsappMessages;

/** Link de WhatsApp con mensaje armado. Sin tipo → mensaje general. */
export function whatsappLink(tipo: WhatsappTipo = "general"): string {
  return whatsappTextLink(whatsappMessages[tipo]);
}

/** Link de WhatsApp con un texto libre (lo usa el mini formulario). */
export function whatsappTextLink(text: string): string {
  return `https://wa.me/${contact.whatsappNumber}?text=${encodeURIComponent(text)}`;
}
