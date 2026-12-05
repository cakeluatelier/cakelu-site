import Link from "next/link"

import { ArrowIcon, CheckIcon, InstagramIcon } from "@/components/icons"
import { Photo } from "@/components/photo"
import { DEPOIMENTOS } from "@/content/depoimentos"
import { SITE, instagramLink } from "@/lib/site"

const FACTS = [
  { title: "Estrutura própria", text: "Balcão, ombrelone, cardápio e equipe uniformizada." },
  { title: "À vontade", text: "Os convidados se servem quantas vezes quiserem." },
  { title: "Cobrança por pessoa", text: "Você sabe o valor pelo número de convidados." },
  { title: "Pix em até 3x", text: "Sem juros, ou cartão em até 12x." },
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
    alt: "Cubas com morangos, confeitos e coberturas da estação Monte Seu Bolo",
    text: "Cada convidado monta o seu: massa, recheio, cobertura e toppings. Red velvet, chocolate e baunilha são as massas mais pedidas.",
  },
  {
    name: "Festival de Tortas em Fatias",
    photo: "tortas-fatias",
    alt: "Tortas com chantininho e frutas cortadas em fatias",
    text: "Várias tortas servidas em fatias, para quem gosta de provar um pouco de cada. A estação mais nova da casa.",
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
  { title: "Faça o pedido", text: "Diga o que quer, para quando e para quantas pessoas." },
  { title: "Combine os detalhes", text: "Pelo WhatsApp a gente acerta sabor, tamanho e valor." },
  { title: "Confirme com o sinal", text: "O sinal garante o seu pedido na nossa produção." },
  { title: "Retire ou receba", text: "Na data marcada, do jeito que você escolheu." },
]

const GALLERY = [
  { name: "estacao-ombrelone", alt: "Estação Gourmet com ombrelone em um salão decorado com plantas" },
  { name: "bolo-morango", alt: "Bolo de chocolate com morangos e brownie por cima" },
  { name: "brownie-cubas", alt: "Cubas com brownie e coberturas na estação" },
  { name: "bolos", alt: "Bolos decorados com frutas e chocolate sobre a mesa" },
  { name: "balcao", alt: "Balcão iluminado da CakeLu montado em um evento" },
  { name: "brownie-recheado", alt: "Brownie recheado embalado com o adesivo da CakeLu" },
  { name: "torta-morango", alt: "Torta com chantininho e geleia de frutas vermelhas" },
  { name: "estacao-noite", alt: "Estação Gourmet montada em um jardim ao entardecer" },
]

const FAQ = [
  {
    q: "As estações são à vontade?",
    a: "Sim. Os convidados se servem quantas vezes quiserem durante o horário combinado, e a gente leva os ingredientes de acordo com o número de convidados.",
  },
  { q: "Como é feita a cobrança?", a: "Por pessoa. O valor depende das estações escolhidas e do número de convidados." },
  { q: "O que vocês levam para o evento?", a: "Estrutura própria: o balcão da Estação Gourmet, ombrelone, cardápio impresso, embalagens e a nossa equipe uniformizada." },
  { q: "Posso escolher os sabores?", a: "Pode. Depois de aprovar o orçamento, você escolhe massas, coberturas e toppings de cada estação, dentro do que o pacote inclui." },
  { q: "Como garanto a minha data?", a: "A data fica reservada quando o contrato é assinado e a entrada é paga. Por isso, quanto antes você pedir o orçamento, melhor." },
  { q: "Quais são as formas de pagamento?", a: "Uma entrada para reservar a data. O restante pode ser no Pix, à vista ou em até 3x sem juros, ou no cartão de crédito em até 12x." },
  { q: "Vocês atendem fora de Brasília?", a: "Atendemos Brasília e região. Se o seu evento for mais longe, chama a gente no WhatsApp que a gente conversa." },
  { q: "Fazem encomenda com entrega?", a: "Sim. No pedido você escolhe retirada ou entrega, e a gente combina os detalhes pelo WhatsApp." },
]

function Eyebrow({ children }: { children: React.ReactNode }) {
  return <p className="mb-3 text-xs font-medium tracking-[0.22em] text-terracotta uppercase">{children}</p>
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

export default function Home() {
  return (
    <>
      {/* Início */}
      <section id="inicio" className="relative overflow-hidden">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/ilustra-contorno.png" alt="" aria-hidden="true" className="pointer-events-none absolute -bottom-24 -left-28 hidden w-[420px] opacity-[0.07] lg:block" />
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 pt-8 pb-16 sm:px-6 lg:grid-cols-[1.05fr_1fr] lg:gap-14 lg:pt-14 lg:pb-24">
          <div className="relative">
            <Eyebrow>Estações Gourmet · Doces sob encomenda</Eyebrow>
            <h1 className="font-serif text-[2.6rem] leading-[1.05] font-normal tracking-tight text-cocoa sm:text-6xl">
              Sabor que faz parte <em className="text-terracotta">da celebração.</em>
            </h1>
            <p className="mt-6 max-w-lg text-base leading-relaxed text-cocoa-soft sm:text-lg">
              A CakeLu leva a Estação Gourmet para o seu evento, com estrutura própria e equipe servindo os convidados à vontade. E faz bolos, brownies e doces sob encomenda em
              Brasília.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <CtaLink href="/orcamento/">
                Fazer orçamento <ArrowIcon className="size-4" />
              </CtaLink>
              <CtaLink href="/#servicos" variant="ghost">
                Conhecer as estações
              </CtaLink>
            </div>
            <p className="mt-5 text-xs text-cocoa-soft">Resposta pelo WhatsApp, sem compromisso.</p>
          </div>
          <div className="relative">
            <div className="aspect-[4/5] overflow-hidden rounded-[2rem] bg-sand shadow-xl shadow-cocoa/10">
              <Photo name="estacao-jardim" alt="Estação Gourmet da CakeLu montada em um casamento ao ar livre, com ombrelone e luzes" className="size-full" priority />
            </div>
            <div className="absolute -bottom-5 left-4 rounded-2xl bg-cream/95 px-4 py-3 shadow-lg shadow-cocoa/10 sm:left-[-1.5rem]">
              <p className="font-serif text-lg leading-tight">3 estações</p>
              <p className="text-xs text-cocoa-soft">para casamentos, aniversários e empresas</p>
            </div>
          </div>
        </div>
      </section>

      {/* Destaques */}
      <section aria-label="Destaques" className="border-y border-sand-deep/70 bg-sand/50">
        <ul className="mx-auto grid max-w-6xl gap-6 px-4 py-8 sm:grid-cols-2 sm:px-6 lg:grid-cols-4">
          {FACTS.map((fact) => (
            <li key={fact.title} className="flex gap-3">
              <span className="mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full bg-blush text-terracotta-dark">
                <CheckIcon className="size-3.5" />
              </span>
              <span>
                <span className="block text-sm font-medium">{fact.title}</span>
                <span className="block text-sm text-cocoa-soft">{fact.text}</span>
              </span>
            </li>
          ))}
        </ul>
      </section>

      {/* Serviços */}
      <section id="servicos" className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:py-28">
        <div className="max-w-2xl">
          <Eyebrow>Serviços</Eyebrow>
          <h2 className="font-serif text-4xl leading-tight tracking-tight sm:text-5xl">Estações Gourmet</h2>
          <p className="mt-4 text-cocoa-soft sm:text-lg">
            Para casamentos, aniversários, 15 anos, confraternizações e eventos corporativos. Você escolhe uma ou mais estações e a gente cuida de montar, servir e desmontar.
          </p>
        </div>

        <ul className="mt-12 grid gap-8 md:grid-cols-3">
          {STATIONS.map((station) => (
            <li key={station.name} className="group">
              <div className="aspect-[4/5] overflow-hidden rounded-3xl bg-sand">
                <Photo name={station.photo} alt={station.alt} sizes="(min-width: 768px) 33vw, 100vw" className="size-full transition-transform duration-500 group-hover:scale-[1.03]" />
              </div>
              <h3 className="mt-5 font-serif text-2xl">{station.name}</h3>
              <p className="mt-2 text-sm leading-relaxed text-cocoa-soft">{station.text}</p>
            </li>
          ))}
        </ul>
        <div className="mt-10">
          <CtaLink href="/orcamento/?tipo=evento">
            Orçamento para o meu evento <ArrowIcon className="size-4" />
          </CtaLink>
        </div>

        {/* Encomendas */}
        <div className="mt-24 grid items-center gap-10 rounded-[2rem] bg-sand/70 p-6 sm:p-10 lg:grid-cols-2 lg:gap-14 lg:p-14">
          <div className="grid grid-cols-2 gap-3">
            <div className="aspect-[3/4] overflow-hidden rounded-2xl bg-sand-deep">
              <Photo name="fatia-morango" alt="Fatia de bolo de chocolate com chantininho e morango" sizes="(min-width: 1024px) 25vw, 50vw" className="size-full" />
            </div>
            <div className="mt-8 aspect-[3/4] overflow-hidden rounded-2xl bg-sand-deep">
              <Photo name="docinhos" alt="Doces de red velvet, chocolate e coco" sizes="(min-width: 1024px) 25vw, 50vw" className="size-full" />
            </div>
          </div>
          <div>
            <Eyebrow>Encomendas</Eyebrow>
            <h2 className="font-serif text-4xl leading-tight tracking-tight">Bolos, brownies e doces</h2>
            <p className="mt-4 text-cocoa-soft">Para o aniversário, para presentear ou para a mesa de casa. Com retirada ou entrega.</p>
            <dl className="mt-6 divide-y divide-sand-deep border-y border-sand-deep">
              {MENU.map((row) => (
                <div key={row.title} className="grid gap-1 py-3 sm:grid-cols-[11rem_1fr] sm:gap-4">
                  <dt className="font-serif text-lg">{row.title}</dt>
                  <dd className="text-sm leading-relaxed text-cocoa-soft sm:pt-1">{row.items}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-3 text-xs text-cocoa-soft">Cobertura de chantininho.</p>
            <div className="mt-7">
              <CtaLink href="/orcamento/?tipo=encomenda">
                Pedir uma encomenda <ArrowIcon className="size-4" />
              </CtaLink>
            </div>
          </div>
        </div>
      </section>

      {/* Como funciona */}
      <section id="como-funciona" className="bg-cocoa text-cream">
        <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:py-28">
          <p className="mb-3 text-xs font-medium tracking-[0.22em] text-salmon uppercase">Como funciona</p>
          <h2 className="max-w-2xl font-serif text-4xl leading-tight tracking-tight sm:text-5xl">Do primeiro oi ao último copinho servido</h2>
          <div className="mt-14 grid gap-14 lg:grid-cols-2 lg:gap-20">
            <Steps title="Para eventos" steps={STEPS_EVENT} />
            <Steps title="Para encomendas" steps={STEPS_ORDER} />
          </div>
          <div className="mt-14">
            <Link href="/orcamento/" className="inline-flex items-center gap-2 rounded-full bg-salmon px-6 py-3 text-sm font-medium text-cocoa transition-colors hover:bg-blush">
              Começar agora <ArrowIcon className="size-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Fotos */}
      <section id="fotos" className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:py-28">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <Eyebrow>Fotos</Eyebrow>
            <h2 className="font-serif text-4xl leading-tight tracking-tight sm:text-5xl">Por aí com a CakeLu</h2>
          </div>
          <a href={instagramLink} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-sm text-cocoa-soft hover:text-terracotta">
            <InstagramIcon className="size-4" /> Mais no @{SITE.instagram}
          </a>
        </div>
        <ul className="mt-10 columns-2 gap-3 sm:gap-4 lg:columns-4">
          {GALLERY.map((photo, i) => (
            <li key={photo.name} className="mb-3 break-inside-avoid overflow-hidden rounded-2xl bg-sand sm:mb-4">
              <Photo name={photo.name} alt={photo.alt} sizes="(min-width: 1024px) 25vw, 50vw" className={`w-full ${i % 3 === 1 ? "aspect-[3/4]" : "aspect-[4/5]"}`} />
            </li>
          ))}
        </ul>
      </section>

      {/* Depoimentos */}
      <section id="depoimentos" className="bg-blush/50">
        <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:py-24">
          <Eyebrow>Depoimentos</Eyebrow>
          {DEPOIMENTOS.length > 0 ? (
            <>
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
            </>
          ) : (
            <div className="grid items-center gap-8 md:grid-cols-[1fr_auto]">
              <div>
                <h2 className="font-serif text-4xl leading-tight tracking-tight sm:text-5xl">Quem já provou</h2>
                <p className="mt-4 max-w-xl text-cocoa-soft">Os casamentos, as festas e os recados de quem passou pela estação estão no nosso Instagram.</p>
              </div>
              <a
                href={instagramLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 justify-self-start rounded-full border border-cocoa/20 bg-cream px-6 py-3 text-sm font-medium hover:border-terracotta hover:text-terracotta"
              >
                <InstagramIcon className="size-4" /> Ver no Instagram
              </a>
            </div>
          )}
        </div>
      </section>

      {/* Dúvidas */}
      <section id="duvidas" className="mx-auto grid max-w-6xl gap-10 px-4 py-20 sm:px-6 lg:grid-cols-[1fr_1.6fr] lg:py-28">
        <div>
          <Eyebrow>Dúvidas</Eyebrow>
          <h2 className="font-serif text-4xl leading-tight tracking-tight sm:text-5xl">Perguntas frequentes</h2>
          <p className="mt-4 text-cocoa-soft">Não achou o que procura? Chama a gente no WhatsApp.</p>
        </div>
        <div className="divide-y divide-sand-deep border-y border-sand-deep">
          {FAQ.map((item) => (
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
      </section>

      {/* Chamada final */}
      <section className="px-4 pb-20 sm:px-6">
        <div className="relative mx-auto max-w-6xl overflow-hidden rounded-[2rem] bg-terracotta px-6 py-14 text-center text-white sm:px-12">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/ilustra-contorno.png" alt="" aria-hidden="true" className="pointer-events-none absolute -top-10 -right-16 w-72 opacity-15 brightness-0 invert" />
          <h2 className="relative font-serif text-3xl leading-tight sm:text-4xl">Tem uma data em mente?</h2>
          <p className="relative mx-auto mt-3 max-w-md text-white/85">Conta pra gente e receba o orçamento no WhatsApp.</p>
          <Link
            href="/orcamento/"
            className="relative mt-8 inline-flex items-center gap-2 rounded-full bg-cream px-7 py-3 text-sm font-medium text-terracotta-dark transition-colors hover:bg-white"
          >
            Fazer orçamento <ArrowIcon className="size-4" />
          </Link>
        </div>
      </section>
    </>
  )
}

function Steps({ title, steps }: { title: string; steps: { title: string; text: string }[] }) {
  return (
    <div>
      <h3 className="font-serif text-2xl text-salmon">{title}</h3>
      <ol className="mt-6 space-y-6">
        {steps.map((step, i) => (
          <li key={step.title} className="grid grid-cols-[2.5rem_1fr] gap-4">
            <span className="flex size-10 items-center justify-center rounded-full border border-cream/25 font-serif text-lg">{i + 1}</span>
            <span>
              <span className="block font-medium">{step.title}</span>
              <span className="mt-1 block text-sm leading-relaxed text-cream/70">{step.text}</span>
            </span>
          </li>
        ))}
      </ol>
    </div>
  )
}
