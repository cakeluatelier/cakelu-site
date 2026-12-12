// Roda depois do `next build`. Na exportação estática, o Next grava os arquivos de
// pré-carregamento das páginas em pastas (out/orcamento/__next.orcamento/__PAGE__.txt),
// mas o navegador pede o nome com ponto (out/orcamento/__next.orcamento.__PAGE__.txt)
// e recebe 404. Aqui criamos uma cópia com o nome que o navegador pede.
import { copyFileSync, existsSync, readdirSync, statSync } from "node:fs"
import { join } from "node:path"

const OUT = "out"
let copias = 0

function achatar(pasta, prefixo, destino) {
  for (const nome of readdirSync(pasta)) {
    const caminho = join(pasta, nome)
    const plano = `${prefixo}.${nome}`
    if (statSync(caminho).isDirectory()) achatar(caminho, plano, destino)
    else if (!existsSync(join(destino, plano))) {
      copyFileSync(caminho, join(destino, plano))
      copias++
    }
  }
}

function varrer(pasta) {
  for (const nome of readdirSync(pasta)) {
    const caminho = join(pasta, nome)
    if (!statSync(caminho).isDirectory()) continue
    if (nome.startsWith("__next.")) achatar(caminho, nome, pasta)
    else varrer(caminho)
  }
}

if (!existsSync(OUT)) {
  console.error("ajustar-export: pasta out não encontrada")
  process.exit(1)
}
varrer(OUT)
console.log(`ajustar-export: ${copias} arquivo(s) de pré-carregamento copiados`)
