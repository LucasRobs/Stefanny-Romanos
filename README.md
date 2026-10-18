# Desafio Romanos 12:2, página de venda

Página de venda direta para público frio, construída pelo **Diretor de Páginas DR**: modelo B (carta de mecanismo), variante regulada, porque o tema é saúde emocional e fé. O diagnóstico, a crença única e as headlines finalistas estão em `BRIEFING.md`.

Vue 3 + Vite, CSS puro, HTML pré-renderizado no build (o texto aparece antes do JavaScript carregar).

## Rodar

```bash
npm install
npm run dev      # desenvolvimento
npm run build    # gera /dist já pré-renderizado
npm run preview  # confere o build
```

## Onde mexer

- **`src/content.js`**: 100% da copy, o link do checkout e o WhatsApp. Trocar texto é editar só esse arquivo. Campo vazio (`''`) não aparece na página.
- **`index.html`**: título, descrição, imagem de compartilhamento e o **Pixel**.
- **`src/styles/tokens.css`**: cores, fontes, botão e estrutura.
- **`src/components/`**: um bloco do diretor por arquivo, na ordem do `App.vue` (B1 a B21 anotados lá).

## Ordem da página

| Bloco | Componente |
| --- | --- |
| B1 a B6: público, headline, sub, foto, entrega, botão, prova rápida | `HeroSec.vue` |
| B8: cenas | `CenasSec.vue` |
| B9: virada | `ViradaSec.vue` |
| B19: quem conduz (cedo, a autoridade dela é parte da compra) | `QuemSec.vue` |
| B10: mecanismo, um dia do desafio, trilha dos 28 dias, como funciona | `MecanismoSec.vue` |
| B7: plataforma por dentro (e prints do Meet, quando tiver) | `DemoSec.vue` |
| B11: o que vem | `PorDentroSec.vue` |
| B12: o que muda | `TransformacaoSec.vue` |
| B13: pra quem é e pra quem não é | `PublicoSec.vue` |
| B14: bônus Vandira | `BonusSec.vue` |
| B15: relatos | `ProvaSec.vue` |
| B16 e B17: oferta e garantia colada | `OfertaSec.vue` |
| B18: "talvez você esteja pensando" e FAQ | `FaqSec.vue` |
| B20: fechamento | `FechamentoSec.vue` |
| B21: rodapé legal | `RodapeSec.vue` |

## Botões e Pixel

- Botões do meio rolam até a oferta. Só o botão da oferta e o do fechamento vão pro checkout.
- Todo botão tem `data-cta` com a posição (`hero`, `mecanismo`, `demonstracao`, `bonus`, `prova`, `oferta`, `final`, `barra`).
- No `index.html`, cole o ID em `PIXEL_ID`. A página dispara **PageView**, **ViewContent** e **ClickButton** (com `posicao`). **InitiateCheckout fica só no checkout da Hotmart.**
- UTMs, `fbclid` e qualquer parâmetro da URL são repassados pro link do checkout no clique.
- A barra fixa de baixo aparece depois da primeira tela e some quando a oferta está na tela.

## Imagens

Ficam em `public/img/`. Os prints dos encontros no Meet entram em `demo.meet` no `content.js` (ex.: `/img/meet-1.webp`); enquanto o `src` estiver vazio, nada aparece.

`public/og.jpg` é a imagem de compartilhamento (1200x630). Na Vercel a URL absoluta sai sozinha do domínio de produção; pra forçar outro domínio, crie a variável `SITE_URL`.

## Identidade visual

- Fundo branco (`#FFFFFF`) alternando com névoa (`#F3F6F7`). Texto em tinta (`#15202B` e `#3B4753`).
- Petróleo (`#1C6A72`) é o acento de informação: rótulos, ícones, trilha dos 28 dias.
- Rosa (`#C2305E`) é exclusivo do botão de compra.
- Newsreader nos títulos, Figtree no corpo, servidas do próprio site (sem Google Fonts).

## Antes de subir anúncio

Faltam os dados do rodapé legal em `content.js` (razão social, CNPJ, e-mail, links de termos, privacidade e reembolso), o CRP da Stefanny, o WhatsApp de suporte e o ID do Pixel. Depois disso: PageSpeed Insights, compra de teste e reembolso de teste.

## Deploy

`vercel.json` já está pronto. Build `npm run build`, saída `dist`. Nenhuma variável de ambiente é obrigatória.
