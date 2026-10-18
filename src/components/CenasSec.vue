<script setup>
import { cenas } from '../content.js';
/* cena que é fala da própria leitora vai em itálico */
const fala = t => t.startsWith('“');
</script>

<template>
  <section class="sec sec--nevoa">
    <div class="col">
      <h2 class="h2 cab">{{ cenas.titulo }}</h2>
      <ul class="cenas">
        <li v-for="(c, i) in cenas.itens" :key="i" class="cena">
          <h3 class="cena__t" :class="{ 'cena__t--fala': fala(c.t) }">{{ c.t }}</h3>
          <p class="cena__d">{{ c.d }}</p>
        </li>
      </ul>
      <p class="cenas__fecho">{{ cenas.fecho }}</p>
    </div>
  </section>
</template>

<style scoped>
.cenas{ border-top:1px solid var(--linha); }
.cena{ padding-block:22px; border-bottom:1px solid var(--linha); }
.cena__t{ font-size:clamp(21px, 2.4vw, 25px); line-height:1.22; }
.cena__t--fala{ font-style:italic; }
.cena__d{ margin-top:8px; color:var(--texto); }
.cenas__fecho{ margin-top:28px; font-weight:700; color:var(--tinta); }
</style>
