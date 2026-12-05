import type { NextConfig } from "next"

/** Site estático: o Netlify só serve os arquivos da pasta out. Os pedidos vão para a plataforma pela API. */
const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
}

export default nextConfig
