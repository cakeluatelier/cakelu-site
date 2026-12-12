import type { Metadata } from "next"
import { Suspense } from "react"

import { QuoteWizard } from "@/components/quote-wizard"

export const metadata: Metadata = {
  title: "Fazer orçamento",
  description: "Peça o orçamento da Estação Gourmet para o seu evento ou faça uma encomenda de bolos, brownies e outros doces. A resposta vem pelo WhatsApp.",
}

export default function QuotePage() {
  return (
    // Altura mínima de uma tela: o formulário só aparece depois de carregar e o rodapé não pula.
    <div className="mx-auto min-h-svh max-w-2xl px-4 pt-8 pb-24 sm:px-6 sm:pt-14">
      <p className="mb-2 text-xs font-medium tracking-[0.22em] text-terracotta-dark uppercase">Orçamento</p>
      <h1 className="font-serif text-4xl leading-tight tracking-tight sm:text-5xl">Peça seu orçamento</h1>
      <p className="mt-3 mb-10 text-cocoa-soft">Leva uns dois minutos. A resposta vem pelo WhatsApp, sem compromisso.</p>
      <Suspense fallback={<div className="h-96 animate-pulse rounded-3xl bg-sand" />}>
        <QuoteWizard />
      </Suspense>
    </div>
  )
}
