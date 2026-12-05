/** Dados fixos da CakeLu usados no site. */
export const SITE = {
  name: "CakeLu",
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? "https://cakelu.netlify.app").replace(/\/$/, ""),
  apiUrl: (process.env.NEXT_PUBLIC_API_URL ?? "https://cakelu-admin.netlify.app").replace(/\/$/, ""),
  whatsappDigits: "5561994022219",
  whatsappLabel: "(61) 99402-2219",
  instagram: "cakelu.atelier",
  city: "Brasília/DF",
}

export function whatsappLink(text?: string) {
  return `https://wa.me/${SITE.whatsappDigits}${text ? `?text=${encodeURIComponent(text)}` : ""}`
}

export const instagramLink = `https://www.instagram.com/${SITE.instagram}/`
