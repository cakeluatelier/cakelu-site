import type { Metadata } from "next"

import { SITE, whatsappLink } from "@/lib/site"

export const metadata: Metadata = { title: "Privacidade", description: "Como a CakeLu cuida dos dados enviados pelo site." }

export default function PrivacyPage() {
  return (
    <article className="mx-auto max-w-2xl px-4 pt-10 pb-24 sm:px-6 sm:pt-16">
      <p className="mb-2 text-xs font-medium tracking-[0.22em] text-terracotta uppercase">Privacidade</p>
      <h1 className="font-serif text-4xl leading-tight sm:text-5xl">Como cuidamos dos seus dados</h1>
      <div className="mt-8 space-y-6 leading-relaxed text-cocoa-soft [&_h2]:mt-10 [&_h2]:font-serif [&_h2]:text-2xl [&_h2]:text-cocoa">
        <p>Este site só pede o necessário para responder o seu pedido de orçamento ou encomenda, seguindo a Lei Geral de Proteção de Dados (LGPD).</p>

        <h2>O que coletamos</h2>
        <p>
          Nome, WhatsApp, como você conheceu a CakeLu e as informações do pedido: tipo de evento ou encomenda, data, número de pessoas, estações ou produtos escolhidos e o que você
          escrever no campo de mensagem.
        </p>

        <h2>Para que usamos</h2>
        <p>Para falar com você sobre esse pedido: conferir a data, enviar o orçamento e, se você fechar com a gente, preparar o contrato e organizar o evento ou a encomenda.</p>

        <h2>Com quem compartilhamos</h2>
        <p>Com ninguém. Não vendemos nem repassamos seus dados. Eles ficam guardados no sistema interno da CakeLu, com acesso restrito à nossa equipe.</p>

        <h2>Cookies</h2>
        <p>O site não usa cookies de propaganda nem ferramentas de rastreamento.</p>

        <h2>Seus direitos</h2>
        <p>
          Você pode pedir a qualquer momento para ver, corrigir ou apagar seus dados. É só chamar no{" "}
          <a href={whatsappLink("Oi, CakeLu! Quero falar sobre os meus dados.")} target="_blank" rel="noopener noreferrer" className="text-terracotta underline">
            WhatsApp {SITE.whatsappLabel}
          </a>
          .
        </p>
      </div>
    </article>
  )
}
