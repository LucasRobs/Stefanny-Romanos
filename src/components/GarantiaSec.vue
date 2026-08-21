<script setup>
import { garantia } from '../content.js';
</script>

<template>
  <section class="sec gar">
    <div class="wrap-sm centro">
      <div class="gar__selo rev" aria-hidden="true">
        <span>7</span>
        <em>dias</em>
      </div>
      <span class="olho rev">{{ garantia.olho }}</span>
      <h2 class="t-sec rev">{{ garantia.titulo }}</h2>
      <p class="gar__texto rev">{{ garantia.texto }}</p>
      <p class="gar__linha rev">{{ garantia.selo }}</p>
    </div>
  </section>
</template>

<style scoped>
.gar .wrap-sm{ display:flex; flex-direction:column; align-items:center; gap:16px; }
.gar__selo{
  width:96px; height:96px; border-radius:50%; display:grid; place-items:center; gap:0;
  background:radial-gradient(circle at 36% 30%, #fff, var(--linho) 60%);
  border:1px solid var(--linha-esc);
  box-shadow:var(--sombra-md), inset 0 0 0 6px rgba(217,164,65,.14);
  margin-bottom:8px;
}
.gar__selo span{ font-family:'Fraunces',serif; font-size:34px; line-height:1; color:var(--ambar-esc); }
.gar__selo em{ font-style:normal; font-size:11px; letter-spacing:.2em; text-transform:uppercase; color:var(--tx-suave); }
.gar .t-sec{ max-width:20ch; text-wrap:balance; }
.gar__texto{ font-size:16.4px; line-height:1.72; color:var(--tx-suave); max-width:56ch; }
.gar__linha{
  margin-top:6px; font-size:12.5px; letter-spacing:.14em; text-transform:uppercase; font-weight:600;
  color:var(--ambar-esc); padding:9px 18px; border-radius:var(--r-pill);
  border:1px solid rgba(217,164,65,.3); background:rgba(217,164,65,.08);
}
</style>
