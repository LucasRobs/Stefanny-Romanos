<script setup>
import { virada } from '../content.js';
</script>

<template>
  <section class="sec">
    <div class="col">
      <h2 class="h2 virada__h">{{ virada.titulo }}</h2>
      <div class="texto virada__texto">
        <p v-for="(p, i) in virada.paragrafos" :key="i">{{ p }}</p>
      </div>
      <blockquote class="versiculo">
        <p>{{ virada.versiculo }}</p>
        <cite>{{ virada.ref }}</cite>
      </blockquote>
      <p class="virada__ponte">{{ virada.ponte }}</p>
    </div>
  </section>
</template>

<style scoped>
.virada__h{ font-size:clamp(32px, 5vw, 50px); }
.virada__texto{ margin-top:24px; }
.versiculo{
  margin:28px 0 0; padding:4px 0 4px 22px;
  border-left:3px solid var(--petroleo);
}
.versiculo p{
  font-family:var(--serif); font-style:italic;
  font-size:clamp(23px, 3vw, 30px); line-height:1.3; color:var(--tinta);
}
.versiculo cite{
  display:block; margin-top:10px;
  font-style:normal; font-size:15px; font-weight:700; color:var(--petroleo);
}
.virada__ponte{ margin-top:28px; font-weight:700; color:var(--tinta); }
</style>
