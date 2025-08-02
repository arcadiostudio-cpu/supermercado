/** @type {import('next').NextConfig} */
const nextConfig = {
  // Configuração para export estático (Netlify)
  output: "export",
  trailingSlash: true,
  skipTrailingSlashRedirect: true,
  distDir: "out",

  // Configurações de imagem para export estático
  images: {
    unoptimized: true,
    domains: ["placeholder.svg", "via.placeholder.com"],
  },

  // Configurações para SPA
  async rewrites() {
    return [
      {
        source: "/admin/:path*",
        destination: "/admin/:path*",
      },
    ]
  },

  // Variáveis de ambiente públicas
  env: {
    NEXT_PUBLIC_SUPABASE_URL: process.env.NEXT_PUBLIC_SUPABASE_URL,
    NEXT_PUBLIC_SUPABASE_ANON_KEY: process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
  },

  // ESLint config
  eslint: {
    ignoreDuringBuilds: true,
  },

  // TypeScript config
  typescript: {
    ignoreBuildErrors: true,
  },
}

module.exports = nextConfig
