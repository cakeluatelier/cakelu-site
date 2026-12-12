"use client"

import Link from "next/link"
import { useEffect, useState } from "react"

import { DEPOIMENTOS } from "@/content/depoimentos"

const NAV = [
  { href: "/#eventos", label: "Eventos" },
  { href: "/#encomendas", label: "Encomendas" },
  { href: "/#como-funciona", label: "Como funciona" },
  { href: "/#fotos", label: "Fotos" },
  { href: "/#depoimentos", label: "Depoimentos" },
  { href: "/#duvidas", label: "Dúvidas" },
].filter((item) => item.href !== "/#depoimentos" || DEPOIMENTOS.length > 0) // a seção só existe quando houver recados

export function Header() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  return (
    <header className={`sticky top-0 z-40 transition-colors ${scrolled || open ? "border-b border-sand-deep/70 bg-cream/95 backdrop-blur" : "bg-cream/0"}`}>
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <Link href="/" aria-label="CakeLu, página inicial" className="flex min-h-11 shrink-0 items-center">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/logo.png" alt="CakeLu" width={117} height={40} className="h-8 w-auto sm:h-9" />
        </Link>

        <nav aria-label="Principal" className="hidden items-center gap-7 text-sm text-cocoa-soft lg:flex">
          {NAV.map((item) => (
            <a key={item.href} href={item.href} className="inline-flex min-h-11 items-center transition-colors hover:text-terracotta">
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Link
            href="/orcamento/"
            onClick={() => setOpen(false)}
            className="inline-flex min-h-11 items-center rounded-full bg-terracotta px-4 text-sm font-medium text-white shadow-sm transition-colors hover:bg-terracotta-dark sm:px-5"
          >
            Fazer orçamento
          </Link>
          <button
            type="button"
            className="flex size-11 items-center justify-center rounded-full text-cocoa hover:bg-sand lg:hidden"
            aria-expanded={open}
            aria-controls="menu-celular"
            aria-label={open ? "Fechar menu" : "Abrir menu"}
            onClick={() => setOpen((v) => !v)}
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
              {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
            </svg>
          </button>
        </div>
      </div>

      {open && (
        <nav id="menu-celular" aria-label="Principal" className="border-t border-sand-deep/70 px-4 pb-5 lg:hidden">
          <ul className="flex flex-col">
            {NAV.map((item) => (
              <li key={item.href}>
                <a href={item.href} onClick={() => setOpen(false)} className="block border-b border-sand py-3.5 text-base text-cocoa">
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  )
}
