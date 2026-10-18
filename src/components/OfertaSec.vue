<script setup>
import { oferta, LINKS } from '../content.js';
</script>

<template>
  <section class="sec sec--creme ofe" id="oferta">
    <div class="ofe__aura" aria-hidden="true"></div>
    <div class="wrap ofe__in">
      <div class="ofe__lado rev">
        <span class="olho">{{ oferta.olho }}</span>
        <h2 class="t-sec">{{ oferta.titulo }}</h2>
        <div class="ofe__fotos">
          <figure v-for="(f, k) in oferta.fotos" :key="k" class="ofe__foto" :class="{ 'ofe__foto--vazia': !f.src }">
            <img v-if="f.src" :src="f.src" :alt="f.alt" loading="lazy" />
            <span v-else class="ofe__ph" aria-hidden="true">Foto da mentoria</span>
          </figure>
        </div>
        <p class="ofe__fotosLeg">{{ oferta.fotosLegenda }}</p>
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
  background:radial-gradient(80% 70% at 20% 30%, rgba(222,190,133,.28), transparent 62%);
}
.ofe__in{ display:grid; grid-template-columns:1fr .9fr; gap:clamp(30px,5vw,68px); align-items:center; }
.ofe__lado{ display:flex; flex-direction:column; gap:16px; }
.ofe__lado .t-sec{ max-width:17ch; text-wrap:balance; }
.ofe__fotos{
  margin:12px 0 0; display:grid; gap:12px;
  grid-template-columns:repeat(2,1fr);
}
.ofe__foto{
  margin:0; border-radius:var(--r-lg); overflow:hidden; aspect-ratio:4/3;
  box-shadow:var(--sombra-md); border:1px solid var(--linha);
}
.ofe__foto:first-child{ grid-column:1/-1; aspect-ratio:16/9; }
.ofe__foto img{ width:100%; height:100%; object-fit:cover; display:block; }
.ofe__foto--vazia{
  display:grid; place-items:center; box-shadow:none;
  border:1px dashed var(--ambar);
  background:rgba(255,255,255,.6);
}
.ofe__ph{
  font-size:11.5px; letter-spacing:.14em; text-transform:uppercase;
  color:var(--ambar-esc); opacity:.85; text-align:center; padding:0 12px;
}
.ofe__fotosLeg{ margin-top:10px; font-size:12.8px; color:var(--tx-suave); }
.ofe__caixa{
  padding:clamp(26px,3.2vw,40px); border-radius:var(--r-xl);
  background:var(--papel);
  border:1px solid var(--linha-ouro);
  box-shadow:var(--sombra-lg);
}
.ofe__inclui{ font-size:13px; letter-spacing:.14em; text-transform:uppercase; color:var(--ambar-esc); font-family:'Inter',sans-serif; font-weight:600; }
.ofe__caixa ul{ list-style:none; margin:18px 0 0; padding:0; display:flex; flex-direction:column; gap:12px; }
.ofe__caixa li{
  display:grid; grid-template-columns:auto 1fr; gap:11px; align-items:start;
  font-size:15.4px; line-height:1.55; color:var(--tx-corpo);
}
.ofe__caixa li span{
  width:20px; height:20px; border-radius:50%; display:grid; place-items:center; margin-top:2px;
  font-size:11px; font-weight:700; color:#3B2E14;
  background:linear-gradient(140deg,var(--ambar-claro),var(--ambar));
}
.preco{
  margin:26px 0 22px; padding:22px 0; text-align:center;
  border-top:1px solid var(--linha); border-bottom:1px solid var(--linha);
  display:flex; flex-direction:column; gap:5px;
}
.preco__de{ font-size:14px; color:var(--tx-suave); text-decoration:line-through; }
.preco__parc{
  font-family:'Fraunces',serif; font-size:clamp(34px,4.6vw,48px); line-height:1.05; color:var(--tx-forte);
}
.preco__avista{ font-size:15px; color:var(--ambar-esc); font-weight:600; }
.zap{ margin-top:12px; }
.ofe__rodape{ margin-top:16px; text-align:center; font-size:12.8px; color:var(--tx-suave); }
@media (max-width:900px){
  .ofe__in{ grid-template-columns:1fr; }
  .ofe__lado .t-sec{ max-width:100%; }
  .ofe__fotos{ max-width:520px; width:100%; }
}
</style>
