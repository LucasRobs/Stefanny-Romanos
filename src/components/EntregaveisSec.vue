<script setup>
import { entregaveis } from '../content.js';
</script>

<template>
  <section class="sec sec--linho" id="recebe">
    <div class="wrap">
      <header class="cab centro rev">
        <span class="olho">{{ entregaveis.olho }}</span>
        <h2 class="t-sec">{{ entregaveis.titulo }}</h2>
      </header>

      <ul class="itens">
        <li v-for="(e, i) in entregaveis.itens" :key="e.n" class="card item rev" :style="{ transitionDelay: (i % 2) * 90 + 'ms' }">
          <div class="item__topo">
            <span class="item__n">{{ e.n }}</span>
            <span class="item__tag">{{ e.tag }}</span>
          </div>
          <h3>{{ e.t }}</h3>
          <p>{{ e.d }}</p>
        </li>
      </ul>
    </div>
  </section>
</template>

<style scoped>
.cab{ display:flex; flex-direction:column; align-items:center; gap:15px; }
.cab .t-sec{ max-width:22ch; text-wrap:balance; }
.itens{ list-style:none; margin:clamp(38px,4.6vw,60px) 0 0; padding:0; display:grid; gap:var(--gap); grid-template-columns:repeat(2,1fr); }
.item{ display:flex; flex-direction:column; gap:11px; }
.item__topo{ display:flex; align-items:center; justify-content:space-between; gap:12px; }
.item__n{ font-family:'Fraunces',serif; font-size:26px; color:var(--linha-esc); line-height:1; }
.item__tag{
  font-size:11px; letter-spacing:.12em; text-transform:uppercase; font-weight:600;
  color:var(--ambar-esc); padding:5px 11px; border-radius:var(--r-pill);
  background:rgba(217,164,65,.11); border:1px solid rgba(217,164,65,.24);
}
.item h3{ font-size:21px; margin-top:4px; text-wrap:balance; }
.item p{ font-size:15.6px; color:var(--tx-suave); line-height:1.64; }
@media (max-width:760px){ .itens{ grid-template-columns:1fr; } }
</style>
