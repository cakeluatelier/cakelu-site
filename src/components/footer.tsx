import Link from "next/link"

import { SITE, instagramLink, whatsappLink } from "@/lib/site"
import { InstagramIcon, WhatsAppIcon } from "./icons"

export function Footer() {
  return (
    <footer className="border-t border-sand-deep bg-sand/60">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-[1.4fr_1fr_1fr]">
        <div className="space-y-3">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/logo.png" alt="CakeLu" width={117} height={40} className="h-9 w-auto" />
          <p className="max-w-xs text-sm text-cocoa-soft">Estações Gourmet para eventos e doces sob encomenda em {SITE.city}.</p>
        </div>
        <div>
          <h2 className="mb-1 text-xs font-medium tracking-[0.18em] text-cocoa-soft uppercase">Fale com a gente</h2>
          <ul className="text-sm">
            <li>
              <a href={whatsappLink("Oi, CakeLu! Vim pelo site.")} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-2 hover:text-terracotta">
                <WhatsAppIcon className="size-4" /> {SITE.whatsappLabel}
              </a>
            </li>
            <li>
              <a href={instagramLink} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-2 hover:text-terracotta">
                <InstagramIcon className="size-4" /> @{SITE.instagram}
              </a>
            </li>
          </ul>
        </div>
        <div>
          <h2 className="mb-1 text-xs font-medium tracking-[0.18em] text-cocoa-soft uppercase">Site</h2>
          <ul className="text-sm">
            <li>
              <Link href="/orcamento/" className="inline-flex min-h-11 items-center hover:text-terracotta">
                Fazer orçamento
              </Link>
            </li>
            <li>
              <Link href="/#duvidas" className="inline-flex min-h-11 items-center hover:text-terracotta">
                Dúvidas frequentes
              </Link>
            </li>
            <li>
              <Link href="/privacidade/" className="inline-flex min-h-11 items-center hover:text-terracotta">
                Privacidade
              </Link>
            </li>
          </ul>
        </div>
      </div>
      <p className="border-t border-sand-deep/70 py-5 text-center text-xs text-cocoa-soft">© {new Date().getFullYear()} CakeLu · Brasília/DF</p>
    </footer>
  )
}
