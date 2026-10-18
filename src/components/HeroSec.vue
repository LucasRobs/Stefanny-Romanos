<script setup>
import { hero } from '../content.js';
import Botao from './Botao.vue';
</script>

<template>
  <section class="hero" id="topo">
    <div class="larga hero__grid">
      <p class="hero__publico">{{ hero.publico }}</p>
      <h1 class="hero__h1">{{ hero.headline }}</h1>
      <p class="hero__sub">{{ hero.sub }}</p>

      <figure class="hero__foto">
        <img
          src="/img/stefanny-about.webp"
          :alt="hero.fotoAlt"
          width="400" height="600"
          fetchpriority="high"
          decoding="async"
        />
        <figcaption>Stefanny Martinez, psicóloga cristã</figcaption>
      </figure>

      <ul class="hero__lista">
        <li v-for="(i, k) in hero.entrega" :key="k">
          <strong v-if="i.n">{{ i.n }}</strong> {{ i.t }}
        </li>
      </ul>

      <div class="hero__acao">
        <Botao :texto="hero.cta" posicao="hero" :micro="hero.micro" />
      </div>

      <p class="hero__prova">{{ hero.prova }}</p>
    </div>
  </section>
</template>

<style scoped>
.hero{
  padding-top:clamp(26px, 6vw, 80px);
  padding-bottom:clamp(48px, 7vw, 96px);
  border-bottom:1px solid var(--linha);
}
.hero__grid{
  display:grid;
  grid-template-columns:112px 1fr;
  column-gap:16px;
  grid-template-areas:
    "pub pub"
    "h1 h1"
    "sub sub"
    "foto lista"
    "acao acao"
    "prova prova";
}
.hero__publico{
  grid-area:pub;
  font-size:15px; font-weight:700; line-height:1.4; color:var(--petroleo);
}
.hero__h1{
  grid-area:h1;
  margin-top:12px;
  font-size:clamp(29px, 5.4vw, 56px);
  line-height:1.08;
  letter-spacing:-.02em;
}
.hero__sub{
  grid-area:sub;
  margin-top:14px;
  font-size:16.5px; line-height:1.55; color:var(--texto);
}
.hero__foto{
  grid-area:foto;
  margin-top:20px;
  align-self:start;
}
.hero__foto img{
  width:100%; aspect-ratio:3/4; object-fit:cover; object-position:50% 18%;
  border-radius:var(--r-sm);
  background:var(--nevoa);
}
.hero__foto figcaption{ display:none; }
.hero__lista{
  grid-area:lista;
  margin-top:20px;
  align-self:center;
  display:flex; flex-direction:column; gap:7px;
  font-size:14.5px; line-height:1.3; color:var(--texto);
}
.hero__lista li{ position:relative; padding-left:16px; }
.hero__lista li::before{
  content:''; position:absolute; left:0; top:.42em; width:7px; height:7px; border-radius:50%;
  background:var(--petroleo);
}
.hero__acao{ grid-area:acao; }
.hero__acao :deep(.acao){ margin-top:22px; }
.hero__prova{
  grid-area:prova;
  margin-top:18px; padding-top:16px; border-top:1px solid var(--linha);
  font-size:15px; color:var(--texto);
}

@media (min-width:960px){
  .hero__grid{
    grid-template-columns:minmax(0, 1fr) 380px;
    column-gap:72px;
    grid-template-rows:auto auto auto auto auto 1fr;
    grid-template-areas:
      "pub foto"
      "h1 foto"
      "sub foto"
      "lista foto"
      "acao foto"
      "prova foto";
  }
  .hero__h1{ margin-top:16px; }
  .hero__sub{ margin-top:22px; font-size:19.5px; line-height:1.55; max-width:36em; }
  .hero__foto{ margin-top:0; }
  .hero__foto img{ aspect-ratio:2/3; border-radius:var(--r); }
  .hero__foto figcaption{
    display:block; margin-top:12px; font-size:14.5px; color:var(--suave);
  }
  .hero__lista{ margin-top:28px; font-size:17.5px; gap:9px; align-self:start; }
  .hero__acao :deep(.acao){ margin-top:32px; }
  .hero__prova{ align-self:start; margin-top:28px; border-top:0; padding-top:0; }
}
</style>
