<script setup>
import { oferta, LINKS } from '../content.js';
</script>

<template>
  <section class="sec sec--noite ofe" id="oferta">
    <div class="ofe__aura" aria-hidden="true"></div>
    <div class="wrap ofe__in">
      <div class="ofe__lado rev">
        <span class="olho">{{ oferta.olho }}</span>
        <h2 class="t-sec">{{ oferta.titulo }}</h2>
        <figure class="ofe__img">
          <img src="/img/produto-romanos-12-2.webp" alt="Desafio Romanos 12:2" loading="lazy" width="724" height="543" />
        </figure>
      </div>

      <div class="ofe__caixa rev">
        <h3 class="ofe__inclui">O que está incluído</h3>
        <ul>
          <li v-for="(i, k) in oferta.inclui" :key="k"><span aria-hidden="true">✓</span>{{ i }}</li>
        </ul>

        <div class="preco">
          <span class="preco__de">{{ oferta.de }}</span>
          <strong class="preco__parc">{{ oferta.parcelas }}</strong>
          <span class="preco__avista">{{ oferta.avista }}</span>
        </div>

        <a class="btn btn--bloco" :href="LINKS.checkout" target="_blank" rel="noopener">
          {{ oferta.cta }}<span class="seta" aria-hidden="true">→</span>
        </a>
        <a class="btn btn--fantasma btn--bloco zap" :href="LINKS.whatsapp" target="_blank" rel="noopener">
          {{ oferta.ctaSec }}
        </a>
        <p class="ofe__rodape">{{ oferta.rodape }}</p>
      </div>
    </div>
  </section>
</template>

<style scoped>
.ofe{ overflow:hidden; isolation:isolate; }
.ofe__aura{
  position:absolute; inset:0; z-index:-1;
  background:radial-gradient(80% 70% at 20% 30%, rgba(217,164,65,.15), transparent 60%);
}
.ofe__in{ display:grid; grid-template-columns:1fr .9fr; gap:clamp(30px,5vw,68px); align-items:center; }
.ofe__lado{ display:flex; flex-direction:column; gap:16px; }
.ofe__lado .t-sec{ max-width:17ch; text-wrap:balance; }
.ofe__img{ margin:12px 0 0; border-radius:var(--r-lg); overflow:hidden; box-shadow:0 26px 60px rgba(0,0,0,.4); }
.ofe__img img{ width:100%; }
.ofe__caixa{
  padding:clamp(26px,3.2vw,40px); border-radius:var(--r-xl);
  background:linear-gradient(165deg,rgba(255,255,255,.09),rgba(255,255,255,.035));
  border:1px solid rgba(240,197,114,.26);
  box-shadow:0 30px 70px rgba(0,0,0,.4);
  backdrop-filter:blur(3px);
}
.ofe__inclui{ font-size:13px; letter-spacing:.14em; text-transform:uppercase; color:var(--ambar-claro); font-family:'Inter',sans-serif; font-weight:600; }
.ofe__caixa ul{ list-style:none; margin:18px 0 0; padding:0; display:flex; flex-direction:column; gap:12px; }
.ofe__caixa li{
  display:grid; grid-template-columns:auto 1fr; gap:11px; align-items:start;
  font-size:15.4px; line-height:1.55; color:#EFE5F0;
}
.ofe__caixa li span{
  width:20px; height:20px; border-radius:50%; display:grid; place-items:center; margin-top:2px;
  font-size:11px; font-weight:700; color:#2A1B06;
  background:linear-gradient(140deg,var(--ambar-claro),var(--ambar));
}
.preco{
  margin:26px 0 22px; padding:22px 0; text-align:center;
  border-top:1px solid var(--linha-dark); border-bottom:1px solid var(--linha-dark);
  display:flex; flex-direction:column; gap:5px;
}
.preco__de{ font-size:14px; color:var(--tx-claro-2); text-decoration:line-through; opacity:.7; }
.preco__parc{
  font-family:'Fraunces',serif; font-size:clamp(34px,4.6vw,48px); line-height:1.05; color:#FFF6E6;
}
.preco__avista{ font-size:15px; color:var(--ambar-claro); }
.zap{ margin-top:12px; }
.ofe__rodape{ margin-top:16px; text-align:center; font-size:12.8px; color:var(--tx-claro-2); opacity:.82; }
@media (max-width:900px){
  .ofe__in{ grid-template-columns:1fr; }
  .ofe__lado .t-sec{ max-width:100%; }
  .ofe__img{ max-width:460px; }
}
</style>
