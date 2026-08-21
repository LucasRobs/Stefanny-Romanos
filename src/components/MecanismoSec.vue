<script setup>
import { mecanismo } from '../content.js';
</script>

<template>
  <section class="sec sec--noite mec">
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
  background:radial-gradient(90% 60% at 50% 0%, rgba(217,164,65,.13), transparent 60%);
}
.mec__in{ display:flex; flex-direction:column; align-items:center; text-align:center; }
.vers{ margin:0 0 clamp(36px,4.4vw,56px); position:relative; padding-top:26px; }
.vers__aspas{
  position:absolute; top:-14px; left:50%; transform:translateX(-50%);
  font-family:'Fraunces',serif; font-size:76px; line-height:1; color:rgba(240,197,114,.32);
}
.vers blockquote{
  margin:0; font-family:'Fraunces',serif; font-style:italic;
  font-size:clamp(19px,2.4vw,26px); line-height:1.4; color:#F4E9DD; text-wrap:balance;
}
.vers figcaption{
  margin-top:16px; font-size:12px; letter-spacing:.18em; text-transform:uppercase; color:var(--ambar-claro);
}
.mec__h{ max-width:20ch; text-wrap:balance; }
.mec__texto{ margin-top:26px; display:flex; flex-direction:column; gap:16px; max-width:58ch; }
.mec__texto p{ font-size:16.5px; line-height:1.72; color:var(--tx-claro-2); }
.mec__texto p:last-child{ color:#F0DEC2; font-weight:500; }
.troca{ list-style:none; margin:clamp(36px,4.4vw,52px) 0 0; padding:0; display:grid; gap:12px; width:100%; }
.troca li{
  display:grid; grid-template-columns:1fr auto 1fr; align-items:center; gap:16px;
  padding:16px 22px; border-radius:var(--r-md);
  border:1px solid var(--linha-dark); background:rgba(255,255,255,.035);
  transition:border-color .35s var(--ease), background .35s var(--ease);
}
.troca li:hover{ border-color:rgba(240,197,114,.32); background:rgba(240,197,114,.06); }
.troca__de{ text-align:right; font-size:15px; color:var(--tx-claro-2); opacity:.72; text-decoration:line-through; text-decoration-color:rgba(201,138,126,.6); }
.troca__seta{ color:var(--ambar); font-size:15px; }
.troca__para{ text-align:left; font-size:15.4px; color:#F7EFE2; font-weight:500; }
@media (max-width:640px){
  .troca li{ grid-template-columns:1fr; gap:6px; text-align:center; }
  .troca__de, .troca__para{ text-align:center; }
  .troca__seta{ transform:rotate(90deg); }
}
</style>
