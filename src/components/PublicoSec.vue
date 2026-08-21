<script setup>
import { publico } from '../content.js';
</script>

<template>
  <section class="sec pub">
    <div class="wrap pub__in">
      <div class="pub__sim rev">
        <span class="olho">{{ publico.olho }}</span>
        <h2 class="t-sec">{{ publico.titulo }}</h2>
        <ul class="lista">
          <li v-for="(i, k) in publico.itens" :key="k">
            <span class="tick" aria-hidden="true">✓</span>{{ i }}
          </li>
        </ul>
      </div>

      <aside class="pub__nao card rev">
        <h3 class="t-sub">{{ publico.naoE.titulo }}</h3>
        <ul class="lista lista--nao">
          <li v-for="(i, k) in publico.naoE.itens" :key="k">
            <span class="tick tick--nao" aria-hidden="true">×</span>{{ i }}
          </li>
        </ul>
      </aside>
    </div>
  </section>
</template>

<style scoped>
.pub__in{ display:grid; grid-template-columns:1.35fr .85fr; gap:clamp(28px,4vw,64px); align-items:start; }
.pub__sim{ display:flex; flex-direction:column; gap:16px; }
.pub__sim .t-sec{ max-width:20ch; text-wrap:balance; }
.lista{ list-style:none; margin:12px 0 0; padding:0; display:flex; flex-direction:column; gap:14px; }
.lista li{
  display:grid; grid-template-columns:auto 1fr; gap:13px; align-items:start;
  font-size:16.2px; line-height:1.6; color:var(--tx-corpo);
  padding-bottom:14px; border-bottom:1px solid var(--linha);
}
.lista li:last-child{ border-bottom:0; padding-bottom:0; }
.tick{
  width:23px; height:23px; border-radius:50%; display:grid; place-items:center; margin-top:2px;
  font-size:12px; font-weight:700; color:#fff;
  background:linear-gradient(140deg,var(--ambar),var(--ambar-esc));
  box-shadow:0 2px 7px rgba(184,134,43,.3);
}
.pub__nao{ background:var(--linho); position:sticky; top:96px; }
.pub__nao h3{ font-size:20px; }
.lista--nao li{ font-size:15.2px; color:var(--tx-suave); border-color:rgba(28,20,36,.07); }
.tick--nao{ background:rgba(28,20,36,.14); color:var(--tx-suave); box-shadow:none; font-size:14px; }
@media (max-width:880px){
  .pub__in{ grid-template-columns:1fr; }
  .pub__nao{ position:static; }
  .pub__sim .t-sec{ max-width:100%; }
}
</style>
