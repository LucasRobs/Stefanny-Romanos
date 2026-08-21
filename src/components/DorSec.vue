<script setup>
import { dor } from '../content.js';
</script>

<template>
  <section class="sec sec--linho" id="dor">
    <div class="wrap">
      <header class="cab centro rev">
        <span class="olho">{{ dor.olho }}</span>
        <h2 class="t-sec">{{ dor.titulo }}</h2>
        <p class="lead">{{ dor.intro }}</p>
      </header>

      <ol class="passos">
        <li v-for="(p, i) in dor.passos" :key="p.n" class="card passo rev" :style="{ transitionDelay: (i % 3) * 90 + 'ms' }">
          <span class="passo__n">{{ p.n }}</span>
          <h3 class="passo__t">{{ p.t }}</h3>
          <p class="passo__d">{{ p.d }}</p>
        </li>
      </ol>
    </div>
  </section>
</template>

<style scoped>
.cab{ display:flex; flex-direction:column; align-items:center; gap:16px; max-width:30ch; margin-inline:auto; }
.cab .t-sec{ text-wrap:balance; }
.cab .lead{ max-width:56ch; text-wrap:pretty; }
.passos{ list-style:none; margin:clamp(40px,5vw,64px) 0 0; padding:0; display:grid; gap:var(--gap); grid-template-columns:repeat(3,1fr); }
.passo{ position:relative; padding-top:34px; }
.passo__n{
  position:absolute; top:22px; left:clamp(22px,2.6vw,32px);
  font-family:'Fraunces',serif; font-size:13px; font-weight:600; letter-spacing:.1em;
  color:var(--ambar-esc);
}
.passo__t{ font-size:19.5px; margin-top:20px; }
.passo__d{ margin-top:10px; font-size:15.6px; color:var(--tx-suave); line-height:1.62; }
@media (max-width:900px){ .passos{ grid-template-columns:repeat(2,1fr); } }
@media (max-width:600px){ .passos{ grid-template-columns:1fr; } .cab{ max-width:100%; } }
</style>
