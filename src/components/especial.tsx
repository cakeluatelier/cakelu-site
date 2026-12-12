import Link from "next/link"

import { ArrowIcon } from "@/components/icons"
import { Photo } from "@/components/photo"
import { TEMAS, dataCurta, especialAtivo, itemDoPedido } from "@/content/especiais"

function Estrela({ className, style }: { className?: string; style?: React.CSSProperties }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={className} style={style}>
      <path d="M12 0c.6 6.4 5.6 11.4 12 12-6.4.6-11.4 5.6-12 12-.6-6.4-5.6-11.4-12-12 6.4-.6 11.4-5.6 12-12z" fill="currentColor" />
    </svg>
  )
}

const ESTRELAS = [
  { top: "8%", left: "4%", size: 18, o: 0.5 },
  { top: "18%", left: "92%", size: 26, o: 0.35 },
  { top: "62%", left: "2%", size: 14, o: 0.35 },
  { top: "80%", left: "95%", size: 16, o: 0.45 },
  { top: "40%", left: "97%", size: 10, o: 0.5 },
  { top: "4%", left: "60%", size: 12, o: 0.4 },
]

/** Faixa fina no topo de todas as páginas enquanto a data especial estiver valendo. */
export function EspecialFaixa() {
  const e = especialAtivo()
  if (!e) return null
  const t = TEMAS[e.tema]
  return (
    <div data-fim={e.fim} style={{ backgroundColor: t.destaque }} className="text-white">
      <Link href="/#especial" className="mx-auto flex min-h-11 max-w-6xl items-center justify-center gap-2 px-4 py-2 text-center text-xs sm:text-sm">
        <Estrela className="size-3 shrink-0 opacity-80" />
        <span>
          <strong className="font-medium">{e.titulo}:</strong> {e.produtos.length === 1 ? "um doce feito" : `${e.produtos.length} doces feitos`} só nesta época
          {e.pedidosAte ? <span className="hidden sm:inline">. Pedidos até {dataCurta(e.pedidosAte)}</span> : null}
        </span>
        <span className="inline-flex shrink-0 items-center gap-1 font-medium underline underline-offset-4">
          Ver <ArrowIcon className="size-3.5" />
        </span>
      </Link>
    </div>
  )
}

/** Seção de destaque da data especial, logo depois do topo da página inicial. */
export function EspecialSecao() {
  const e = especialAtivo()
  if (!e) return null
  const t = TEMAS[e.tema]
  return (
    <section id="especial" data-fim={e.fim} aria-labelledby="especial-titulo" className="relative scroll-mt-16 overflow-hidden" style={{ backgroundColor: t.fundo }}>
      {ESTRELAS.map((s, i) => (
        <Estrela key={i} className="pointer-events-none absolute hidden sm:block" style={{ top: s.top, left: s.left, width: s.size, height: s.size, opacity: s.o, color: t.enfeite }} />
      ))}
      <div className="relative mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:py-24">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-medium tracking-[0.18em] text-white uppercase" style={{ backgroundColor: t.selo }}>
              <Estrela className="size-3" /> Só nesta época
            </span>
            <h2 id="especial-titulo" className="mt-5 font-serif text-5xl leading-[1.05] tracking-tight sm:text-6xl" style={{ color: t.titulo }}>
              <em>{e.titulo}</em>
            </h2>
            <p className="mt-4 sm:text-lg" style={{ color: t.texto }}>
              {e.chamada}
            </p>
          </div>
          {e.pedidosAte && (
            <div className="rounded-2xl border bg-white/85 px-5 py-4 text-center" style={{ borderColor: t.suave }}>
              <p className="text-xs tracking-[0.18em] text-cocoa-soft uppercase">Pedidos até</p>
              <p className="font-serif text-2xl" style={{ color: t.destaque }}>
                {dataCurta(e.pedidosAte)}
              </p>
            </div>
          )}
        </div>

        <ul className={`mt-12 grid gap-6 ${e.produtos.length === 4 ? "sm:grid-cols-2 lg:grid-cols-4" : e.produtos.length >= 3 ? "md:grid-cols-3" : "md:grid-cols-2"}`}>
          {e.produtos.map((p) => (
            <li key={p.nome} className="group flex flex-col overflow-hidden rounded-[1.75rem] bg-white shadow-lg shadow-cocoa/5">
              <div className="relative aspect-[4/5] overflow-hidden bg-sand">
                <Photo name={p.foto} alt={p.alt} sizes="(min-width: 768px) 33vw, 100vw" className="size-full transition-transform duration-500 group-hover:scale-[1.03]" />
                <span className="absolute top-4 left-4 rounded-full bg-white/90 px-3 py-1 text-xs font-medium backdrop-blur" style={{ color: t.destaque }}>
                  Edição de {e.nome}
                </span>
              </div>
              <div className="flex flex-1 flex-col p-6">
                <h3 className="font-serif text-2xl leading-tight">{p.nome}</h3>
                {p.detalhe && <p className="mt-1 text-xs tracking-wide text-cocoa-soft uppercase">{p.detalhe}</p>}
                <p className="mt-3 flex-1 text-sm leading-relaxed text-cocoa-soft">{p.descricao}</p>
                <Link
                  href={`/orcamento/?tipo=encomenda&produto=${encodeURIComponent(itemDoPedido(e, p))}`}
                  className="mt-6 inline-flex items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-medium text-white transition-opacity hover:opacity-90"
                  style={{ backgroundColor: t.destaque }}
                >
                  Quero este <ArrowIcon className="size-4" />
                </Link>
              </div>
            </li>
          ))}
        </ul>
        <p className="mt-8 text-center text-sm" style={{ color: t.texto }}>Para garantir o seu, peça com antecedência.</p>
      </div>
    </section>
  )
}

/** Esconde a data especial depois do fim, mesmo que o site não tenha sido publicado de novo. */
export const ESCONDE_ESPECIAL_VENCIDO = `(function(){var d=new Date(),h=d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0");document.querySelectorAll("[data-fim]").forEach(function(el){if(el.getAttribute("data-fim")<h)el.remove()})})()`
