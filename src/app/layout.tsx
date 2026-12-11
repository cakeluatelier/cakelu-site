import type { Metadata, Viewport } from "next"
import { Fraunces, Poppins } from "next/font/google"

import { ESCONDE_ESPECIAL_VENCIDO, EspecialFaixa } from "@/components/especial"
import { Footer } from "@/components/footer"
import { Header } from "@/components/header"
import { WhatsAppFloat } from "@/components/whatsapp-float"
import { SITE, instagramLink } from "@/lib/site"
import "./globals.css"

const fraunces = Fraunces({ subsets: ["latin"], variable: "--font-fraunces", style: ["normal", "italic"], display: "swap" })
const poppins = Poppins({ subsets: ["latin"], weight: ["300", "400", "500", "600"], variable: "--font-poppins", display: "swap" })

const description =
  "Estações Gourmet para casamentos, aniversários, 15 anos e empresas, e bolos, brownies e outros doces sob encomenda, com retirada ou entrega em Brasília."

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: { default: "CakeLu · Estações Gourmet e encomendas de doces em Brasília", template: "%s · CakeLu" },
  description,
  openGraph: {
    type: "website",
    locale: "pt_BR",
    siteName: "CakeLu",
    title: "CakeLu · Estações Gourmet e encomendas de doces em Brasília",
    description,
    images: [{ url: "/fotos/estacao-jardim-800.webp", width: 800, height: 1120, alt: "Estação Gourmet da CakeLu montada em um casamento ao ar livre" }],
  },
}

export const viewport: Viewport = { themeColor: "#fbf6f0" }

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Bakery",
  name: "CakeLu",
  url: SITE.url,
  image: `${SITE.url}/fotos/estacao-jardim.webp`,
  logo: `${SITE.url}/logo.png`,
  telephone: "+55 61 99402-2219",
  address: { "@type": "PostalAddress", addressLocality: "Brasília", addressRegion: "DF", addressCountry: "BR" },
  areaServed: "Brasília e região",
  sameAs: [instagramLink],
  description,
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-BR" className={`${fraunces.variable} ${poppins.variable}`}>
      <body className="font-sans">
        <a href="#conteudo" className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-full focus:bg-cocoa focus:px-4 focus:py-2 focus:text-cream">
          Pular para o conteúdo
        </a>
        <EspecialFaixa />
        <Header />
        <main id="conteudo">{children}</main>
        <Footer />
        <WhatsAppFloat />
        <script dangerouslySetInnerHTML={{ __html: ESCONDE_ESPECIAL_VENCIDO }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </body>
    </html>
  )
}
