export const SUPPORT_PHONE = "+447472434583";
export const SUPPORT_WHATSAPP_URL = "https://wa.me/447472434583";

export function getWhatsAppUrl(message?: string): string {
  return message
    ? `${SUPPORT_WHATSAPP_URL}?text=${encodeURIComponent(message)}`
    : SUPPORT_WHATSAPP_URL;
}

export const LEGAL_LINKS = [
  { href: "/terms-of-service/", label: "Terms of Service" },
  { href: "/privacy-policy/", label: "Privacy Policy" },
  { href: "/refund-policy/", label: "Refund Policy" },
  { href: "/dmca/", label: "DMCA Policy" },
] as const;
