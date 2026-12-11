/**
 * Produtos de datas comemorativas (Natal, Páscoa, Dia das Crianças...).
 *
 * Como usar:
 * 1. Coloque as fotos em public/fotos (nome-800.webp e nome.webp).
 * 2. Adicione a data especial na lista ESPECIAIS abaixo.
 * 3. O site mostra a faixa no topo e a seção especial entre `inicio` e `fim`,
 *    e some sozinho depois de `fim`. Os produtos entram como opção no orçamento de encomenda.
 *
 * Datas no formato AAAA-MM-DD.
 */
export type Tema = "natal" | "pascoa" | "criancas"

export type ProdutoEspecial = {
  nome: string
  descricao: string
  /** nome da foto em public/fotos, sem o "-800.webp" */
  foto: string
  alt: string
  /** ex.: "Serve 10 pessoas" ou "Caixa com 6" */
  detalhe?: string
}

export type Especial = {
  /** nome curto, usado no orçamento: "Natal: Panetone trufado" */
  nome: string
  tema: Tema
  titulo: string
  chamada: string
  inicio: string
  fim: string
  /** último dia para fazer o pedido, mostrado no site */
  pedidosAte?: string
  produtos: ProdutoEspecial[]
}

export const ESPECIAIS: Especial[] = [
  {
    nome: "Natal",
    tema: "natal",
    titulo: "Natal CakeLu",
    chamada: "Quatro doces que a gente faz só nesta época, para a ceia, para a sobremesa da família e para presentear.",
    inicio: "2026-12-01",
    fim: "2026-12-17",
    pedidosAte: "2026-12-17",
    produtos: [
      {
        nome: "Pérola Rouge",
        descricao: "Morangos frescos, creme branco de chocolate, geleia artesanal de frutas vermelhas e panetone ou chocotone.",
        foto: "natal-perola-rouge",
        alt: "Pérola Rouge na taça, com camadas de creme, morangos e geleia de frutas vermelhas",
      },
      {
        nome: "Pavê Tropical Supreme",
        descricao: "Frutas tropicais (morango, uva, abacaxi, manga e maracujá) com creme de chocolate branco e biscoito champanhe.",
        foto: "natal-pave-tropical",
        alt: "Pavê Tropical Supreme com frutas picadas, creme branco e maracujá por cima",
      },
      {
        nome: "Pavê de Uva com Ganache Dupla",
        descricao: "Chocolate branco e chocolate ao leite, biscoito champanhe e uvas frescas.",
        foto: "natal-pave-uva",
        alt: "Pavê de Uva com Ganache Dupla, com camadas de creme branco, chocolate e uvas verdes",
      },
      {
        nome: "Torta Tartelete de Chocolate",
        descricao: "Ganache de café e uvas frescas.",
        foto: "natal-torta-tartelete",
        alt: "Torta Tartelete de Chocolate decorada com ganache e uvas verdes",
      },
    ],
  },
]

/** Só para a versão de teste: mostra como fica, com fotos e nomes de exemplo. Nunca vai para o ar. */
const EXEMPLO: Especial = {
  nome: "Natal",
  tema: "natal",
  titulo: "Natal CakeLu",
  chamada: "Três doces que a gente faz só nesta época, para a ceia, para a sobremesa da família e para presentear.",
  inicio: "2026-12-01",
  fim: "2026-12-25",
  pedidosAte: "2026-12-20",
  produtos: [
    { nome: "Produto de exemplo 1", descricao: "Aqui vai a descrição do primeiro produto de Natal, com sabor e tamanho.", foto: "bolo-morango", alt: "Foto de exemplo", detalhe: "Serve 10 pessoas" },
    { nome: "Produto de exemplo 2", descricao: "Aqui vai a descrição do segundo produto de Natal.", foto: "brownie-recheado", alt: "Foto de exemplo", detalhe: "Caixa com 6" },
    { nome: "Produto de exemplo 3", descricao: "Aqui vai a descrição do terceiro produto de Natal.", foto: "docinhos", alt: "Foto de exemplo", detalhe: "Caixa com 12" },
  ],
}

function hojeISO() {
  const d = new Date()
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`
}

/** A data especial que está valendo hoje (no momento do build), se houver. */
export function especialAtivo(): Especial | null {
  const lista = process.env.NEXT_PUBLIC_DEMO_ESPECIAL === "1" ? [EXEMPLO, ...ESPECIAIS] : ESPECIAIS
  const hoje = hojeISO()
  return lista.find((e) => e.produtos.length > 0 && e.inicio <= hoje && hoje <= e.fim) ?? null
}

/** Como o produto chega na plataforma de gestão. */
export const itemDoPedido = (especial: Especial, produto: ProdutoEspecial) => `${especial.nome}: ${produto.nome}`.slice(0, 60)

export const dataCurta = (iso: string) => {
  const [, m, d] = iso.split("-").map(Number)
  const meses = ["janeiro", "fevereiro", "março", "abril", "maio", "junho", "julho", "agosto", "setembro", "outubro", "novembro", "dezembro"]
  return `${d} de ${meses[m - 1]}`
}

/**
 * fundo: cor da seção · titulo: cor do título · texto: cor dos textos da seção · enfeite: estrelinhas
 * destaque: botões, faixa do topo e selos dos cartões · selo: etiqueta "Só nesta época" · suave: borda do quadro de prazo
 */
export const TEMAS: Record<Tema, { fundo: string; titulo: string; texto: string; enfeite: string; destaque: string; suave: string; selo: string }> = {
  natal: { fundo: "#5f7a62", titulo: "#f3e7da", texto: "rgba(251, 246, 240, 0.88)", enfeite: "#f3e7da", destaque: "#9b3b36", suave: "#e7d3c4", selo: "#9b3b36" },
  pascoa: { fundo: "#f5eef6", titulo: "#8a5a83", texto: "#6e5a52", enfeite: "#8a5a83", destaque: "#8a5a83", suave: "#e6d8e8", selo: "#c08a3e" },
  criancas: { fundo: "#eef4f7", titulo: "#3f6f8a", texto: "#6e5a52", enfeite: "#3f6f8a", destaque: "#3f6f8a", suave: "#d6e6ee", selo: "#d08a4a" },
}
