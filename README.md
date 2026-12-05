# CakeLu · site de clientes

Site público da CakeLu: Início, Serviços (Estações Gourmet e Encomendas), Como funciona, Fotos, Depoimentos, Dúvidas e o orçamento em etapas.

É um site **estático** (Next.js com `output: "export"`), hospedado no Netlify. Ele **não acessa o banco**: o formulário de orçamento chama a plataforma de gestão em `NEXT_PUBLIC_API_URL/api/site/pedido`, e o pedido aparece em **Pedidos de orçamento** e em **Clientes**.

## Rodar no computador

```bash
npm install
cp .env.example .env.local   # aponte NEXT_PUBLIC_API_URL para a plataforma (ex.: http://localhost:3000)
npm run dev -- -p 3001       # a plataforma aceita localhost:3001 fora de produção
```

## Onde mexer

| O quê | Arquivo |
|---|---|
| Textos e seções da página inicial | `src/app/page.tsx` |
| Depoimentos (só reais, com autorização) | `src/content/depoimentos.ts` |
| WhatsApp, Instagram, endereços | `src/lib/site.ts` |
| Formulário de orçamento | `src/components/quote-wizard.tsx` |
| Fotos | `public/fotos` (versões de 1600px e 800px em webp) |

As opções do formulário (estações, tipos de evento, origens) vêm da plataforma; mudou lá, muda aqui sozinho.

Na plataforma, a variável `SITE_ORIGINS` precisa listar o endereço deste site.
