"use client"

import Link from "next/link"
import { useSearchParams } from "next/navigation"
import { useEffect, useMemo, useRef, useState } from "react"

import { TEMAS, especialAtivo, itemDoPedido } from "@/content/especiais"
import { SITE, whatsappLink } from "@/lib/site"
import { ArrowIcon, CheckIcon, WhatsAppIcon } from "./icons"

type Option = { id: string; name: string }
type Station = Option & { description: string | null }
type Options = { stations: Station[]; eventTypes: Option[]; sources: Option[]; orderItems: string[] }
type Kind = "evento" | "encomenda"

type Form = {
  event_type_id: string
  event_date: string
  guests: string
  station_ids: string[]
  order_items: string[]
  delivery_type: "" | "retirada" | "entrega"
  message: string
  full_name: string
  whatsapp: string
  source_id: string
  source_detail: string
  consent: boolean
}

const EMPTY: Form = {
  event_type_id: "",
  event_date: "",
  guests: "",
  station_ids: [],
  order_items: [],
  delivery_type: "",
  message: "",
  full_name: "",
  whatsapp: "",
  source_id: "",
  source_detail: "",
  consent: false,
}

const STEPS: Record<Kind, { key: string; title: string; fields: (keyof Form)[] }[]> = {
  evento: [
    { key: "evento", title: "Sobre o evento", fields: ["event_type_id", "event_date", "guests"] },
    { key: "estacoes", title: "Estações", fields: ["station_ids"] },
    { key: "contato", title: "Seu contato", fields: ["full_name", "whatsapp", "source_id", "source_detail", "message", "consent"] },
  ],
  encomenda: [
    { key: "encomenda", title: "Sua encomenda", fields: ["order_items", "event_date", "guests", "delivery_type", "message"] },
    { key: "contato", title: "Seu contato", fields: ["full_name", "whatsapp", "source_id", "source_detail", "consent"] },
  ],
}

/** Mesma regra da plataforma: pergunta extra conforme a origem escolhida. */
function sourceDetailLabel(name: string): string | null {
  const n = name
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "")
    .toLowerCase()
    .trim()
  if (n.startsWith("indica")) return "Quem indicou?"
  if (n.startsWith("cerimonial")) return "Qual cerimonialista?"
  if (n === "outro" || n === "outros") return "Onde nos conheceu?"
  return null
}

/** Encomendas precisam de pelo menos uma semana. Para antes disso, a cliente fala pelo WhatsApp. */
const MIN_ORDER_DAYS = 7

function todayLocal(addDays = 0) {
  const d = new Date()
  d.setDate(d.getDate() + addDays)
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`
}

function maskPhone(value: string) {
  const d = value.replace(/\D/g, "").replace(/^55(?=\d{10,11}$)/, "").slice(0, 11)
  if (d.length <= 2) return d.length ? `(${d}` : ""
  if (d.length <= 6) return `(${d.slice(0, 2)}) ${d.slice(2)}`
  if (d.length <= 10) return `(${d.slice(0, 2)}) ${d.slice(2, 6)}-${d.slice(6)}`
  return `(${d.slice(0, 2)}) ${d.slice(2, 7)}-${d.slice(7)}`
}

const formatDate = (iso: string) => (iso ? iso.split("-").reverse().join("/") : "")

export function QuoteWizard() {
  const params = useSearchParams()
  const initialKind = params.get("tipo")
  const [kind, setKind] = useState<Kind | null>(initialKind === "evento" || initialKind === "encomenda" ? initialKind : null)
  const [step, setStep] = useState(0)
  const especial = especialAtivo()
  const especialItems = especial ? especial.produtos.map((p) => itemDoPedido(especial, p)) : []
  const initialProduct = params.get("produto")
  const [form, setForm] = useState<Form>(() => ({ ...EMPTY, order_items: initialProduct && especialItems.includes(initialProduct) ? [initialProduct] : [] }))
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [options, setOptions] = useState<Options | null>(null)
  const [loadError, setLoadError] = useState(false)
  const [sending, setSending] = useState(false)
  const [sendError, setSendError] = useState<string | null>(null)
  const [done, setDone] = useState(false)
  const startedAt = useRef(0)
  const honeypot = useRef<HTMLInputElement>(null)
  const topRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    startedAt.current = Date.now()
    const controller = new AbortController()
    fetch(`${SITE.apiUrl}/api/site/pedido`, { signal: controller.signal })
      .then((r) => (r.ok ? r.json() : Promise.reject(new Error(String(r.status)))))
      .then((data: Options) => setOptions(data))
      .catch((e) => {
        if (e.name !== "AbortError") setLoadError(true)
      })
    return () => controller.abort()
  }, [])

  const steps = kind ? STEPS[kind] : []
  const current = steps[step]
  const source = options?.sources.find((s) => s.id === form.source_id)
  const detailLabel = source ? sourceDetailLabel(source.name) : null

  const set = <K extends keyof Form>(key: K, value: Form[K]) => {
    setForm((f) => ({ ...f, [key]: value }))
    setErrors((e) => {
      if (!e[key]) return e
      const next = { ...e }
      delete next[key]
      return next
    })
  }
  const toggle = (key: "station_ids" | "order_items", value: string) => set(key, form[key].includes(value) ? form[key].filter((v) => v !== value) : [...form[key], value])

  const scrollTop = () => topRef.current?.scrollIntoView({ behavior: "smooth", block: "start" })

  function validate(fields: (keyof Form)[]): Record<string, string> {
    const e: Record<string, string> = {}
    const has = (f: keyof Form) => fields.includes(f)
    if (has("event_type_id") && !form.event_type_id) e.event_type_id = "Escolha o tipo de evento."
    if (has("event_date")) {
      if (!form.event_date) e.event_date = "Informe a data."
      else if (form.event_date < todayLocal()) e.event_date = "Essa data já passou."
      else if (kind === "encomenda" && form.event_date < todayLocal(MIN_ORDER_DAYS)) e.event_date = "Encomendas precisam de pelo menos 1 semana. Para antes disso, fale com a gente no WhatsApp."
    }
    if (has("guests")) {
      const n = Number(form.guests)
      if (!form.guests || !Number.isInteger(n) || n < 1) e.guests = "Informe o número de pessoas."
      else if (n > 10000) e.guests = "Número muito alto."
    }
    if (has("order_items") && form.order_items.length === 0) e.order_items = "Escolha o que você quer encomendar."
    if (has("delivery_type") && !form.delivery_type) e.delivery_type = "Escolha retirada ou entrega."
    if (has("full_name") && form.full_name.trim().length < 3) e.full_name = "Informe seu nome."
    if (has("whatsapp") && form.whatsapp.replace(/\D/g, "").length < 10) e.whatsapp = "Informe o WhatsApp com DDD."
    if (has("source_id") && !form.source_id) e.source_id = "Conte para a gente onde nos conheceu."
    if (has("source_detail") && detailLabel && form.source_detail.trim().length < 2) e.source_detail = `Responda: ${detailLabel}`
    if (has("consent") && !form.consent) e.consent = "Precisamos da sua autorização para entrar em contato."
    return e
  }

  function next() {
    const e = validate(current.fields)
    setErrors(e)
    if (Object.keys(e).length) return
    setStep((s) => s + 1)
    scrollTop()
  }

  function back() {
    setErrors({})
    setSendError(null)
    if (step === 0) setKind(null)
    else setStep((s) => s - 1)
    scrollTop()
  }

  async function submit() {
    const e = validate(current.fields)
    setErrors(e)
    if (Object.keys(e).length || !kind) return
    setSending(true)
    setSendError(null)
    const common = {
      kind,
      full_name: form.full_name.trim(),
      whatsapp: form.whatsapp,
      source_id: form.source_id,
      source_detail: detailLabel ? form.source_detail.trim() : "",
      event_date: form.event_date,
      guests: Number(form.guests),
      message: form.message.trim(),
      consent: form.consent,
      website: honeypot.current?.value ?? "",
      started_at: startedAt.current,
    }
    const body =
      kind === "evento"
        ? { ...common, event_type_id: form.event_type_id, station_ids: form.station_ids }
        : { ...common, order_items: form.order_items, delivery_type: form.delivery_type }
    try {
      const response = await fetch(`${SITE.apiUrl}/api/site/pedido`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) })
      const result = (await response.json().catch(() => null)) as { ok: boolean; message?: string; fieldErrors?: Record<string, string> } | null
      if (result?.ok) {
        setDone(true)
        scrollTop()
        return
      }
      const fieldErrors = result?.fieldErrors ?? {}
      setErrors(fieldErrors)
      const wrongStep = steps.findIndex((s) => s.fields.some((f) => fieldErrors[f]))
      if (wrongStep >= 0 && wrongStep !== step) setStep(wrongStep)
      setSendError(result?.message ?? "Não foi possível enviar agora.")
    } catch {
      setSendError("Não foi possível enviar agora. Confira sua internet ou mande para a gente pelo WhatsApp.")
    } finally {
      setSending(false)
    }
  }

  const summary = useMemo(() => {
    if (!kind || !options) return ""
    if (kind === "evento") {
      const type = options.eventTypes.find((t) => t.id === form.event_type_id)?.name ?? "Evento"
      const stations = options.stations.filter((s) => form.station_ids.includes(s.id)).map((s) => s.name)
      return `${type} em ${formatDate(form.event_date)}, ${form.guests} convidados, ${stations.length ? stations.join(" + ") : "estações a definir"}`
    }
    return `Encomenda de ${form.order_items.join(", ").toLowerCase()} para ${formatDate(form.event_date)}, ${form.guests} pessoas, ${form.delivery_type === "entrega" ? "entrega" : "retirada"}`
  }, [kind, options, form])

  // ------------------------------------------------------------------ telas

  if (done) {
    const firstName = form.full_name.trim().split(" ")[0]
    return (
      <div ref={topRef} className="rounded-[2rem] bg-white/70 p-8 text-center shadow-sm shadow-cocoa/5 sm:p-12">
        <span className="mx-auto flex size-14 items-center justify-center rounded-full bg-blush text-terracotta-dark">
          <CheckIcon className="size-7" />
        </span>
        <h2 className="mt-6 font-serif text-3xl sm:text-4xl">Recebemos, {firstName}!</h2>
        <p className="mx-auto mt-3 max-w-md text-cocoa-soft">
          {kind === "evento" ? "A gente confere a data e te chama no WhatsApp com o orçamento." : "A gente te chama no WhatsApp para combinar sabor, tamanho e valor."}
        </p>
        <p className="mx-auto mt-6 max-w-md rounded-2xl bg-sand/70 px-5 py-4 text-sm">{summary}</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <a
            href={whatsappLink(`Oi, CakeLu! Sou ${form.full_name.trim()} e acabei de fazer um pedido pelo site: ${summary}.`)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-[#157a42] px-6 py-3 text-sm font-medium text-white hover:bg-[#106336]"
          >
            <WhatsAppIcon className="size-4" /> Adiantar pelo WhatsApp
          </a>
          <Link href="/" className="inline-flex items-center rounded-full border border-cocoa/20 px-6 py-3 text-sm font-medium hover:border-terracotta hover:text-terracotta">
            Voltar ao site
          </Link>
        </div>
      </div>
    )
  }

  if (loadError) {
    return (
      <div ref={topRef} className="rounded-[2rem] bg-white/70 p-8 text-center sm:p-12">
        <h2 className="font-serif text-3xl">O formulário não carregou</h2>
        <p className="mx-auto mt-3 max-w-md text-cocoa-soft">Pode ser a internet. Tente de novo em instantes ou mande o seu pedido direto pelo WhatsApp.</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <button type="button" onClick={() => window.location.reload()} className="rounded-full border border-cocoa/20 px-6 py-3 text-sm font-medium hover:border-terracotta">
            Tentar de novo
          </button>
          <a
            href={whatsappLink("Oi, CakeLu! Queria um orçamento.")}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-[#157a42] px-6 py-3 text-sm font-medium text-white"
          >
            <WhatsAppIcon className="size-4" /> Pedir pelo WhatsApp
          </a>
        </div>
      </div>
    )
  }

  if (!kind) {
    return (
      <div ref={topRef}>
        <h2 className="font-serif text-3xl sm:text-4xl">O que você procura?</h2>
        <p className="mt-2 text-cocoa-soft">Escolha uma opção para começar.</p>
        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          <KindCard
            title="Evento"
            text="Estação Gourmet para casamento, aniversário, 15 anos ou empresa. A gente leva tudo e serve os convidados."
            photo="/fotos/estacao-ombrelone-800.webp"
            onClick={() => {
              setKind("evento")
              setStep(0)
            }}
          />
          <KindCard
            title="Encomenda"
            text="Bolo, brownies, docinhos ou outra ideia sua, para retirar ou receber, com pelo menos 1 semana de antecedência."
            photo="/fotos/bolo-morango-800.webp"
            onClick={() => {
              setKind("encomenda")
              setStep(0)
            }}
          />
        </div>
      </div>
    )
  }

  return (
    <div ref={topRef}>
      <Progress steps={steps.map((s) => s.title)} current={step} />

      {!options ? (
        <div className="mt-10 space-y-4" aria-busy="true" aria-label="Carregando">
          {[0, 1, 2].map((i) => (
            <div key={i} className="h-14 animate-pulse rounded-2xl bg-sand" />
          ))}
        </div>
      ) : (
        <form
          className="mt-8 space-y-8"
          noValidate
          onSubmit={(e) => {
            e.preventDefault()
            if (step < steps.length - 1) next()
            else submit()
          }}
        >
          {/* Campo escondido contra robôs */}
          <input ref={honeypot} type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 opacity-0" />

          {current.key === "evento" && (
            <>
              <Field label="Que tipo de evento?" error={errors.event_type_id} as="fieldset">
                <div className="flex flex-wrap gap-2">
                  {options.eventTypes.map((t) => (
                    <Chip key={t.id} type="radio" name="event_type_id" checked={form.event_type_id === t.id} onChange={() => set("event_type_id", t.id)}>
                      {t.name}
                    </Chip>
                  ))}
                </div>
              </Field>
              <div className="grid gap-6 sm:grid-cols-2">
                <Field label="Data do evento" htmlFor="event_date" error={errors.event_date}>
                  <input id="event_date" type="date" min={todayLocal()} value={form.event_date} onChange={(e) => set("event_date", e.target.value)} className={inputClass(errors.event_date)} />
                </Field>
                <Field label="Quantos convidados?" htmlFor="guests" error={errors.guests} hint="Uma estimativa já ajuda.">
                  <input id="guests" inputMode="numeric" placeholder="Ex.: 120" value={form.guests} onChange={(e) => set("guests", e.target.value.replace(/\D/g, "").slice(0, 5))} className={inputClass(errors.guests)} />
                </Field>
              </div>
            </>
          )}

          {current.key === "estacoes" && (
            <Field label="Quais estações te interessam?" error={errors.station_ids} hint="Pode escolher mais de uma. Se ainda não sabe, siga em frente que a gente te ajuda a decidir." as="fieldset">
              <div className="grid gap-3">
                {options.stations.map((s) => (
                  <label
                    key={s.id}
                    className="flex cursor-pointer items-start gap-4 rounded-2xl border border-sand-deep bg-white/60 p-4 transition-colors has-checked:border-terracotta has-checked:bg-blush/40"
                  >
                    <input type="checkbox" checked={form.station_ids.includes(s.id)} onChange={() => toggle("station_ids", s.id)} className="mt-1 size-5 accent-terracotta" />
                    <span>
                      <span className="block font-medium">{s.name}</span>
                      {s.description && <span className="block text-sm text-cocoa-soft">{s.description}</span>}
                    </span>
                  </label>
                ))}
              </div>
            </Field>
          )}

          {current.key === "encomenda" && (
            <>
              <Field label="O que você quer encomendar?" error={errors.order_items} hint="Pode escolher mais de um. Se for outra coisa, marque Outro e conte logo abaixo." as="fieldset">
                {especial && (
                  <div className="rounded-2xl border border-sand-deep bg-white/60 p-4">
                    <p className="mb-3 text-sm font-medium" style={{ color: TEMAS[especial.tema].destaque }}>
                      Especial de {especial.nome}
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {especial.produtos.map((p, i) => (
                        <Chip key={p.nome} type="checkbox" checked={form.order_items.includes(especialItems[i])} onChange={() => toggle("order_items", especialItems[i])}>
                          {p.nome}
                        </Chip>
                      ))}
                    </div>
                  </div>
                )}
                <div className="flex flex-wrap gap-2">
                  {options.orderItems.map((item) => (
                    <Chip key={item} type="checkbox" checked={form.order_items.includes(item)} onChange={() => toggle("order_items", item)}>
                      {item}
                    </Chip>
                  ))}
                </div>
              </Field>
              <div className="grid gap-6 sm:grid-cols-2">
                <Field label="Para quando?" htmlFor="event_date" error={errors.event_date} hint="Com pelo menos 1 semana de antecedência.">
                  <input id="event_date" type="date" min={todayLocal(MIN_ORDER_DAYS)} value={form.event_date} onChange={(e) => set("event_date", e.target.value)} className={inputClass(errors.event_date)} />
                </Field>
                <Field label="Para quantas pessoas?" htmlFor="guests" error={errors.guests}>
                  <input id="guests" inputMode="numeric" placeholder="Ex.: 20" value={form.guests} onChange={(e) => set("guests", e.target.value.replace(/\D/g, "").slice(0, 5))} className={inputClass(errors.guests)} />
                </Field>
              </div>
              <Field label="Retirada ou entrega?" error={errors.delivery_type} as="fieldset">
                <div className="flex flex-wrap gap-2">
                  <Chip type="radio" name="delivery_type" checked={form.delivery_type === "retirada"} onChange={() => set("delivery_type", "retirada")}>
                    Vou retirar
                  </Chip>
                  <Chip type="radio" name="delivery_type" checked={form.delivery_type === "entrega"} onChange={() => set("delivery_type", "entrega")}>
                    Quero receber
                  </Chip>
                </div>
              </Field>
              <Field label="Conte um pouco mais (opcional)" htmlFor="message" error={errors.message} hint="O que você quer, sabor, tema, cores, ocasião.">
                <textarea id="message" rows={3} maxLength={1000} value={form.message} onChange={(e) => set("message", e.target.value)} className={inputClass(errors.message)} />
              </Field>
            </>
          )}

          {current.key === "contato" && (
            <>
              <div className="grid gap-6 sm:grid-cols-2">
                <Field label="Seu nome" htmlFor="full_name" error={errors.full_name}>
                  <input id="full_name" autoComplete="name" value={form.full_name} onChange={(e) => set("full_name", e.target.value)} className={inputClass(errors.full_name)} />
                </Field>
                <Field label="WhatsApp" htmlFor="whatsapp" error={errors.whatsapp}>
                  <input
                    id="whatsapp"
                    type="tel"
                    inputMode="tel"
                    autoComplete="tel-national"
                    placeholder="(61) 99999-8888"
                    value={form.whatsapp}
                    onChange={(e) => set("whatsapp", maskPhone(e.target.value))}
                    className={inputClass(errors.whatsapp)}
                  />
                </Field>
              </div>
              <Field label="Como conheceu a CakeLu?" error={errors.source_id} as="fieldset">
                <div className="flex flex-wrap gap-2">
                  {options.sources.map((s) => (
                    <Chip key={s.id} type="radio" name="source_id" checked={form.source_id === s.id} onChange={() => set("source_id", s.id)}>
                      {s.name}
                    </Chip>
                  ))}
                </div>
              </Field>
              {detailLabel && (
                <Field label={detailLabel} htmlFor="source_detail" error={errors.source_detail}>
                  <input id="source_detail" maxLength={120} value={form.source_detail} onChange={(e) => set("source_detail", e.target.value)} className={inputClass(errors.source_detail)} />
                </Field>
              )}
              {kind === "evento" && (
                <Field label="Quer contar mais alguma coisa? (opcional)" htmlFor="message" error={errors.message} hint="Local, horário, estilo da festa.">
                  <textarea id="message" rows={3} maxLength={1000} value={form.message} onChange={(e) => set("message", e.target.value)} className={inputClass(errors.message)} />
                </Field>
              )}
              <div>
                <label className="flex cursor-pointer items-start gap-3 text-sm leading-relaxed">
                  <input type="checkbox" checked={form.consent} onChange={(e) => set("consent", e.target.checked)} className="mt-1 size-5 shrink-0 accent-terracotta" />
                  <span>
                    Autorizo a CakeLu a usar esses dados para entrar em contato comigo sobre este pedido.{" "}
                    <Link href="/privacidade/" target="_blank" className="underline hover:text-terracotta">
                      Como cuidamos dos seus dados
                    </Link>
                  </span>
                </label>
                {errors.consent && <p className="mt-2 text-sm text-red-700">{errors.consent}</p>}
              </div>
            </>
          )}

          {sendError && (
            <div role="alert" className="rounded-2xl bg-red-50 px-5 py-4 text-sm text-red-800">
              {sendError}{" "}
              <a href={whatsappLink(`Oi, CakeLu! Queria um orçamento: ${summary}.`)} target="_blank" rel="noopener noreferrer" className="font-medium underline">
                Enviar pelo WhatsApp
              </a>
            </div>
          )}

          <div className="flex items-center justify-between gap-3 border-t border-sand-deep pt-6">
            <button type="button" onClick={back} className="rounded-full px-4 py-3 text-sm text-cocoa-soft hover:text-cocoa">
              Voltar
            </button>
            <button
              type="submit"
              disabled={sending}
              className="inline-flex items-center gap-2 rounded-full bg-terracotta px-7 py-3 text-sm font-medium text-white shadow-sm transition-colors hover:bg-terracotta-dark disabled:opacity-60"
            >
              {step < steps.length - 1 ? (
                <>
                  Continuar <ArrowIcon className="size-4" />
                </>
              ) : sending ? (
                "Enviando..."
              ) : (
                "Enviar pedido"
              )}
            </button>
          </div>
        </form>
      )}
    </div>
  )
}

// ------------------------------------------------------------------ peças

function inputClass(error?: string) {
  return `w-full rounded-2xl border bg-white/80 px-4 py-3 text-base text-cocoa placeholder:text-cocoa-soft/50 focus:border-terracotta focus:outline-none ${error ? "border-red-400" : "border-sand-deep"}`
}

function Field({
  label,
  htmlFor,
  error,
  hint,
  as = "div",
  children,
}: {
  label: string
  htmlFor?: string
  error?: string
  hint?: string
  as?: "div" | "fieldset"
  children: React.ReactNode
}) {
  const Label = as === "fieldset" ? "legend" : "label"
  const Wrapper = as
  return (
    <Wrapper className="min-w-0 space-y-2.5">
      <Label {...(as === "div" ? { htmlFor } : {})} className="block font-medium">
        {label}
      </Label>
      {hint && <p className="-mt-1 text-sm text-cocoa-soft">{hint}</p>}
      {children}
      {error && <p className="text-sm text-red-700">{error}</p>}
    </Wrapper>
  )
}

function Chip({
  type,
  name,
  checked,
  onChange,
  children,
}: {
  type: "radio" | "checkbox"
  name?: string
  checked: boolean
  onChange: () => void
  children: React.ReactNode
}) {
  return (
    <label className="cursor-pointer rounded-full border border-sand-deep bg-white/70 px-4 py-2.5 text-sm transition-colors has-checked:border-terracotta has-checked:bg-terracotta has-checked:text-white has-focus-visible:outline-2 has-focus-visible:outline-terracotta">
      <input type={type} name={name} checked={checked} onChange={onChange} className="sr-only" />
      {children}
    </label>
  )
}

function KindCard({ title, text, photo, onClick }: { title: string; text: string; photo: string; onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="group overflow-hidden rounded-3xl border border-sand-deep bg-white/60 text-left transition-all hover:-translate-y-0.5 hover:border-terracotta hover:shadow-lg hover:shadow-cocoa/10"
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={photo} alt="" className="aspect-[16/10] w-full object-cover" />
      <span className="block p-5">
        <span className="flex items-center justify-between font-serif text-2xl">
          {title} <ArrowIcon className="size-5 text-terracotta transition-transform group-hover:translate-x-1" />
        </span>
        <span className="mt-1 block text-sm text-cocoa-soft">{text}</span>
      </span>
    </button>
  )
}

function Progress({ steps, current }: { steps: string[]; current: number }) {
  return (
    <div>
      <p className="text-sm text-cocoa-soft">
        Etapa {current + 1} de {steps.length}
      </p>
      <h2 className="mt-1 font-serif text-3xl sm:text-4xl">{steps[current]}</h2>
      <div className="mt-4 flex gap-1.5" aria-hidden="true">
        {steps.map((s, i) => (
          <span key={s} className={`h-1.5 flex-1 rounded-full ${i <= current ? "bg-terracotta" : "bg-sand-deep"}`} />
        ))}
      </div>
    </div>
  )
}
