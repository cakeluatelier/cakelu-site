/**
 * Depoimentos REAIS de clientes, com autorização de quem escreveu.
 * Enquanto a lista estiver vazia, o site mostra o convite para o Instagram no lugar.
 *
 * Exemplo:
 * { texto: "A estação foi o assunto da festa...", nome: "Ana e Pedro", detalhe: "Casamento, março de 2026" },
 */
export type Depoimento = { texto: string; nome: string; detalhe?: string }

export const DEPOIMENTOS: Depoimento[] = []
