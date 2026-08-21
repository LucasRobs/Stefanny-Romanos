<script setup>
import { bonusLivro } from '../content.js';
</script>

<template>
  <section class="sec sec--noite liv">
    <div class="liv__aura" aria-hidden="true"></div>
    <div class="wrap liv__in">
      <div class="liv__texto rev">
        <span class="olho">{{ bonusLivro.olho }}</span>
        <h2 class="t-sec">{{ bonusLivro.titulo }}</h2>
        <p class="lead">{{ bonusLivro.texto }}</p>

        <div class="liv__ficha">
          <h3>{{ bonusLivro.nome }}</h3>
          <span class="liv__sub">{{ bonusLivro.subnome }}</span>
          <p class="liv__desc">{{ bonusLivro.descricao }}</p>
          <ul>
            <li v-for="(b, i) in bonusLivro.bullets" :key="i">{{ b }}</li>
          </ul>
        </div>

        <p class="liv__nota">{{ bonusLivro.nota }}</p>
      </div>

      <figure class="liv__img rev">
        <img src="/img/livro-vandira.webp" alt="Livro Maturidade e Propósito em Cristo" loading="lazy" width="400" height="600" />
      </figure>
    </div>
  </section>
</template>

<style scoped>
.liv{ overflow:hidden; isolation:isolate; }
.liv__aura{
  position:absolute; inset:0; z-index:-1;
  background:radial-gradient(70% 70% at 82% 40%, rgba(217,164,65,.16), transparent 62%);
}
.liv__in{ display:grid; grid-template-columns:1.05fr .95fr; gap:clamp(32px,5vw,72px); align-items:center; }
.liv__texto{ display:flex; flex-direction:column; gap:16px; }
.liv__texto .t-sec{ max-width:17ch; text-wrap:balance; }
.liv__ficha{
  margin-top:10px; padding:clamp(20px,2.4vw,28px);
  border:1px solid var(--linha-dark); border-radius:var(--r-lg);
  background:rgba(255,255,255,.04);
}
.liv__ficha h3{ font-size:21px; }
.liv__sub{ display:block; margin-top:4px; font-size:12px; letter-spacing:.14em; text-transform:uppercase; color:var(--ambar-claro); }
.liv__desc{ margin-top:14px; font-size:15.6px; line-height:1.65; color:var(--tx-claro-2); }
.liv__ficha ul{ list-style:none; margin:16px 0 0; padding:0; display:flex; flex-direction:column; gap:10px; }
.liv__ficha li{
  position:relative; padding-left:22px; font-size:15px; line-height:1.55; color:#E7DCEA;
}
.liv__ficha li::before{
  content:''; position:absolute; left:0; top:9px; width:8px; height:8px; border-radius:50%;
  background:linear-gradient(140deg,var(--ambar-claro),var(--ambar-esc));
}
.liv__nota{ font-size:13.4px; color:var(--tx-claro-2); opacity:.78; }
.liv__img{ margin:0; max-width:390px; justify-self:center; width:100%; }
.liv__img img{
  width:100%; border-radius:var(--r-xl);
  box-shadow:0 30px 70px rgba(0,0,0,.45);
  transition:transform .8s var(--ease);
}
.liv__img:hover img{ transform:translateY(-6px); }
@media (max-width:900px){
  .liv__in{ grid-template-columns:1fr; }
  .liv__texto .t-sec{ max-width:100%; }
  .liv__img{ order:-1; margin-inline:auto; }
}
</style>
