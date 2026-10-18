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
| `stefanny-about.webp` | seção Quem conduz | 2:3 vertical |
| `plataforma-screenshot.webp` | Por dentro, primeiro card | 2:3 vertical |
| `stefanny-gravacao.webp` | Por dentro, segundo card | 2:3 vertical |
| `material-pdf.webp` | Por dentro, terceiro card | 2:3 vertical |
| `vandira.webp` | bônus da missionária | 2:3 vertical |

Faltam duas famílias de imagem, e as duas já têm moldura tracejada reservada na página:

| Onde | Campo em `content.js` | Sugestão de arquivo | Proporção |
| --- | --- | --- | --- |
| Aulas coletivas no Meet | `meet.fotos[].src` | `/img/meet-1.webp` … `meet-4.webp` | 16:10 |
| Caixa de oferta | `oferta.fotos[].src` | `/img/mentoria-1.webp` … | 16:9 e 4:3 |

Enquanto `src` estiver vazio (`''`), a página mostra a moldura tracejada no lugar. Basta
salvar o arquivo em `public/img/` e preencher o caminho.

A prova social continua sendo **texto**, não print: veja a nota abaixo.

## Prova social

Os relatos ficam em `prova.depoimentos`, dentro de `src/content.js`, como texto editado e
com a identificação preservada (só a inicial de quem escreveu).

Print de conversa de WhatsApp não entra como imagem na página. Os prints originais trazem
nome completo de participantes, foto de grupo com pessoas identificáveis e relato de conteúdo
clínico. Além do risco de expor dado de terceiro, o Código de Ética Profissional do Psicólogo
restringe o uso de depoimento de cliente em divulgação. Quem cuida da conformidade da
Stefanny precisa validar antes de qualquer publicação de relato, mesmo em texto.

## Identidade visual

- **Paleta**: clara do começo ao fim, sem nenhum bloco escuro. Branco (`#FFFFFF`), creme
  (`#FBF5EC`), linho (`#F7F0E4`) e areia (`#F1E7D7`) fazem o ritmo; o dourado pastel
  (`#DEBE85`, com `#A9863F` para texto e detalhe) é o acento único; o texto é marrom
  quente (`#33291D`, `#574B3D`, `#857866`), nunca preto.
- **Classes de fundo**: `.sec--linho` (creme), `.sec--areia` (linho) e `.sec--creme`
  (gradiente dourado bem lavado). A antiga `.sec--noite` não existe mais.
- **Tipografia**: Fraunces nos títulos, Inter no corpo.
- **Ritmo**: alternância branco/creme a cada bloco, respiro vertical em `clamp(64px, 8.5vw, 132px)`.

## Detalhes que têm código próprio

- **`HeroSec.vue`** escreve a linha `hero.headlineEscrita` letra por letra e só depois desenha
  o risco dourado embaixo (SVG com `stroke-dashoffset`). Quem tem `prefers-reduced-motion`
  ativado recebe a frase pronta, sem animação, e leitores de tela recebem o texto inteiro.
- **`BarraCta.vue`** é a barra de CTA. Ela não fica no topo: aparece colada embaixo depois da
  primeira rolagem (65% da altura da janela) e acompanha a página até o fim. Enquanto está
  visível, o `body` ganha a classe `tem-barra`, que reserva `--barra-h` de espaço no rodapé.
- **`MeetSec.vue`** é a seção das aulas coletivas ao vivo, com as molduras dos prints do Meet.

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
# Stefanny-Romanos
# Stefanny-Romanos
