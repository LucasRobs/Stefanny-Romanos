<script setup>
import { ref, onMounted, onUnmounted } from 'vue';
import { hero, LINKS } from '../content.js';

/* A segunda linha do título é escrita letra por letra e só depois
   recebe o risco dourado embaixo. Quem pediu menos movimento
   (prefers-reduced-motion) recebe a frase inteira, sem animação. */
const digitado = ref('');
const escrevendo = ref(false);
const riscado = ref(false);
let timer = null;

const completa = () => {
  digitado.value = hero.headlineEscrita;
  escrevendo.value = false;
  riscado.value = true;
};

onMounted(() => {
  const semMovimento = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (semMovimento) { completa(); return; }

  const texto = hero.headlineEscrita;
  let i = 0;
  const inicio = setTimeout(() => {
    escrevendo.value = true;
    timer = setInterval(() => {
      i += 1;
      digitado.value = texto.slice(0, i);
      if (i >= texto.length) {
        clearInterval(timer);
        timer = null;
        escrevendo.value = false;
        setTimeout(() => { riscado.value = true; }, 180);
      }
    }, 52);
  }, 760);
  timer = inicio;
});

onUnmounted(() => { clearInterval(timer); clearTimeout(timer); });
</script>

<template>
  <section class="hero">
    <div class="hero__ceu" aria-hidden="true"></div>
    <div class="hero__brilho" aria-hidden="true"></div>
    <div class="wrap hero__in">
      <p class="hero__apoio rev">{{ hero.apoio }}</p>

      <h1 class="hero__h rev">
        <span class="hero__l1">{{ hero.headline }}</span>
        <span class="hero__l2">
          <!-- leitores de tela recebem a frase inteira de uma vez -->
          <span class="hero__sr">{{ hero.headlineEscrita }}</span>
          <span class="hero__escrita" aria-hidden="true">
            <span class="hero__fantasma">{{ hero.headlineEscrita }}</span>
            <span class="hero__tipo" :class="{ 'hero__tipo--on': escrevendo }">{{ digitado }}</span>
            <svg class="hero__risco" :class="{ 'hero__risco--on': riscado }" viewBox="0 0 320 12" preserveAspectRatio="none" aria-hidden="true">
              <path d="M3 8.2C58 3.4 118 2.2 176 3.6c44 1.1 90 3.4 141 5.6" />
            </svg>
          </span>
        </span>
      </h1>

      <p class="hero__destaque rev">{{ hero.destaque }}</p>
      <p class="hero__sub rev">{{ hero.sub }}</p>

      <div class="hero__acao rev">
        <a class="btn" :href="LINKS.checkout" target="_blank" rel="noopener">
          {{ hero.cta }}<span class="seta" aria-hidden="true">→</span>
        </a>
        <span class="hero__nota">{{ hero.ctaApoio }}</span>
      </div>

      <ul class="hero__selos rev">
        <li v-for="s in hero.selos" :key="s">{{ s }}</li>
      </ul>
    </div>
  </section>
</template>

<style scoped>
.hero{
  position:relative; overflow:hidden; isolation:isolate;
  background:var(--papel); color:var(--tx-corpo);
  padding-top:clamp(72px,10vw,120px);
  padding-bottom:clamp(72px,9vw,116px);
  text-align:center;
}
.hero__ceu{
  position:absolute; inset:0; z-index:-2;
  background:
    radial-gradient(120% 76% at 50% 0%, #FDF6EA 0%, #FFFDFA 46%, var(--papel) 78%),
    linear-gradient(180deg,var(--ambar-pale),var(--papel) 62%);
}
.hero__brilho{
  position:absolute; left:50%; top:-22%; width:min(900px,124vw); aspect-ratio:1; z-index:-1;
  transform:translateX(-50%);
  background:radial-gradient(circle, rgba(222,190,133,.34) 0%, rgba(222,190,133,.12) 36%, transparent 64%);
  animation:respira 9s ease-in-out infinite alternate;
}
@keyframes respira{ from{ opacity:.7; transform:translateX(-50%) scale(1); } to{ opacity:1; transform:translateX(-50%) scale(1.06); } }

.hero__in{ position:relative; display:flex; flex-direction:column; align-items:center; }
.hero__apoio{
  font-size:12.5px; font-weight:600; letter-spacing:.18em; text-transform:uppercase;
  color:var(--ambar-esc); margin-bottom:22px;
  padding:7px 16px; border:1px solid var(--linha-ouro); border-radius:var(--r-pill);
  background:rgba(222,190,133,.14);
}
.hero__h{
  font-size:clamp(31px,5.6vw,60px); color:var(--tx-forte); max-width:19ch; line-height:1.1;
  text-wrap:balance; display:flex; flex-direction:column; align-items:center; gap:10px;
}

/* ---------- a frase escrita ---------- */
.hero__l2{ display:block; }
.hero__sr{
  position:absolute; width:1px; height:1px; overflow:hidden;
  clip:rect(0 0 0 0); clip-path:inset(50%); white-space:nowrap;
}
/* o fantasma reserva a altura final da frase, então nada pula de lugar enquanto ela é escrita */
.hero__escrita{ position:relative; display:inline-block; }
.hero__fantasma{ visibility:hidden; }
.hero__tipo{
  position:absolute; inset:0;
  color:var(--tx-forte);
}
.hero__tipo--on::after{
  content:''; display:inline-block; width:2px; height:.86em; margin-left:3px;
  vertical-align:-.08em; background:var(--ambar-esc);
  animation:pisca .74s steps(1) infinite;
}
@keyframes pisca{ 0%,49%{ opacity:1; } 50%,100%{ opacity:0; } }

.hero__risco{
  position:absolute; left:2%; bottom:-.3em; width:96%; height:.36em;
  overflow:visible; pointer-events:none;
}
.hero__risco path{
  fill:none; stroke:var(--ambar); stroke-width:4; stroke-linecap:round;
  stroke-dasharray:340; stroke-dashoffset:340;
  transition:stroke-dashoffset .82s var(--ease);
  filter:drop-shadow(0 1px 0 rgba(222,190,133,.5));
}
.hero__risco--on path{ stroke-dashoffset:0; }

.hero__destaque{
  margin-top:38px; max-width:20ch;
  font-family:'Fraunces',serif; font-size:clamp(20px,2.9vw,30px); line-height:1.22;
  color:transparent; background:linear-gradient(100deg,var(--ambar-med),var(--ambar-esc) 55%,var(--ambar-med));
  -webkit-background-clip:text; background-clip:text;
  text-wrap:balance;
}
.hero__sub{
  margin-top:26px; max-width:60ch; font-size:clamp(15.5px,1.5vw,17.5px);
  line-height:1.7; color:var(--tx-suave);
}
.hero__acao{ margin-top:38px; display:flex; flex-direction:column; align-items:center; gap:14px; }
.hero__nota{ font-size:13px; color:var(--tx-suave); letter-spacing:.01em; }
.hero__selos{
  list-style:none; margin:44px 0 0; padding:0;
  display:flex; flex-wrap:wrap; justify-content:center; gap:10px 12px;
}
.hero__selos li{
  font-size:12.8px; letter-spacing:.02em; color:var(--tx-corpo);
  padding:9px 16px; border-radius:var(--r-pill);
  border:1px solid var(--linha); background:var(--papel);
  box-shadow:var(--sombra-sm);
  transition:border-color .3s var(--ease), background .3s var(--ease);
}
.hero__selos li:hover{ border-color:var(--ambar); background:var(--ambar-pale); }

.rev:nth-child(2){ transition-delay:.06s; }
.rev:nth-child(3){ transition-delay:.12s; }
.rev:nth-child(4){ transition-delay:.18s; }
.rev:nth-child(5){ transition-delay:.24s; }
.rev:nth-child(6){ transition-delay:.3s; }
@media (max-width:520px){
  .hero__h{ max-width:100%; }
  .hero__destaque{ max-width:100%; }
  .hero .btn{ width:100%; max-width:380px; }
}
@media (prefers-reduced-motion:reduce){
  .hero__risco path{ stroke-dashoffset:0; }
  .hero__brilho{ animation:none; }
}
</style>
