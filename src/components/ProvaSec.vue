<script setup>
import { prova } from '../content.js';
const prints = [
  '/img/depoimento-01.webp','/img/depoimento-02.webp','/img/depoimento-03.webp',
  '/img/depoimento-08.webp','/img/depoimento-09.webp'
];
</script>

<template>
  <section class="sec prova" id="depoimentos">
    <div class="wrap">
      <header class="cab centro rev">
        <span class="olho">{{ prova.olho }}</span>
        <h2 class="t-sec">{{ prova.titulo }}</h2>
      </header>

      <div class="numero rev">
        <strong>{{ prova.numero }}</strong>
        <span>{{ prova.numeroTexto }}</span>
      </div>

      <figure class="destaque rev">
        <blockquote>{{ prova.destaque }}</blockquote>
        <figcaption>{{ prova.destaqueAutor }}</figcaption>
      </figure>

      <div class="prints">
        <figure v-for="(p, i) in prints" :key="p" class="print rev" :style="{ transitionDelay: (i % 3) * 80 + 'ms' }">
          <img :src="p" :alt="'Depoimento de participante ' + (i + 1)" loading="lazy" width="600" height="800" />
        </figure>
      </div>
      <p class="legenda centro rev">{{ prova.legenda }}</p>

      <div class="presencial card rev">
        <h3 class="t-sub">{{ prova.presencial.titulo }}</h3>
        <p>{{ prova.presencial.texto }}</p>
      </div>
    </div>
  </section>
</template>

<style scoped>
.cab{ display:flex; flex-direction:column; align-items:center; gap:15px; }
.numero{
  margin:clamp(30px,3.6vw,44px) auto 0; display:flex; align-items:baseline; justify-content:center; gap:12px;
  flex-wrap:wrap; text-align:center;
}
.numero strong{
  font-family:'Fraunces',serif; font-size:clamp(44px,7vw,74px); line-height:1;
  color:transparent; background:linear-gradient(140deg,var(--ambar),var(--ambar-esc));
  -webkit-background-clip:text; background-clip:text;
}
.numero span{ font-size:16px; color:var(--tx-suave); }
.destaque{
  margin:clamp(28px,3.4vw,40px) auto 0; max-width:52ch; text-align:center;
  padding:clamp(24px,3vw,36px); border-radius:var(--r-lg);
  background:var(--linho); border:1px solid var(--linha);
}
.destaque blockquote{
  margin:0; font-family:'Fraunces',serif; font-style:italic;
  font-size:clamp(18px,2.2vw,23px); line-height:1.44; color:var(--tx-forte); text-wrap:balance;
}
.destaque figcaption{ margin-top:14px; font-size:12px; letter-spacing:.14em; text-transform:uppercase; color:var(--ambar-esc); }
.prints{ margin-top:clamp(30px,3.6vw,44px); display:grid; gap:16px; grid-template-columns:repeat(5,1fr); align-items:start; }
.print{
  margin:0; border-radius:var(--r-md); overflow:hidden;
  border:1px solid var(--linha); background:#fff; box-shadow:var(--sombra-sm);
  transition:transform .4s var(--ease), box-shadow .4s var(--ease);
}
.print:hover{ transform:translateY(-4px); box-shadow:var(--sombra-md); }
.print img{ width:100%; height:auto; }
.legenda{ margin-top:16px; font-size:12.6px; color:var(--tx-suave); }
.presencial{ margin-top:clamp(34px,4vw,52px); text-align:center; background:var(--linho); }
.presencial h3{ font-size:22px; text-wrap:balance; }
.presencial p{ margin-top:10px; font-size:15.6px; color:var(--tx-suave); max-width:56ch; margin-inline:auto; }
@media (max-width:900px){ .prints{ grid-template-columns:repeat(3,1fr); } }
@media (max-width:560px){ .prints{ grid-template-columns:repeat(2,1fr); gap:12px; } }
</style>
