<script setup>
import { oferta, garantia, LINKS } from '../content.js';
import Botao from './Botao.vue';
</script>

<template>
  <section class="sec sec--nevoa" id="oferta">
    <div class="caixa">
      <div class="caixa__oferta">
        <h2 class="h2 ofe__h">{{ oferta.titulo }}</h2>

        <p class="ofe__rot">{{ oferta.stackTitulo }}</p>
        <ul class="stack">
          <li v-for="s in oferta.stack" :key="s.t">
            <span>{{ s.t }}</span>
            <s v-if="s.valor">{{ s.valor }}</s>
          </li>
        </ul>

        <p class="soma">
          <span>{{ oferta.somaRotulo }}</span>
          <s>{{ oferta.soma }}</s>
        </p>

        <div class="preco">
          <p class="preco__rot">{{ oferta.hojeRotulo }}</p>
          <p class="preco__parc">{{ oferta.parcelas }}</p>
          <p class="preco__vista">{{ oferta.avista }}</p>
          <p class="preco__dia">{{ oferta.porDia }}</p>
        </div>

        <Botao :texto="oferta.cta" posicao="oferta" checkout :micro="oferta.micro" />

        <ul class="selos">
          <li>
            <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="10.5" width="14" height="10" rx="2" /><path d="M8.5 10.5V8a3.5 3.5 0 0 1 7 0v2.5" /></svg>
            {{ oferta.selos[0] }}
          </li>
          <li>
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M13 3L5 13.5h6L10 21l8-10.5h-6z" /></svg>
            {{ oferta.selos[1] }}
          </li>
          <li>
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3l7 3v5.5c0 4.3-3 7.7-7 9-4-1.3-7-4.7-7-9V6z" /><path d="M9 12l2.2 2.2L15.5 10" /></svg>
            {{ oferta.selos[2] }}
          </li>
        </ul>

        <p v-if="LINKS.whatsapp" class="ofe__zap">
          <a class="link-zap" :href="LINKS.whatsapp" data-cta="whatsapp-oferta" target="_blank" rel="noopener">{{ oferta.zap }}</a>
        </p>
      </div>

      <div class="caixa__garantia" id="garantia">
        <div class="selo" aria-hidden="true">
          <span class="selo__n">{{ garantia.dias }}</span>
          <span class="selo__t">dias</span>
        </div>
        <div>
          <h3 class="h3">{{ garantia.titulo }}</h3>
          <p class="gar__texto">{{ garantia.texto }}</p>
          <p class="gar__como">{{ garantia.como }}</p>
          <p class="gar__ass">{{ garantia.assinatura }}</p>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
#oferta{ scroll-margin-top:12px; }
.caixa{
  max-width:600px;
  margin-inline:max(14px, calc((100% - 600px) / 2));
  background:var(--papel);
  border:1px solid var(--linha);
  border-top:4px solid var(--petroleo);
  border-radius:var(--r);
  box-shadow:0 30px 60px -40px rgba(21,32,43,.4);
}
.caixa__oferta{ padding:clamp(24px, 5vw, 44px); }
.ofe__h{ font-size:clamp(27px, 3.6vw, 36px); }
.ofe__rot{ margin-top:26px; font-size:14.5px; font-weight:700; color:var(--petroleo); }
.stack{ margin-top:10px; }
.stack li{
  display:flex; justify-content:space-between; gap:16px;
  padding:11px 0 11px 28px; position:relative;
  border-bottom:1px solid var(--linha); font-size:16.5px; color:var(--tinta);
}
.stack li::before{
  content:''; position:absolute; left:0; top:14px; width:18px; height:18px; border-radius:50%;
  background:var(--petroleo-claro) url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 20 20'%3E%3Cpath d='M5.5 10.4l3 3 6-6.6' fill='none' stroke='%231C6A72' stroke-width='2.2' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E") center/14px no-repeat;
}
.stack s{ color:var(--suave); white-space:nowrap; }
.soma{
  display:flex; justify-content:space-between; gap:16px; margin-top:14px;
  font-size:16px; color:var(--suave);
}
.soma s{ font-weight:700; }

.preco{ margin-top:24px; text-align:center; }
.preco__rot{ font-size:15px; color:var(--suave); }
.preco__parc{
  margin-top:4px;
  font-family:var(--serif); font-weight:500; color:var(--tinta);
  font-size:clamp(42px, 8vw, 54px); line-height:1.05; letter-spacing:-.02em;
}
.preco__vista{ margin-top:6px; font-size:17px; font-weight:700; color:var(--tinta); }
.preco__dia{ margin-top:8px; font-size:15.5px; color:var(--petroleo); }

.caixa__oferta :deep(.acao){ margin-top:24px; text-align:center; }
.caixa__oferta :deep(.btn){ width:100%; min-width:0; }
.caixa__oferta :deep(.acao__micro){ margin-inline:auto; }

.selos{
  margin-top:20px; padding-top:18px; border-top:1px solid var(--linha);
  display:flex; flex-wrap:wrap; justify-content:center; gap:10px 20px;
  font-size:14px; color:var(--texto);
}
.selos li{ display:inline-flex; align-items:center; gap:7px; }
.selos svg{ width:18px; height:18px; fill:none; stroke:var(--petroleo); stroke-width:1.8; stroke-linecap:round; stroke-linejoin:round; }
.ofe__zap{ margin-top:12px; text-align:center; }

.caixa__garantia{
  padding:clamp(24px, 5vw, 40px) clamp(24px, 5vw, 44px);
  border-top:1px dashed var(--linha);
  background:var(--nevoa);
  border-radius:0 0 var(--r) var(--r);
  display:grid; grid-template-columns:72px 1fr; gap:18px; align-items:start;
}
.selo{
  width:72px; height:72px; border-radius:50%;
  border:2px solid var(--petroleo);
  box-shadow:inset 0 0 0 4px var(--nevoa), inset 0 0 0 5px var(--petroleo);
  display:flex; flex-direction:column; align-items:center; justify-content:center;
  color:var(--petroleo); line-height:1;
}
.selo__n{ font-family:var(--serif); font-size:30px; }
.selo__t{ font-size:12.5px; font-weight:700; margin-top:1px; }
.gar__texto{ margin-top:10px; font-size:16.5px; }
.gar__como{ margin-top:10px; font-size:15.5px; color:var(--suave); }
.gar__ass{ margin-top:12px; font-family:var(--serif); font-style:italic; font-size:20px; color:var(--tinta); }
@media (max-width:420px){
  .caixa__garantia{ grid-template-columns:1fr; }
}
</style>
