<script setup>
import { autoridade } from '../content.js';
</script>

<template>
  <section class="sec aut" id="quem">
    <div class="wrap aut__in">
      <div class="aut__foto rev">
        <div class="aut__moldura">
          <img src="/img/stefanny-about.webp" alt="Stefanny Martinez, psicóloga cristã" loading="lazy" width="400" height="600" />
        </div>
        <div class="aut__cred">
          <div v-for="c in autoridade.credenciais" :key="c.n">
            <strong>{{ c.n }}</strong>
            <span>{{ c.d }}</span>
          </div>
        </div>
      </div>

      <div class="aut__texto rev">
        <span class="olho">{{ autoridade.olho }}</span>
        <h2 class="t-sec">{{ autoridade.titulo }}</h2>
        <p class="aut__nome">{{ autoridade.nome }}<em>{{ autoridade.papel }}</em></p>
        <p v-for="(p, i) in autoridade.paragrafos" :key="i" class="aut__p">{{ p }}</p>
      </div>
    </div>
  </section>
</template>

<style scoped>
.aut__in{ display:grid; grid-template-columns:.85fr 1fr; gap:clamp(32px,5vw,72px); align-items:center; }
.aut__moldura{
  position:relative; border-radius:var(--r-xl); overflow:hidden;
  box-shadow:var(--sombra-lg);
}
.aut__moldura::after{
  content:''; position:absolute; inset:0;
  background:linear-gradient(180deg,transparent 55%,rgba(23,17,31,.42));
}
.aut__moldura img{ width:100%; aspect-ratio:2/3; object-fit:cover; transition:transform 1s var(--ease); }
.aut__moldura:hover img{ transform:scale(1.03); }
.aut__cred{ margin-top:18px; display:grid; grid-template-columns:repeat(4,1fr); gap:8px; }
.aut__cred div{
  display:flex; flex-direction:column; gap:3px; padding:12px 8px; text-align:center;
  border-radius:var(--r-sm); background:var(--linho); border:1px solid var(--linha);
}
.aut__cred strong{ font-family:'Fraunces',serif; font-size:17px; color:var(--ambar-esc); }
.aut__cred span{ font-size:11.4px; line-height:1.35; color:var(--tx-suave); }
.aut__texto{ display:flex; flex-direction:column; gap:16px; }
.aut__texto .t-sec{ max-width:18ch; text-wrap:balance; }
.aut__nome{
  font-family:'Fraunces',serif; font-size:20px; color:var(--tx-forte); margin-top:4px;
  display:flex; align-items:baseline; gap:12px; flex-wrap:wrap;
}
.aut__nome em{
  font-family:'Inter',sans-serif; font-style:normal; font-size:12px; letter-spacing:.14em;
  text-transform:uppercase; color:var(--ambar-esc);
}
.aut__p{ font-size:16.2px; line-height:1.72; color:var(--tx-suave); }
.aut__p:last-child{ color:var(--tx-corpo); }
@media (max-width:880px){
  .aut__in{ grid-template-columns:1fr; }
  .aut__texto .t-sec{ max-width:100%; }
}
@media (max-width:480px){ .aut__cred{ grid-template-columns:repeat(2,1fr); } }
</style>
