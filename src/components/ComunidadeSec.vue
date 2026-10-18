<script setup>
import { comunidade } from '../content.js';
</script>

<template>
  <section class="sec sec--creme com" id="comunidade">
    <div class="com__aura" aria-hidden="true"></div>
    <div class="wrap com__in">
      <span class="olho rev">{{ comunidade.olho }}</span>

      <p class="com__frase rev">
        <span class="com__l1">{{ comunidade.frase1 }}</span>
        <span class="com__l2">{{ comunidade.frase2 }}</span>
      </p>

      <div class="com__corpo">
        <div class="com__texto rev">
          <h2 class="com__nome">{{ comunidade.nome }}</h2>
          <p class="lead">{{ comunidade.texto }}</p>
          <p class="com__nota">{{ comunidade.nota }}</p>
        </div>

        <ul class="com__lista">
          <li
            v-for="(b, i) in comunidade.bullets"
            :key="b.t"
            class="com__item rev"
            :style="{ transitionDelay: i * 80 + 'ms' }"
          >
            <span class="com__marca" aria-hidden="true"></span>
            <h3>{{ b.t }}</h3>
            <p>{{ b.d }}</p>
          </li>
        </ul>
      </div>
    </div>
  </section>
</template>

<style scoped>
.com{ overflow:hidden; isolation:isolate; }
.com__aura{
  position:absolute; inset:0; z-index:-1;
  background:radial-gradient(72% 62% at 50% 12%, rgba(222,190,133,.26), transparent 66%);
}
.com__in{ display:flex; flex-direction:column; align-items:center; }
.com__frase{
  margin:18px 0 0; text-align:center; font-family:'Fraunces',serif;
  display:flex; flex-direction:column; gap:6px; text-wrap:balance;
}
.com__l1{ font-size:clamp(28px,4.4vw,50px); line-height:1.12; color:var(--tx-forte); }
.com__l2{
  font-size:clamp(28px,4.4vw,50px); line-height:1.12; font-style:italic;
  background:linear-gradient(120deg,var(--ambar-med),var(--ambar-esc));
  -webkit-background-clip:text; background-clip:text; color:transparent;
}
.com__corpo{
  margin-top:clamp(40px,5vw,64px); width:100%;
  display:grid; grid-template-columns:1fr 1.05fr; gap:clamp(30px,4.6vw,64px); align-items:start;
}
.com__texto{ display:flex; flex-direction:column; gap:16px; }
.com__nome{
  font-family:'Fraunces',serif; font-size:clamp(24px,2.8vw,32px); line-height:1.2;
  color:var(--tx-forte); text-wrap:balance;
}
.com__nota{ font-size:13.4px; color:var(--tx-suave); }
.com__lista{ list-style:none; margin:0; padding:0; display:flex; flex-direction:column; gap:14px; }
.com__item{
  padding:clamp(20px,2.3vw,26px);
  border:1px solid var(--linha-ouro); border-radius:var(--r-lg);
  background:rgba(255,255,255,.72);
  box-shadow:var(--sombra-sm);
}
.com__marca{
  display:block; width:28px; height:28px; border-radius:9px; margin-bottom:12px;
  background:linear-gradient(140deg,var(--ambar),var(--ambar-med));
  box-shadow:0 4px 12px rgba(169,134,63,.22);
  position:relative;
}
.com__marca::after{
  content:''; position:absolute; inset:8px; border-radius:3px; background:rgba(255,255,255,.85);
}
.com__item h3{ font-size:19px; color:var(--tx-forte); }
.com__item p{ margin-top:7px; font-size:15.3px; line-height:1.62; color:var(--tx-suave); }
@media (max-width:900px){
  .com__corpo{ grid-template-columns:1fr; }
}
</style>
