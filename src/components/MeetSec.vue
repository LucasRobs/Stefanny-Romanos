<script setup>
import { meet } from '../content.js';
</script>

<template>
  <section class="sec meet" id="aovivo">
    <div class="wrap">
      <header class="cab centro rev">
        <span class="olho">{{ meet.olho }}</span>
        <h2 class="t-sec">{{ meet.titulo }}</h2>
        <p class="lead">{{ meet.texto }}</p>
      </header>

      <div class="meet__telas">
        <figure
          v-for="(f, i) in meet.fotos"
          :key="i"
          class="tela rev"
          :class="{ 'tela--vazia': !f.src }"
          :style="{ transitionDelay: (i % 2) * 90 + 'ms' }"
        >
          <div class="tela__barra" aria-hidden="true">
            <span></span><span></span><span></span>
          </div>
          <img v-if="f.src" :src="f.src" :alt="f.alt" loading="lazy" />
          <div v-else class="tela__ph" aria-hidden="true">
            <span class="tela__cam"></span>
            <span>Print da reunião no Meet</span>
          </div>
        </figure>
      </div>
      <p class="meet__leg centro rev">{{ meet.legenda }}</p>

      <ul class="meet__bullets">
        <li
          v-for="(b, i) in meet.bullets"
          :key="b.t"
          class="card bl rev"
          :style="{ transitionDelay: i * 80 + 'ms' }"
        >
          <span class="bl__marca" aria-hidden="true"></span>
          <h3>{{ b.t }}</h3>
          <p>{{ b.d }}</p>
        </li>
      </ul>

      <p class="meet__nota centro rev">{{ meet.nota }}</p>
    </div>
  </section>
</template>

<style scoped>
.meet{ background:linear-gradient(180deg,var(--linho),var(--papel) 62%); }
.cab{ display:flex; flex-direction:column; align-items:center; gap:15px; }
.cab .t-sec{ max-width:24ch; text-wrap:balance; }
.cab .lead{ max-width:62ch; text-wrap:pretty; }

.meet__telas{
  margin-top:clamp(38px,4.6vw,60px);
  display:grid; gap:var(--gap); grid-template-columns:repeat(2,1fr);
}
.tela{
  margin:0; border-radius:var(--r-lg); overflow:hidden;
  background:var(--papel); border:1px solid var(--linha);
  box-shadow:var(--sombra-md);
  transition:transform .38s var(--ease), box-shadow .38s var(--ease),
             opacity .7s var(--ease), border-color .38s var(--ease);
}
.tela:hover{ transform:translateY(-3px); box-shadow:var(--sombra-lg); border-color:var(--ambar); }
.tela__barra{
  display:flex; align-items:center; gap:6px;
  padding:10px 14px; background:var(--linho); border-bottom:1px solid var(--linha);
}
.tela__barra span{ width:9px; height:9px; border-radius:50%; background:var(--linho-esc); }
.tela__barra span:first-child{ background:var(--ambar); }
.tela img{ width:100%; aspect-ratio:16/10; object-fit:cover; }
.tela--vazia{ box-shadow:none; border-style:dashed; border-color:var(--ambar); background:rgba(255,255,255,.6); }
.tela--vazia:hover{ transform:none; box-shadow:none; }
.tela__ph{
  aspect-ratio:16/10; display:flex; flex-direction:column; align-items:center; justify-content:center; gap:12px;
  font-size:11.5px; letter-spacing:.14em; text-transform:uppercase; color:var(--ambar-esc);
  text-align:center; padding:0 16px;
}
.tela__cam{
  width:46px; height:30px; border-radius:8px; position:relative;
  border:2px solid var(--ambar); opacity:.7;
}
.tela__cam::after{
  content:''; position:absolute; left:100%; top:50%; transform:translateY(-50%);
  border-top:9px solid transparent; border-bottom:9px solid transparent;
  border-left:13px solid var(--ambar); opacity:.7; margin-left:3px;
}
.meet__leg{ margin-top:16px; font-size:12.6px; color:var(--tx-suave); }

.meet__bullets{
  list-style:none; margin:clamp(34px,4.2vw,54px) 0 0; padding:0;
  display:grid; gap:var(--gap); grid-template-columns:repeat(3,1fr);
}
.bl{ display:flex; flex-direction:column; gap:9px; }
.bl__marca{
  width:30px; height:30px; border-radius:9px; margin-bottom:4px; position:relative;
  background:linear-gradient(140deg,var(--ambar),var(--ambar-med));
  box-shadow:0 4px 12px rgba(169,134,63,.2);
}
.bl__marca::after{ content:''; position:absolute; inset:9px; border-radius:3px; background:rgba(255,255,255,.9); }
.bl h3{ font-size:18.5px; text-wrap:balance; }
.bl p{ font-size:15.3px; color:var(--tx-suave); line-height:1.62; }

.meet__nota{
  margin-top:clamp(28px,3.4vw,42px);
  font-family:'Fraunces',serif; font-size:clamp(16px,1.9vw,20px); color:var(--tx-forte);
}
@media (max-width:900px){ .meet__bullets{ grid-template-columns:1fr; } }
@media (max-width:680px){ .meet__telas{ grid-template-columns:1fr; } }
</style>
