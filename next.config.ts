import type { NextConfig } from "next";

// Vazio: o site fica na raiz de https://mwds.marciowendell.com.br. BASE_PATH só para subcaminhos.
const basePath = process.env.BASE_PATH ?? "";

const nextConfig: NextConfig = {
  output: "export",
  basePath,
  // O src de <iframe> não recebe o basePath sozinho como o NextLink.
  env: { NEXT_PUBLIC_BASE_PATH: basePath },
  trailingSlash: true,
};

export default nextConfig;
