/** Foto do site: versão de 800px para celular e 1600px para telas grandes (arquivos em public/fotos). */
export function Photo({ name, alt, className, sizes = "(min-width: 1024px) 50vw, 100vw", priority = false }: { name: string; alt: string; className?: string; sizes?: string; priority?: boolean }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={`/fotos/${name}-800.webp`}
      srcSet={`/fotos/${name}-800.webp 800w, /fotos/${name}.webp 1600w`}
      sizes={sizes}
      alt={alt}
      loading={priority ? "eager" : "lazy"}
      fetchPriority={priority ? "high" : "auto"}
      decoding="async"
      className={`object-cover ${className ?? ""}`}
    />
  )
}
