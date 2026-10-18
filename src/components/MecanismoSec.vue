<script setup>
import { mecanismo } from '../content.js';
</script>

<template>
  <section class="sec sec--creme mec">
    <div class="mec__aura" aria-hidden="true"></div>
    <div class="wrap-sm mec__in">
      <figure class="vers rev">
        <span class="vers__aspas" aria-hidden="true">&ldquo;</span>
        <blockquote>{{ mecanismo.versiculo }}</blockquote>
        <figcaption>{{ mecanismo.ref }}</figcaption>
      </figure>

      <h2 class="t-sec mec__h rev">{{ mecanismo.titulo }}</h2>
      <div class="mec__texto">
        <p v-for="(p, i) in mecanismo.paragrafos" :key="i" class="rev">{{ p }}</p>
      </div>

      <ul class="troca">
        <li v-for="(c, i) in mecanismo.contraste" :key="i" class="rev" :style="{ transitionDelay: i * 90 + 'ms' }">
          <span class="troca__de">{{ c.de }}</span>
          <span class="troca__seta" aria-hidden="true">→</span>
          <span class="troca__para">{{ c.para }}</span>
        </li>
      </ul>
    </div>
  </section>
</template>

<style scoped>
.mec{ overflow:hidden; isolation:isolate; }
.mec__aura{
  position:absolute; inset:0; z-index:-1;
  background:radial-gradient(90% 60% at 50% 0%, rgba(222,190,133,.22), transparent 62%);
}
.mec__in{ display:flex; flex-direction:column; align-items:center; text-align:center; }
.vers{ margin:0 0 clamp(36px,4.4vw,56px); position:relative; padding-top:26px; }
.vers__aspas{
  position:absolute; top:-14px; left:50%; transform:translateX(-50%);
  font-family:'Fraunces',serif; font-size:76px; line-height:1; color:rgba(222,190,133,.7);
}
.vers blockquote{
  margin:0; font-family:'Fraunces',serif; font-style:italic;
  font-size:clamp(19px,2.4vw,26px); line-height:1.4; color:var(--tx-forte); text-wrap:balance;
}
.vers figcaption{
  margin-top:16px; font-size:12px; letter-spacing:.18em; text-transform:uppercase; color:var(--ambar-esc);
}
.mec__h{ max-width:20ch; text-wrap:balance; }
.mec__texto{ margin-top:26px; display:flex; flex-direction:column; gap:16px; max-width:58ch; }
.mec__texto p{ font-size:16.5px; line-height:1.72; color:var(--tx-suave); }
.mec__texto p:last-child{ color:var(--tx-forte); font-weight:500; }
.troca{ list-style:none; margin:clamp(36px,4.4vw,52px) 0 0; padding:0; display:grid; gap:12px; width:100%; }
.troca li{
  display:grid; grid-template-columns:1fr auto 1fr; align-items:center; gap:16px;
  padding:16px 22px; border-radius:var(--r-md);
  border:1px solid var(--linha-ouro); background:rgba(255,255,255,.66);
  transition:border-color .35s var(--ease), background .35s var(--ease);
}
.troca li:hover{ border-color:var(--ambar); background:var(--papel); }
.troca__de{ text-align:right; font-size:15px; color:var(--tx-suave); opacity:.8; text-decoration:line-through; text-decoration-color:rgba(216,169,156,.85); }
.troca__seta{ color:var(--ambar-esc); font-size:15px; }
.troca__para{ text-align:left; font-size:15.4px; color:var(--tx-forte); font-weight:500; }
@media (max-width:640px){
  .troca li{ grid-template-columns:1fr; gap:6px; text-align:center; }
  .troca__de, .troca__para{ text-align:center; }
  .troca__seta{ transform:rotate(90deg); }
}
</style>
