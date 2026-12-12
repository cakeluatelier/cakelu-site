import type { Metadata } from "next"
import Link from "next/link"

export const metadata: Metadata = { title: "Página não encontrada", robots: { index: false } }

export default function NotFound() {
  return (
    <div className="mx-auto max-w-xl px-4 py-28 text-center">
      <h1 className="font-serif text-4xl">Página não encontrada</h1>
      <p className="mt-3 text-cocoa-soft">Esse endereço não existe por aqui.</p>
      <Link href="/" className="mt-8 inline-flex rounded-full bg-terracotta px-6 py-3 text-sm font-medium text-white hover:bg-terracotta-dark">
        Voltar ao início
      </Link>
    </div>
  )
}
