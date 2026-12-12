import Link from "next/link"
import { preload } from "react-dom"

import { EspecialSecao } from "@/components/especial"
import { ArrowIcon, CheckIcon, InstagramIcon, WhatsAppIcon } from "@/components/icons"
import { Photo } from "@/components/photo"
import { DEPOIMENTOS } from "@/content/depoimentos"
import { SITE, instagramLink, whatsappLink } from "@/lib/site"

const DOORS = [
  {
    id: "eventos",
    eyebrow: "Para eventos",
    title: "Estação Gourmet",
    text: "Casamentos, aniversários, 15 anos e empresas. A gente monta a estação e serve os convidados à vontade.",
    photo: "estacao-jardim",
    /** a foto é em pé: mostra o balcão com a logo, não o ombrelone */
    foco: "object-[50%_92%]",
    alt: "Estação Gourmet da CakeLu montada em um casamento ao ar livre, com ombrelone e luzes",
    cta: "Orçamento para evento",
    tipo: "evento",
  },
  {
    id: "encomendas",
    eyebrow: "Sob encomenda",
    title: "Doces para a sua data",
    text: "Bolos, brownies, docinhos e o que mais a sua data pedir. Com retirada ou entrega.",
    photo: "bolo-morango",
    alt: "Bolo de chocolate com morangos e brownie por cima",
    foco: "",
    cta: "Pedir uma encomenda",
    tipo: "encomenda",
  },
]

const EVENT_FACTS = [
  { title: "Estrutura própria", text: "Balcão, ombrelone, cardápio e equipe uniformizada." },
  { title: "À vontade", text: "Os convidados se servem quantas vezes quiserem." },
  { title: "Cobrança por pessoa", text: "Você sabe o valor pelo número de convidados." },
]

const ORDER_FACTS = [
  { title: "Feito para a sua data", text: "Cada pedido é preparado para o dia combinado." },
  { title: "Retirada ou entrega", text: "Você escolhe no pedido." },
  { title: "1 semana de antecedência", text: "Para datas mais próximas, fale com a gente no WhatsApp." },
]

const STATIONS = [
  {
    name: "Estação de Brownies",
    photo: "brownie-servindo",
    alt: "Brownie sendo servido no copo na Estação de Brownies",
    text: "Brownie servido no copo, com coberturas e toppings que o convidado escolhe na hora.",
  },
  {
    name: "Monte Seu Bolo",
    photo: "monte-seu-bolo",
    alt: "Bolo montado na estação Monte Seu Bolo, com recheio, calda de frutas vermelhas, morango e confeitos",
    text: "Cada convidado monta o seu: massa, recheio, cobertura e toppings. Red velvet, chocolate e baunilha são as massas mais pedidas.",
  },
  {
    name: "Festival de Tortas em Fatias",
    photo: "tortas-fatias",
    alt: "Tortas com chantininho e frutas cortadas em fatias",
    text: "Várias tortas servidas em fatias, para quem gosta de provar um pouco de cada. A estação mais nova da casa.",
  },
]

const PRODUCTS = [
  {
    name: "Bolos",
    photo: "bolos",
    alt: "Bolos decorados com frutas e chocolate sobre a mesa",
    text: "Massa de baunilha, chocolate ou red velvet, com o recheio que você escolher e cobertura de chantininho.",
  },
  {
    name: "Brownies",
    photo: "brownie-recheado",
    alt: "Brownie recheado embalado com o adesivo da CakeLu",
    text: "Brownies recheados e embalados um a um. Bons para presentear e para lembrancinha.",
  },
  {
    name: "Doces",
    photo: "doces-fatia",
    alt: "Fatia de chocolate com chantininho e morangos",
    text: "Fatias, docinhos e sobremesas para a mesa da festa ou para presentear.",
  },
]

const MENU = [
  { title: "Massas", items: "Baunilha, chocolate e red velvet" },
  { title: "Recheios tradicionais", items: "Ninho, brigadeiro, doce de leite e coco" },
  { title: "Recheios combinados", items: "Romeu e julieta, ninho com brigadeiro" },
  { title: "Com frutas", items: "Ninho com morango, ameixa, abacaxi ou maracujá; doce de leite com ameixa ou morango" },
]

const STEPS_EVENT = [
  { title: "Conte sobre a festa", text: "Data, número de convidados e as estações que te interessam. Leva uns dois minutos." },
  { title: "Receba o orçamento", text: "A gente confere a data e manda a proposta pelo WhatsApp, com um link para você ver tudo com calma." },
  { title: "Escolha os sabores e assine", text: "No mesmo link você aprova, escolhe massas, coberturas e toppings e assina o contrato online." },
  { title: "No dia, é com a gente", text: "Chegamos antes, montamos a estação e servimos os convidados durante o horário combinado." },
]

const STEPS_ORDER = [
  { title: "Faça o pedido", text: "Diga o que quer, para quando e para quantas pessoas, com pelo menos uma semana de antecedência." },
  { title: "Combine os detalhes", text: "Pelo WhatsApp a gente acerta sabor, tamanho e valor." },
  { title: "Confirme com o sinal", text: "O sinal garante o seu pedido na nossa produção." },
  { title: "Retire ou receba", text: "Na data marcada, do jeito que você escolheu." },
]

/** Meio a meio: eventos e encomendas intercalados. Sem repetir foto que já aparece em outra seção. */
const GALLERY = [
  { name: "estacao-ombrelone", alt: "Estação Gourmet com ombrelone em um salão decorado com plantas" },
  { name: "brownie-cubas", alt: "Cubas com brownie e coberturas na estação" },
  { name: "torta-morango", alt: "Torta com chantininho e geleia de frutas vermelhas" },
  { name: "balcao", alt: "Balcão iluminado da CakeLu montado em um evento" },
  { name: "bastidores", alt: "Bolo recebendo a cobertura de chantininho na cozinha da CakeLu" },
  { name: "docinhos", alt: "Massas de chocolate, red velvet e baunilha em uma boleira de vidro" },
]

const FAQ = [
  {
    title: "Eventos",
    items: [
      {
        q: "As estações são à vontade?",
        a: "Sim. Os convidados se servem quantas vezes quiserem durante o horário combinado, e a gente leva os ingredientes de acordo com o número de convidados.",
      },
      { q: "Como é feita a cobrança?", a: "Por pessoa. O valor depende das estações escolhidas e do número de convidados." },
      { q: "O que vocês levam para o evento?", a: "Estrutura própria: o balcão da Estação Gourmet, ombrelone, cardápio impresso, embalagens e a nossa equipe uniformizada." },
      { q: "Posso escolher os sabores?", a: "Pode. Depois de aprovar o orçamento, você escolhe massas, coberturas e toppings de cada estação, dentro do que o pacote inclui." },
      { q: "Como garanto a minha data?", a: "A data fica reservada quando o contrato é assinado e a entrada é paga. Por isso, quanto antes você pedir o orçamento, melhor." },
      { q: "Quais são as formas de pagamento?", a: "Uma entrada para reservar a data. O restante pode ser no Pix, à vista ou em até 3x sem juros, ou no cartão de crédito em até 12x." },
    ],
  },
  {
    title: "Encomendas",
    items: [
      {
        q: "Com quanta antecedência preciso pedir?",
        a: "Pelo menos uma semana antes da data. Se for para antes disso, chama a gente no WhatsApp que a gente vê se ainda cabe na produção.",
      },
      { q: "Fazem entrega?", a: "Sim. No pedido você escolhe retirada ou entrega, e a gente combina o endereço e o horário pelo WhatsApp." },
      { q: "Quais sabores vocês fazem?", a: "As massas são baunilha, chocolate e red velvet, com os recheios do nosso cardápio. A cobertura é de chantininho." },
      { q: "Como confirmo a minha encomenda?", a: "Depois de combinar os detalhes pelo WhatsApp, o pedido fica confirmado com o pagamento do sinal." },
    ],
  },
  {
    title: "Geral",
    items: [{ q: "Vocês atendem fora de Brasília?", a: "Atendemos Brasília e região. Se for mais longe, chama a gente no WhatsApp que a gente conversa." }],
  },
]

function Eyebrow({ children }: { children: React.ReactNode }) {
  return <p className="mb-3 text-xs font-medium tracking-[0.22em] text-terracotta-dark uppercase">{children}</p>
}

function CtaLink({ href, children, variant = "solid" }: { href: string; children: React.ReactNode; variant?: "solid" | "ghost" }) {
  return (
    <Link
      href={href}
      className={
        variant === "solid"
          ? "inline-flex items-center gap-2 rounded-full bg-terracotta px-6 py-3 text-sm font-medium text-white shadow-sm transition-colors hover:bg-terracotta-dark"
          : "inline-flex items-center gap-2 rounded-full border border-cocoa/20 px-6 py-3 text-sm font-medium text-cocoa transition-colors hover:border-terracotta hover:text-terracotta"
      }
    >
      {children}
    </Link>
  )
}

function Facts({ facts }: { facts: { title: string; text: string }[] }) {
  return (
    <ul className="mt-8 grid gap-5 sm:grid-cols-3">
      {facts.map((fact) => (
        <li key={fact.title} className="flex gap-3">
          <span className="mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full bg-blush text-terracotta-dark">
            <CheckIcon className="size-3.5" />
          </span>
          <span>
            <span className="block text-[15px] font-medium sm:text-base">{fact.title}</span>
            <span className="block text-[15px] text-cocoa-soft sm:text-base">{fact.text}</span>
          </span>
        </li>
      ))}
    </ul>
  )
}

/** Encomendas: os mesmos fatos em faixa, para não repetir a fileira de checks dos eventos. */
function FactStrip({ facts }: { facts: { title: string; text: string }[] }) {
  return (
    <dl className="mt-10 grid divide-y divide-sand-deep border-y border-sand-deep sm:grid-cols-3 sm:divide-x sm:divide-y-0">
      {facts.map((fact) => (
        <div key={fact.title} className="py-5 sm:px-6 sm:first:pl-0 sm:last:pr-0">
          <dt className="font-serif text-xl text-terracotta-dark">{fact.title}</dt>
          <dd className="mt-1 text-[15px] leading-relaxed text-cocoa-soft sm:text-base">{fact.text}</dd>
        </div>
      ))}
    </dl>
  )
}

function Cards({ items }: { items: { name: string; photo: string; alt: string; text: string }[] }) {
  return (
    <ul className="mt-12 grid gap-8 md:grid-cols-3">
      {items.map((item) => (
        <li key={item.name} className="group">
          <div className="aspect-[4/5] overflow-hidden rounded-3xl bg-sand">
            <Photo name={item.photo} alt={item.alt} sizes="(min-width: 768px) 33vw, 100vw" className="size-full transition-transform duration-500 group-hover:scale-[1.03]" />
          </div>
          <h3 className="mt-5 font-serif text-2xl">{item.name}</h3>
          <p className="mt-2 text-[15px] leading-relaxed text-cocoa-soft sm:text-base">{item.text}</p>
        </li>
      ))}
    </ul>
  )
}

/** Eventos: uma estação por linha, foto grande alternando de lado. */
function Stations({ items }: { items: { name: string; photo: string; alt: string; text: string }[] }) {
  return (
    <ol className="mt-14 space-y-12 lg:space-y-16">
      {items.map((item, i) => (
        <li key={item.name} className="grid items-center gap-6 md:grid-cols-2 md:gap-12">
          <div className={`aspect-[4/3] overflow-hidden rounded-3xl bg-sand ${i % 2 === 1 ? "md:order-2" : ""}`}>
            <Photo name={item.photo} alt={item.alt} sizes="(min-width: 768px) 50vw, 100vw" className="size-full" />
          </div>
          <div className="max-w-md">
            <span aria-hidden="true" className="font-serif text-5xl leading-none text-salmon">
              0{i + 1}
            </span>
            <h3 className="mt-3 font-serif text-3xl leading-tight">{item.name}</h3>
            <p className="mt-3 leading-relaxed text-cocoa-soft">{item.text}</p>
          </div>
        </li>
      ))}
    </ol>
  )
}

export default function Home() {
  // A primeira foto é o maior elemento da tela: o navegador começa a baixá-la junto com a página.
  const primeira = DOORS[0].photo
  preload(`/fotos/${primeira}-800.webp`, {
    as: "image",
    imageSrcSet: `/fotos/${primeira}-800.webp 800w, /fotos/${primeira}.webp 1600w`,
    imageSizes: "(min-width: 768px) 50vw, 100vw",
    fetchPriority: "high",
  })

  return (
    <>
      {/* Início: duas portas do mesmo tamanho, eventos e encomendas */}
      <section id="inicio" className="relative overflow-hidden">
        <div className="mx-auto max-w-6xl px-4 pt-8 pb-16 sm:px-6 lg:pt-14 lg:pb-20">
          <div className="flex items-end justify-between gap-8">
            <div className="max-w-3xl">
              <Eyebrow>Eventos · Encomendas · Brasília</Eyebrow>
              <h1 className="font-serif text-[2.6rem] leading-[1.05] font-normal tracking-tight text-cocoa sm:text-6xl">
                Sabor que faz parte <em className="text-terracotta">da celebração.</em>
              </h1>
              <p className="mt-6 max-w-xl text-base leading-relaxed text-cocoa-soft sm:text-lg">
                A CakeLu monta Estações Gourmet nos eventos e prepara bolos, brownies e outros doces sob encomenda. Escolha por onde começar.
              </p>
            </div>
            {/* A Lu, assinatura da marca */}
            <div className="relative hidden shrink-0 md:block">
              <div aria-hidden="true" className="absolute inset-x-2 bottom-0 top-8 rounded-full bg-blush" />
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/ilustra.png" alt="Ilustração da Lu, da CakeLu, de touca de confeiteira" width={512} height={537} className="relative w-44 -rotate-3 lg:w-56" />
            </div>
          </div>
          <ul className="mt-10 grid gap-5 md:grid-cols-2 lg:gap-8">
            {DOORS.map((door, i) => (
              <li key={door.id} className="flex flex-col overflow-hidden rounded-[2rem] bg-sand/60 shadow-xl shadow-cocoa/5">
                <a href={`#${door.id}`} className="group relative block aspect-square overflow-hidden bg-sand" aria-label={`Ver ${door.title}`}>
                  <Photo name={door.photo} alt={door.alt} sizes="(min-width: 768px) 50vw, 100vw" className={`size-full transition-transform duration-500 group-hover:scale-[1.03] ${door.foco}`} priority={i === 0} />
                </a>
                <div className="flex flex-1 flex-col p-6 sm:p-8">
                  <Eyebrow>{door.eyebrow}</Eyebrow>
                  <h2 className="font-serif text-3xl leading-tight tracking-tight sm:text-4xl">{door.title}</h2>
                  <p className="mt-3 flex-1 text-cocoa-soft">{door.text}</p>
                  <div className="mt-6">
                    <CtaLink href={`/orcamento/?tipo=${door.tipo}`}>
                      {door.cta} <ArrowIcon className="size-4" />
                    </CtaLink>
                  </div>
                </div>
              </li>
            ))}
          </ul>
          <p className="mt-5 text-xs text-cocoa-soft">Resposta pelo WhatsApp, sem compromisso.</p>
        </div>
      </section>

      {/* Data comemorativa (Natal, Páscoa...), só aparece quando houver */}
      <EspecialSecao />

      {/* Eventos */}
      <section id="eventos" className="scroll-mt-16 border-t border-sand-deep/70">
        <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:py-24">
          <div className="max-w-2xl">
            <Eyebrow>Para eventos</Eyebrow>
            <h2 className="font-serif text-4xl leading-tight tracking-tight sm:text-5xl">Estações Gourmet</h2>
            <p className="mt-4 text-cocoa-soft sm:text-lg">
              Para casamentos, aniversários, 15 anos, confraternizações e eventos corporativos. Você escolhe uma ou mais estações e a gente cuida de montar, servir e desmontar.
            </p>
          </div>
          <Facts facts={EVENT_FACTS} />
          <Stations items={STATIONS} />
          <div className="mt-10">
            <CtaLink href="/orcamento/?tipo=evento">
              Orçamento para o meu evento <ArrowIcon className="size-4" />
            </CtaLink>
          </div>
        </div>
      </section>

      {/* Encomendas */}
      <section id="encomendas" className="scroll-mt-16 bg-sand/60">
        <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:py-24">
          <div className="max-w-2xl">
            <Eyebrow>Sob encomenda</Eyebrow>
            <h2 className="font-serif text-4xl leading-tight tracking-tight sm:text-5xl">Doces para a sua data</h2>
            <p className="mt-4 text-cocoa-soft sm:text-lg">Para o aniversário, para presentear, para a mesa da festa ou para a mesa de casa. Bolos, brownies e docinhos são os mais pedidos, mas não paramos neles: se você tem outra ideia, conte no pedido e a gente vê com você.</p>
          </div>
          <FactStrip facts={ORDER_FACTS} />
          <Cards items={PRODUCTS} />

          <div className="mt-14 grid gap-8 rounded-[2rem] bg-cream p-6 sm:p-10 lg:grid-cols-[1fr_1.6fr] lg:gap-14">
            <div>
              <h3 className="font-serif text-4xl leading-tight">Cardápio de bolos</h3>
              <p className="mt-3 text-cocoa-soft">Escolha a massa e o recheio. A cobertura é de chantininho.</p>
              <div className="mt-7">
                <CtaLink href="/orcamento/?tipo=encomenda">
                  Pedir uma encomenda <ArrowIcon className="size-4" />
                </CtaLink>
              </div>
            </div>
            <dl className="divide-y divide-sand-deep border-y border-sand-deep">
              {MENU.map((row) => (
                <div key={row.title} className="grid gap-1 py-3 sm:grid-cols-[11rem_1fr] sm:gap-4">
                  <dt className="font-serif text-xl">{row.title}</dt>
                  <dd className="text-[15px] leading-relaxed sm:text-base text-cocoa-soft sm:pt-1">{row.items}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      {/* Como funciona */}
      <section id="como-funciona" className="bg-cocoa text-cream">
        <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:py-24">
          <p className="mb-3 text-xs font-medium tracking-[0.22em] text-salmon uppercase">Como funciona</p>
          <h2 className="max-w-2xl font-serif text-4xl leading-tight tracking-tight sm:text-5xl">Do primeiro oi até o dia da festa</h2>
          <div className="mt-14 grid gap-14 lg:grid-cols-2 lg:gap-20">
            <Steps title="Para eventos" steps={STEPS_EVENT} href="/orcamento/?tipo=evento" cta="Orçamento para evento" />
            <Steps title="Para encomendas" steps={STEPS_ORDER} href="/orcamento/?tipo=encomenda" cta="Pedir uma encomenda" />
          </div>
        </div>
      </section>

      {/* Fotos */}
      <section id="fotos" className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:py-24">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <Eyebrow>Fotos</Eyebrow>
            <h2 className="font-serif text-4xl leading-tight tracking-tight sm:text-5xl">Por aí com a CakeLu</h2>
          </div>
          <a href={instagramLink} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-2 text-sm text-cocoa-soft hover:text-terracotta">
            <InstagramIcon className="size-4" /> Mais no @{SITE.instagram}
          </a>
        </div>
        <ul className="mt-10 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-3">
          {GALLERY.map((photo) => (
            <li key={photo.name} className="overflow-hidden rounded-2xl bg-sand">
              <Photo name={photo.name} alt={photo.alt} sizes="(min-width: 1024px) 33vw, 50vw" className="aspect-[4/5] w-full" />
            </li>
          ))}
        </ul>
      </section>

      {/* Depoimentos: só aparece quando houver recados reais em src/content/depoimentos.ts */}
      {DEPOIMENTOS.length > 0 && (
        <section id="depoimentos" className="bg-blush/50">
          <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:py-24">
            <Eyebrow>Depoimentos</Eyebrow>
            <h2 className="font-serif text-4xl leading-tight tracking-tight sm:text-5xl">Quem já provou</h2>
            <ul className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {DEPOIMENTOS.map((d) => (
                <li key={d.nome + d.texto.slice(0, 20)}>
                  <figure className="flex h-full flex-col rounded-3xl bg-cream p-7 shadow-sm shadow-cocoa/5">
                    <span aria-hidden="true" className="font-serif text-5xl leading-none text-salmon">
                      &ldquo;
                    </span>
                    <blockquote className="mt-2 flex-1 leading-relaxed text-cocoa">{d.texto}</blockquote>
                    <figcaption className="mt-5 text-sm">
                      <span className="font-medium">{d.nome}</span>
                      {d.detalhe && <span className="block text-cocoa-soft">{d.detalhe}</span>}
                    </figcaption>
                  </figure>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {/* Dúvidas */}
      <section id="duvidas" className="border-t border-sand-deep/70">
        <div className="mx-auto grid max-w-6xl items-start gap-10 px-4 py-20 sm:px-6 lg:grid-cols-[1fr_1.6fr] lg:py-24">
          <div className="lg:sticky lg:top-24">
            <Eyebrow>Dúvidas</Eyebrow>
            <h2 className="font-serif text-4xl leading-tight tracking-tight sm:text-5xl">Perguntas frequentes</h2>
            <div className="mt-8 rounded-3xl bg-sand/70 p-6">
              <p className="font-serif text-xl">Não achou a sua dúvida?</p>
              <p className="mt-2 text-[15px] text-cocoa-soft sm:text-base">Manda uma mensagem que a gente responde por lá.</p>
              <a
                href={whatsappLink("Oi, CakeLu! Vim pelo site e queria tirar uma dúvida.")}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-flex min-h-11 items-center gap-2 rounded-full bg-[#157a42] px-5 text-sm font-medium text-white transition-colors hover:bg-[#106336]"
              >
                <WhatsAppIcon className="size-4" /> Chamar no WhatsApp
              </a>
            </div>
          </div>
          <div className="space-y-10">
            {FAQ.map((group) => (
              <div key={group.title}>
                <h3 className="mb-2 font-serif text-2xl text-terracotta">{group.title}</h3>
                <div className="divide-y divide-sand-deep border-y border-sand-deep">
                  {group.items.map((item) => (
                    <details key={item.q} className="group py-1">
                      <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-4 text-left font-medium [&::-webkit-details-marker]:hidden">
                        {item.q}
                        <span aria-hidden="true" className="flex size-7 shrink-0 items-center justify-center rounded-full bg-sand text-terracotta transition-transform group-open:rotate-45">
                          +
                        </span>
                      </summary>
                      <p className="pb-5 leading-relaxed text-cocoa-soft">{item.a}</p>
                    </details>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Chamada final */}
      <section className="px-4 pb-20 sm:px-6">
        <div className="relative mx-auto max-w-6xl overflow-hidden rounded-[2rem] bg-terracotta px-6 py-14 text-center text-white sm:px-12">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/ilustra-contorno.png" alt="" aria-hidden="true" className="pointer-events-none absolute -top-10 -right-16 w-72 opacity-15 brightness-0 invert" />
          <h2 className="relative font-serif text-3xl leading-tight sm:text-4xl">Tem uma data em mente?</h2>
          <p className="relative mx-auto mt-3 max-w-md text-white/85">Seja a festa ou a encomenda, conta pra gente e receba a resposta no WhatsApp.</p>
          <div className="relative mt-8 flex flex-wrap justify-center gap-3">
            <Link href="/orcamento/?tipo=evento" className="inline-flex items-center gap-2 rounded-full bg-cream px-7 py-3 text-sm font-medium text-terracotta-dark transition-colors hover:bg-white">
              Orçamento para evento <ArrowIcon className="size-4" />
            </Link>
            <Link href="/orcamento/?tipo=encomenda" className="inline-flex items-center gap-2 rounded-full border border-white/60 px-7 py-3 text-sm font-medium text-white transition-colors hover:bg-white/10">
              Pedir uma encomenda <ArrowIcon className="size-4" />
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}

function Steps({ title, steps, href, cta }: { title: string; steps: { title: string; text: string }[]; href: string; cta: string }) {
  return (
    <div>
      <h3 className="font-serif text-2xl text-salmon">{title}</h3>
      <ol className="mt-6 space-y-6">
        {steps.map((step, i) => (
          <li key={step.title} className="grid grid-cols-[2.5rem_1fr] gap-4">
            <span className="flex size-10 items-center justify-center rounded-full border border-cream/25 font-serif text-lg">{i + 1}</span>
            <span>
              <span className="block font-medium">{step.title}</span>
              <span className="mt-1 block text-[15px] leading-relaxed text-cream/75 sm:text-base">{step.text}</span>
            </span>
          </li>
        ))}
      </ol>
      <Link href={href} className="mt-8 inline-flex items-center gap-2 rounded-full bg-salmon px-6 py-3 text-sm font-medium text-cocoa transition-colors hover:bg-blush">
        {cta} <ArrowIcon className="size-4" />
      </Link>
    </div>
  )
}
