<script setup>
import { porDentro } from '../content.js';
const fotos = ['/img/plataforma-screenshot.webp', '/img/stefanny-gravacao.webp', '/img/material-pdf.webp'];
const alts = ['Plataforma do desafio no celular', 'Stefanny gravando as aulas', 'Material em PDF de um dos dias'];
</script>

<template>
  <section class="sec dentro">
    <div class="wrap">
      <header class="cab centro rev">
        <span class="olho">{{ porDentro.olho }}</span>
        <h2 class="t-sec">{{ porDentro.titulo }}</h2>
      </header>

      <div class="grade">
        <article v-for="(b, i) in porDentro.blocos" :key="b.t" class="bloco rev" :style="{ transitionDelay: i * 100 + 'ms' }">
          <figure class="bloco__img">
            <img :src="fotos[i]" :alt="alts[i]" loading="lazy" width="400" height="600" />
          </figure>
          <span class="bloco__tag">{{ b.t }}</span>
          <h3>{{ b.h }}</h3>
          <p>{{ b.d }}</p>
        </article>
      </div>

      <p class="dentro__rodape centro rev">{{ porDentro.rodape }}</p>
    </div>
  </section>
</template>

<style scoped>
.cab{ display:flex; flex-direction:column; align-items:center; gap:15px; }
.grade{ margin-top:clamp(38px,4.6vw,60px); display:grid; gap:var(--gap); grid-template-columns:repeat(3,1fr); }
.bloco{ display:flex; flex-direction:column; gap:9px; }
.bloco__img{
  margin:0 0 14px; border-radius:var(--r-lg); overflow:hidden;
  background:var(--linho); border:1px solid var(--linha);
  box-shadow:var(--sombra-md);
}
.bloco__img img{ width:100%; aspect-ratio:2/3; object-fit:cover; transition:transform .9s var(--ease); }
.bloco:hover .bloco__img img{ transform:scale(1.04); }
.bloco__tag{ font-size:11.5px; letter-spacing:.16em; text-transform:uppercase; color:var(--ambar-esc); font-weight:600; }
.bloco h3{ font-size:20px; text-wrap:balance; }
.bloco p{ font-size:15.3px; color:var(--tx-suave); line-height:1.62; }
.dentro__rodape{
  margin-top:clamp(34px,4vw,52px); font-family:'Fraunces',serif; font-size:clamp(17px,2vw,21px);
  color:var(--tx-forte);
}
@media (max-width:860px){ .grade{ grid-template-columns:1fr; max-width:460px; margin-inline:auto; } }
</style>
