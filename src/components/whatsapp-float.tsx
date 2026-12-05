"use client"

import { usePathname } from "next/navigation"

import { whatsappLink } from "@/lib/site"
import { WhatsAppIcon } from "./icons"

/** Botão fixo do WhatsApp. Some na página de orçamento para não cobrir os campos. */
export function WhatsAppFloat() {
  const pathname = usePathname()
  if (pathname?.startsWith("/orcamento")) return null
  return (
    <a
      href={whatsappLink("Oi, CakeLu! Vim pelo site e queria tirar uma dúvida.")}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Conversar com a CakeLu no WhatsApp"
      className="fixed right-4 bottom-4 z-40 flex size-14 items-center justify-center rounded-full bg-[#25d366] text-white shadow-lg shadow-cocoa/20 transition-transform hover:scale-105 sm:right-6 sm:bottom-6"
    >
      <WhatsAppIcon className="size-7" />
    </a>
  )
}
