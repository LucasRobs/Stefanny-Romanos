<script setup>
import { fechamento, hero } from '../content.js';
import Botao from './Botao.vue';
</script>

<template>
  <section class="sec sec--nevoa">
    <div class="col">
      <h2 class="h2 fec__h">{{ fechamento.titulo }}</h2>
      <div class="texto fec__texto">
        <p v-for="(p, i) in fechamento.paragrafos" :key="i">{{ p }}</p>
      </div>
      <p class="fec__ass">{{ fechamento.assinatura }}</p>
      <Botao :texto="fechamento.cta" posicao="final" checkout :micro="hero.micro" />
    </div>
  </section>
</template>

<style scoped>
.fec__h{ font-size:clamp(30px, 4.6vw, 46px); }
.fec__texto{ margin-top:22px; }
.fec__texto p:last-child{ font-weight:700; color:var(--tinta); }
.fec__ass{ margin-top:18px; font-family:var(--serif); font-style:italic; font-size:21px; color:var(--tinta); }
</style>
