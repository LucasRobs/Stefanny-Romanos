<script setup>
import { solucao } from '../content.js';
</script>

<template>
  <section class="sec sec--linho" id="desafio">
    <div class="wrap">
      <header class="cab rev">
        <span class="olho">{{ solucao.olho }}</span>
        <h2 class="t-sec">{{ solucao.titulo }}</h2>
        <p class="lead">{{ solucao.texto }}</p>
      </header>

      <ul class="pilares">
        <li v-for="(p, i) in solucao.pilares" :key="p.t" class="card pilar rev" :style="{ transitionDelay: (i % 4) * 80 + 'ms' }">
          <span class="pilar__marca" aria-hidden="true"></span>
          <h3>{{ p.t }}</h3>
          <p>{{ p.d }}</p>
        </li>
      </ul>
    </div>
  </section>
</template>

<style scoped>
.cab{ display:grid; grid-template-columns:1fr 1fr; gap:clamp(18px,3vw,48px); align-items:end; }
.cab .olho{ grid-column:1/-1; }
.cab .t-sec{ text-wrap:balance; }
.cab .lead{ padding-bottom:4px; }
.pilares{ list-style:none; margin:clamp(38px,4.6vw,60px) 0 0; padding:0; display:grid; gap:var(--gap); grid-template-columns:repeat(4,1fr); }
.pilar{ display:flex; flex-direction:column; gap:10px; }
.pilar__marca{
  width:30px; height:30px; border-radius:9px; margin-bottom:6px;
  background:linear-gradient(140deg,var(--ambar-claro),var(--ambar-esc));
  box-shadow:0 4px 12px rgba(184,134,43,.26);
  position:relative;
}
.pilar__marca::after{
  content:''; position:absolute; inset:9px; border-radius:3px;
  background:rgba(255,255,255,.85);
}
.pilar h3{ font-size:18.5px; }
.pilar p{ font-size:15.3px; color:var(--tx-suave); line-height:1.6; }
@media (max-width:980px){ .pilares{ grid-template-columns:repeat(2,1fr); } }
@media (max-width:760px){ .cab{ grid-template-columns:1fr; } }
@media (max-width:520px){ .pilares{ grid-template-columns:1fr; } }
</style>
