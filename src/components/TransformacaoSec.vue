<script setup>
import { transformacao } from '../content.js';
</script>

<template>
  <section class="sec sec--nevoa">
    <div class="larga">
      <h2 class="h2 cab tr__h">{{ transformacao.titulo }}</h2>
      <div class="tr" role="table" :aria-label="transformacao.titulo">
        <div class="tr__cab" role="row">
          <span role="columnheader">Antes</span>
          <span role="columnheader">Com o desafio</span>
        </div>
        <div v-for="(p, i) in transformacao.pares" :key="i" class="tr__par" role="row">
          <p class="tr__antes" role="cell"><span class="tr__rot">Antes</span>{{ p.antes }}</p>
          <p class="tr__depois" role="cell"><span class="tr__rot">Com o desafio</span>{{ p.depois }}</p>
        </div>
      </div>
      <p class="nota tr__nota">{{ transformacao.nota }}</p>
    </div>
  </section>
</template>

<style scoped>
.tr__h, .tr, .tr__nota{ max-width:900px; margin-inline:auto; }
.tr__h{ margin-bottom:clamp(28px, 4vw, 44px); }
.tr__cab{ display:none; }
.tr__par{ padding-block:18px; border-top:1px solid var(--linha); display:grid; gap:10px; }
.tr__par:last-child{ border-bottom:1px solid var(--linha); }
.tr__rot{ display:block; font-size:13.5px; font-weight:700; margin-bottom:2px; }
.tr__antes{ color:var(--suave); }
.tr__antes .tr__rot{ color:var(--suave); }
.tr__depois{ color:var(--tinta); padding-left:14px; border-left:3px solid var(--petroleo); }
.tr__depois .tr__rot{ color:var(--petroleo); }
.tr__nota{ margin-top:20px; }
@media (min-width:760px){
  .tr__cab{
    display:grid; grid-template-columns:1fr 1fr; gap:40px; padding-bottom:12px;
    font-size:14.5px; font-weight:700;
  }
  .tr__cab span:first-child{ color:var(--suave); }
  .tr__cab span:last-child{ color:var(--petroleo); padding-left:17px; }
  .tr__par{ grid-template-columns:1fr 1fr; gap:40px; padding-block:20px; }
  .tr__rot{ display:none; }
}
</style>
