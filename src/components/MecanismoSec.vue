<script setup>
import { ref, onMounted, onUnmounted } from 'vue';
import { mecanismo } from '../content.js';
import Botao from './Botao.vue';

/* A trilha dos 28 dias é o único movimento da página:
   quando ela entra na tela, os passos se acendem em sequência. */
const semanas = [0, 1, 2, 3].map(s => Array.from({ length: 7 }, (_, d) => s * 7 + d + 1));
const trilha = ref(null);
const acesa = ref(false);
let io = null;

onMounted(() => {
  const semMovimento = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (semMovimento || !('IntersectionObserver' in window)) { acesa.value = true; return; }
  io = new IntersectionObserver(([e]) => {
    if (e.isIntersecting) { acesa.value = true; io.disconnect(); }
  }, { threshold: 0.45 });
  io.observe(trilha.value);
});
onUnmounted(() => io && io.disconnect());
</script>

<template>
  <section class="sec" id="como-funciona">
    <div class="col">
      <h2 class="h2">{{ mecanismo.titulo }}</h2>
      <p class="mec__texto">{{ mecanismo.texto }}</p>
    </div>

    <div class="larga dia">
      <figure class="dia__img">
        <img src="/img/material-pdf.webp" :alt="mecanismo.diaImgAlt" width="400" height="600" loading="lazy" decoding="async" />
        <figcaption>{{ mecanismo.diaImgLegenda }}</figcaption>
      </figure>
      <div class="dia__txt">
        <h3 class="h3">{{ mecanismo.diaTitulo }}</h3>
        <ol class="dia__partes">
          <li v-for="(p, i) in mecanismo.dia" :key="p.t">
            <span class="dia__n" aria-hidden="true">{{ i + 1 }}</span>
            <div>
              <strong>{{ p.t }}</strong>
              <p>{{ p.d }}</p>
            </div>
          </li>
        </ol>
        <p class="dia__dur">{{ mecanismo.diaDuracao }}</p>
      </div>
    </div>

    <div class="col">
      <div class="trilha" ref="trilha" :class="{ 'trilha--on': acesa }">
        <h3 class="h3">{{ mecanismo.trilhaTitulo }}</h3>
        <p class="trilha__dia1">{{ mecanismo.trilhaDia1 }}</p>
        <ol class="trilha__grade" :aria-label="mecanismo.trilhaTitulo">
          <li v-for="(dias, s) in semanas" :key="s" class="trilha__semana">
            <span class="trilha__rot">Semana {{ s + 1 }}</span>
            <span
              v-for="d in dias"
              :key="d"
              class="ponto"
              :class="{ 'ponto--1': d === 1, 'ponto--28': d === 28 }"
              :style="{ transitionDelay: (d * 38) + 'ms' }"
            ><span class="sr">Dia </span>{{ d === 1 || d === 28 ? d : '' }}</span>
            <span class="aovivo" :style="{ transitionDelay: ((s + 1) * 7 * 38 + 60) + 'ms' }">
              <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="7" width="12" height="10" rx="2.2" /><path d="M15 10.6l5-3v8.8l-5-3" /></svg>
              <span class="sr">{{ mecanismo.trilhaAoVivo }}</span>
            </span>
          </li>
        </ol>
        <p class="trilha__leg">
          <span class="leg leg--dia" aria-hidden="true"></span> passo do dia
          <span class="leg leg--vivo" aria-hidden="true"></span> {{ mecanismo.trilhaAoVivo }}
        </p>
        <p class="nota">{{ mecanismo.trilhaNota }}</p>
      </div>

      <h3 class="h3 passos__t">{{ mecanismo.passosTitulo }}</h3>
      <ol class="passos">
        <li v-for="(p, i) in mecanismo.passos" :key="p.t">
          <span class="passos__n" aria-hidden="true">{{ i + 1 }}</span>
          <div>
            <strong>{{ p.t }}</strong>
            <p>{{ p.d }}</p>
          </div>
        </li>
      </ol>

      <Botao :texto="mecanismo.cta" posicao="mecanismo" />
    </div>
  </section>
</template>

<style scoped>
.mec__texto{ margin-top:20px; }

/* ---------- um dia do desafio ---------- */
.dia{
  margin-block:clamp(40px, 6vw, 72px);
  display:grid; gap:28px;
}
.dia__img{ max-width:250px; }
.dia__img img{
  width:100%; border-radius:6px;
  border:1px solid var(--linha);
  box-shadow:0 24px 48px -28px rgba(21,32,43,.45);
}
.dia__img figcaption{ margin-top:12px; font-size:14.5px; color:var(--suave); }
.dia__partes{ margin-top:18px; display:flex; flex-direction:column; gap:16px; }
.dia__partes li{ display:grid; grid-template-columns:34px 1fr; gap:12px; align-items:start; }
.dia__n{
  width:34px; height:34px; border-radius:50%;
  display:grid; place-items:center;
  font-family:var(--serif); font-size:18px; color:var(--petroleo);
  border:1.5px solid var(--petroleo);
}
.dia__partes strong{ display:block; font-size:17.5px; }
.dia__partes p{ font-size:16px; color:var(--texto); }
.dia__dur{ margin-top:20px; padding:14px 16px; border-radius:var(--r-sm); background:var(--petroleo-claro); color:var(--tinta); font-size:16px; }

@media (min-width:860px){
  .dia{
    grid-template-columns:300px minmax(0, 1fr); gap:64px; align-items:center;
    max-width:calc(900px + 2 * var(--gutter));
  }
  .dia__img{ max-width:none; }
}

/* ---------- a trilha dos 28 dias ---------- */
.trilha{
  padding:clamp(22px, 3.4vw, 34px);
  border:1px solid var(--linha); border-radius:var(--r);
}
.trilha__dia1{ margin-top:6px; font-size:15.5px; color:var(--petroleo); font-weight:700; }
.trilha__grade{ margin-top:20px; display:flex; flex-direction:column; gap:10px; }
.trilha__semana{ display:flex; align-items:center; gap:7px; }
.trilha__rot{ display:none; width:84px; flex:none; font-size:14px; color:var(--suave); }
.ponto, .aovivo{
  flex:none; width:31px; height:31px; border-radius:50%;
  display:grid; place-items:center;
  font-size:12.5px; font-weight:700; line-height:1;
}
.ponto{
  border:1.5px solid var(--linha); background:var(--papel); color:var(--petroleo);
  transition:background-color .35s ease, border-color .35s ease, color .35s ease;
}
.trilha--on .ponto{ background:var(--petroleo-claro); border-color:var(--petroleo-claro); }
.ponto--1, .trilha--on .ponto--1{ background:var(--petroleo); border-color:var(--petroleo); color:#fff; }
.trilha--on .ponto--28{ background:var(--papel); border-color:var(--petroleo); }
.aovivo{
  margin-left:6px; border-radius:9px; width:38px;
  border:1.5px dashed var(--linha); color:var(--suave);
  transition:border-color .35s ease, color .35s ease, background-color .35s ease;
}
.trilha--on .aovivo{ border-style:solid; border-color:var(--petroleo); color:var(--petroleo); }
.aovivo svg{ width:20px; height:20px; fill:none; stroke:currentColor; stroke-width:1.8; stroke-linejoin:round; }
.trilha__leg{
  margin-top:18px; display:flex; flex-wrap:wrap; align-items:center; gap:6px 8px;
  font-size:14.5px; color:var(--suave);
}
.leg{ display:inline-block; width:14px; height:14px; border-radius:50%; background:var(--petroleo-claro); }
.leg--vivo{ margin-left:10px; border-radius:4px; width:18px; background:none; border:1.5px solid var(--petroleo); }
.trilha .nota{ margin-top:8px; }
@media (min-width:600px){
  .trilha__rot{ display:block; }
  .ponto{ width:36px; height:36px; }
  .aovivo{ height:36px; width:44px; }
  .trilha__semana{ gap:9px; }
}

/* ---------- como funciona ---------- */
.passos__t{ margin-top:clamp(44px, 6vw, 64px); }
.passos{ margin-top:18px; display:flex; flex-direction:column; gap:18px; counter-reset:p; }
.passos li{ display:grid; grid-template-columns:34px 1fr; gap:12px; }
.passos__n{
  width:34px; height:34px; border-radius:50%;
  display:grid; place-items:center;
  font-family:var(--serif); font-size:18px; color:#fff; background:var(--tinta);
}
.passos strong{ display:block; font-size:17.5px; }
.passos p{ font-size:16px; }
</style>
