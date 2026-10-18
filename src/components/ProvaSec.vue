<script setup>
import { prova } from '../content.js';
import Botao from './Botao.vue';
</script>

<template>
  <section class="sec" id="depoimentos">
    <div class="col">
      <h2 class="prova__h">{{ prova.titulo }}</h2>
      <p class="prova__h2">{{ prova.titulo2 }}</p>
      <p class="prova__autor">{{ prova.tituloAutor }}</p>
      <p class="prova__num">{{ prova.numero }}</p>
    </div>

    <div class="larga">
      <ul class="relatos">
        <li v-for="(d, i) in prova.depoimentos" :key="i" class="relato">
          <blockquote>{{ d.texto }}</blockquote>
          <p class="relato__autor"><strong>{{ d.autora }}</strong>, {{ prova.papel }}</p>
        </li>
      </ul>
    </div>

    <div class="col">
      <p class="nota prova__leg">{{ prova.legenda }}</p>
      <Botao :texto="prova.cta" posicao="prova" />
    </div>
  </section>
</template>

<style scoped>
.prova__h{
  font-style:italic;
  font-size:clamp(28px, 4.4vw, 44px); line-height:1.16;
}
.prova__h2{ margin-top:14px; font-family:var(--serif); font-style:italic; font-size:clamp(20px, 2.4vw, 24px); line-height:1.35; color:var(--texto); }
.prova__autor{ margin-top:12px; font-size:15px; font-weight:700; color:var(--petroleo); }
.prova__num{ margin-top:clamp(32px, 4vw, 44px); font-weight:700; color:var(--tinta); }

.relatos{
  margin:24px auto 0; max-width:var(--col);
  display:grid; gap:0;
}
.relato{ padding-block:22px; border-top:1px solid var(--linha); }
.relato blockquote{ margin:0; font-size:17px; line-height:1.62; color:var(--texto); }
.relato__autor{ margin-top:12px; font-size:15px; color:var(--suave); }
@media (min-width:900px){
  .relatos{ max-width:none; grid-template-columns:1fr 1fr; column-gap:56px; }
  .relato:nth-last-child(-n+2){ border-bottom:1px solid var(--linha); }
}
@media (max-width:899px){ .relato:last-child{ border-bottom:1px solid var(--linha); } }
.prova__leg{ margin-top:18px; }
</style>
