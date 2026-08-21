# Desafio Romanos 12:2 — Landing Page

Landing page de oferta em **Vue 3 + Vite**, CSS puro com tokens em `:root`, sem framework de UI
e sem dependência de runtime além do Vue.

## Rodar

```bash
npm install
npm run dev      # desenvolvimento
npm run build    # gera /dist
npm run preview  # confere o build
```

## Onde mexer

- **`src/content.js`** concentra 100% da copy, os links de checkout e WhatsApp. Trocar
  texto da página é editar só esse arquivo.
- **`src/styles/tokens.css`** tem a identidade visual inteira: paleta, tipografia, botões,
  cards, sombras, ritmo vertical e a animação de revelação no scroll.
- **`src/components/`** tem uma seção por arquivo, na mesma ordem em que aparecem no `App.vue`.

## Imagens

Ficam em `public/img/` e são referenciadas por caminho absoluto (`/img/arquivo.webp`).

| Arquivo | Onde aparece | Proporção sugerida |
| --- | --- | --- |
| `stefanny-about.webp` | seção Quem conduz | 4:5 vertical |
| `livro-vandira.webp` | bônus do livro físico | 1:1 |
| `plataforma-screenshot.webp` | Por dentro, primeiro card | 4:5 vertical |
| `stefanny-gravacao.webp` | Por dentro, segundo card | 4:5 vertical |
| `material-pdf.webp` | Por dentro, terceiro card | 4:5 vertical |
| `vandira.webp` | bônus da missionária | 4:5 vertical |
| `depoimento-01/02/03/08/09.webp` | prints de prova social | livre, altura variável |
| `produto-romanos-12-2.webp` | caixa de oferta | ~4:3 |

## Identidade visual

- **Paleta**: ameixa profunda (`#17111F`, `#2C1E38`) para os blocos de noite, papel e linho
  (`#FBF7F3`, `#F3EBE1`) para os blocos claros, âmbar de amanhecer (`#D9A441`, `#F0C572`)
  como acento único.
- **Tipografia**: Fraunces nos títulos, Inter no corpo.
- **Ritmo**: alternância noite/claro a cada bloco, respiro vertical em `clamp(64px, 8.5vw, 132px)`.

## Deploy

`vercel.json` já está configurado para SPA. Build command `npm run build`, output `dist`.

## Importar na Vercel

O projeto já vem com `vercel.json`, `.nvmrc` e um commit inicial no Git.

**Pelo painel da Vercel (recomendado):**

1. Crie um repositório vazio no GitHub.
2. Dentro desta pasta, rode:
   ```bash
   git remote add origin git@github.com:SEU-USUARIO/SEU-REPO.git
   git branch -M main
   git push -u origin main
   ```
3. Na Vercel, clique em **Add New > Project**, escolha o repositório e confirme.
   O framework é detectado como Vite, o build é `npm run build` e a saída é `dist`.

**Pelo CLI, sem GitHub:**

```bash
npm i -g vercel
cd Stefanny-Romanos
vercel          # cria o projeto e sobe um preview
vercel --prod   # publica em produção
```

Nenhuma variável de ambiente é necessária.
