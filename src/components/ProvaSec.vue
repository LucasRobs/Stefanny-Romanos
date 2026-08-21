<script setup>
import { prova } from '../content.js';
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

      <ul class="relatos">
        <li v-for="(d, i) in prova.depoimentos" :key="i" class="card relato rev" :style="{ transitionDelay: (i % 2) * 90 + 'ms' }">
          <span class="relato__aspas" aria-hidden="true">&ldquo;</span>
          <p class="relato__texto">{{ d.texto }}</p>
          <p class="relato__autor">{{ d.autora }}<span>{{ d.papel }}</span></p>
        </li>
      </ul>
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

.relatos{
  list-style:none; margin:clamp(30px,3.6vw,44px) 0 0; padding:0;
  display:grid; gap:var(--gap); grid-template-columns:repeat(2,1fr);
}
.relato{ position:relative; padding-top:38px; }
.relato__aspas{
  position:absolute; top:6px; left:clamp(22px,2.6vw,32px);
  font-family:'Fraunces',serif; font-size:56px; line-height:1; color:rgba(217,164,65,.34);
}
.relato__texto{ font-size:16px; line-height:1.68; color:var(--tx-corpo); }
.relato__autor{
  margin-top:16px; padding-top:14px; border-top:1px solid var(--linha);
  font-family:'Fraunces',serif; font-size:16px; color:var(--tx-forte);
  display:flex; align-items:baseline; gap:10px; flex-wrap:wrap;
}
.relato__autor span{
  font-family:'Inter',sans-serif; font-size:11.5px; letter-spacing:.12em; text-transform:uppercase;
  color:var(--ambar-esc);
}
.legenda{ margin-top:18px; font-size:12.6px; color:var(--tx-suave); }
.presencial{ margin-top:clamp(34px,4vw,52px); text-align:center; background:var(--linho); }
.presencial h3{ font-size:22px; text-wrap:balance; }
.presencial p{ margin-top:10px; font-size:15.6px; color:var(--tx-suave); max-width:56ch; margin-inline:auto; }
@media (max-width:760px){ .relatos{ grid-template-columns:1fr; } }
</style>
