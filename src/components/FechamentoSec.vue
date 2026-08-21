<script setup>
import { fechamento, oferta, LINKS } from '../content.js';
</script>

<template>
  <section class="sec sec--noite fec">
    <div class="fec__aura" aria-hidden="true"></div>
    <div class="wrap fec__in">
      <div class="fec__carta rev">
        <span class="olho">{{ fechamento.olho }}</span>
        <h2 class="t-sec">{{ fechamento.titulo }}</h2>
        <p v-for="(p, i) in fechamento.paragrafos" :key="i">{{ p }}</p>
        <p class="fec__ass">{{ fechamento.assinatura }}</p>
      </div>

      <div class="fec__caixa rev">
        <h3>{{ fechamento.resumoTitulo }}</h3>
        <ul>
          <li v-for="(r, i) in fechamento.resumo" :key="i"><span aria-hidden="true">✓</span>{{ r }}</li>
        </ul>
        <div class="preco">
          <strong>{{ oferta.parcelas }}</strong>
          <span>{{ oferta.avista }}</span>
        </div>
        <a class="btn btn--bloco" :href="LINKS.checkout" target="_blank" rel="noopener">
          {{ fechamento.cta }}<span class="seta" aria-hidden="true">→</span>
        </a>
        <a class="btn btn--fantasma btn--bloco zap" :href="LINKS.whatsapp" target="_blank" rel="noopener">
          {{ oferta.ctaSec }}
        </a>
        <p class="fec__rodape">{{ fechamento.rodape }}</p>
      </div>
    </div>
  </section>
</template>

<style scoped>
.fec{ overflow:hidden; isolation:isolate; }
.fec__aura{
  position:absolute; inset:0; z-index:-1;
  background:radial-gradient(90% 80% at 50% 100%, rgba(217,164,65,.16), transparent 62%);
}
.fec__in{ display:grid; grid-template-columns:1.05fr .95fr; gap:clamp(32px,5vw,72px); align-items:center; }
.fec__carta{ display:flex; flex-direction:column; gap:15px; }
.fec__carta .t-sec{ max-width:18ch; text-wrap:balance; }
.fec__carta p{ font-size:16.4px; line-height:1.72; color:var(--tx-claro-2); max-width:52ch; }
.fec__ass{
  margin-top:8px; font-family:'Fraunces',serif; font-style:italic;
  font-size:clamp(17px,2vw,21px) !important; line-height:1.45 !important; color:var(--ambar-claro) !important;
}
.fec__caixa{
  padding:clamp(26px,3.2vw,40px); border-radius:var(--r-xl);
  background:linear-gradient(165deg,rgba(255,255,255,.09),rgba(255,255,255,.035));
  border:1px solid rgba(240,197,114,.26);
  box-shadow:0 30px 70px rgba(0,0,0,.4);
}
.fec__caixa h3{ font-family:'Inter',sans-serif; font-size:13px; letter-spacing:.14em; text-transform:uppercase; color:var(--ambar-claro); font-weight:600; }
.fec__caixa ul{ list-style:none; margin:18px 0 0; padding:0; display:flex; flex-direction:column; gap:11px; }
.fec__caixa li{
  display:grid; grid-template-columns:auto 1fr; gap:11px; align-items:start;
  font-size:15.2px; line-height:1.55; color:#EFE5F0;
}
.fec__caixa li span{
  width:20px; height:20px; border-radius:50%; display:grid; place-items:center; margin-top:2px;
  font-size:11px; font-weight:700; color:#2A1B06;
  background:linear-gradient(140deg,var(--ambar-claro),var(--ambar));
}
.preco{
  margin:24px 0 20px; padding:20px 0; text-align:center;
  border-top:1px solid var(--linha-dark); border-bottom:1px solid var(--linha-dark);
  display:flex; flex-direction:column; gap:4px;
}
.preco strong{ font-family:'Fraunces',serif; font-size:clamp(32px,4.4vw,44px); color:#FFF6E6; line-height:1.05; }
.preco span{ font-size:14.6px; color:var(--ambar-claro); }
.zap{ margin-top:12px; }
.fec__rodape{ margin-top:16px; text-align:center; font-size:12.6px; color:var(--tx-claro-2); opacity:.82; }
@media (max-width:900px){
  .fec__in{ grid-template-columns:1fr; }
  .fec__carta .t-sec{ max-width:100%; }
}
</style>
