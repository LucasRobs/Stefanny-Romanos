import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

/* Endereço público do site, usado na imagem de compartilhamento (og:image),
   que precisa de URL absoluta pro WhatsApp e pro Facebook.
   Na Vercel ele vem sozinho do domínio de produção. Pra forçar outro,
   defina SITE_URL=https://seudominio.com.br nas variáveis do projeto. */
const site = process.env.SITE_URL
  || (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : '')

export default defineConfig({
  plugins: [
    vue(),
    {
      name: 'site-url',
      transformIndexHtml: html => html.replaceAll('%SITE_URL%', site.replace(/\/$/, ''))
    }
  ],
})
