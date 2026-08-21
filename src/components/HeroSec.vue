<script setup>
import { hero, LINKS } from '../content.js';
</script>

<template>
  <section class="hero">
    <div class="hero__ceu" aria-hidden="true"></div>
    <div class="hero__brilho" aria-hidden="true"></div>
    <div class="wrap hero__in">
      <p class="hero__apoio rev">{{ hero.apoio }}</p>
      <h1 class="hero__h rev" v-html="hero.headline"></h1>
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
    <div class="hero__fim" aria-hidden="true"></div>
  </section>
</template>

<style scoped>
.hero{
  position:relative; overflow:hidden; isolation:isolate;
  background:var(--noite); color:var(--tx-claro-2);
  padding-top:clamp(112px,15vw,168px);
  padding-bottom:clamp(72px,9vw,116px);
  text-align:center;
}
.hero__ceu{
  position:absolute; inset:0; z-index:-2;
  background:
    radial-gradient(120% 78% at 50% 4%, #3A2748 0%, #241733 42%, var(--noite) 78%),
    linear-gradient(180deg,#1D1428,var(--noite));
}
.hero__brilho{
  position:absolute; left:50%; top:-16%; width:min(880px,120vw); aspect-ratio:1; z-index:-1;
  transform:translateX(-50%);
  background:radial-gradient(circle, rgba(217,164,65,.20) 0%, rgba(217,164,65,.07) 34%, transparent 62%);
  animation:respira 9s ease-in-out infinite alternate;
}
@keyframes respira{ from{ opacity:.72; transform:translateX(-50%) scale(1); } to{ opacity:1; transform:translateX(-50%) scale(1.06); } }
.hero__in{ position:relative; display:flex; flex-direction:column; align-items:center; }
.hero__apoio{
  font-size:12.5px; font-weight:600; letter-spacing:.18em; text-transform:uppercase;
  color:var(--ambar-claro); margin-bottom:22px;
  padding:7px 16px; border:1px solid rgba(240,197,114,.28); border-radius:var(--r-pill);
  background:rgba(240,197,114,.06);
}
.hero__h{
  font-size:clamp(31px,5.6vw,60px); color:#FFF8EE; max-width:19ch; line-height:1.1;
  text-wrap:balance;
}
.hero__destaque{
  margin-top:20px; max-width:20ch;
  font-family:'Fraunces',serif; font-size:clamp(20px,2.9vw,30px); line-height:1.22;
  color:transparent; background:linear-gradient(100deg,var(--ambar-claro),#F6DFAE 45%,var(--ambar));
  -webkit-background-clip:text; background-clip:text;
  text-wrap:balance;
}
.hero__sub{
  margin-top:26px; max-width:60ch; font-size:clamp(15.5px,1.5vw,17.5px);
  line-height:1.7; color:var(--tx-claro-2);
}
.hero__acao{ margin-top:38px; display:flex; flex-direction:column; align-items:center; gap:14px; }
.hero__nota{ font-size:13px; color:var(--tx-claro-2); opacity:.8; letter-spacing:.01em; }
.hero__selos{
  list-style:none; margin:44px 0 0; padding:0;
  display:flex; flex-wrap:wrap; justify-content:center; gap:10px 12px;
}
.hero__selos li{
  font-size:12.8px; letter-spacing:.02em; color:#E5D6EA;
  padding:9px 16px; border-radius:var(--r-pill);
  border:1px solid rgba(255,255,255,.14); background:rgba(255,255,255,.05);
  transition:border-color .3s var(--ease), background .3s var(--ease);
}
.hero__selos li:hover{ border-color:rgba(240,197,114,.4); background:rgba(240,197,114,.09); }
.hero__fim{
  position:absolute; left:0; right:0; bottom:0; height:120px;
  background:linear-gradient(180deg,transparent,rgba(251,247,243,.06));
  pointer-events:none;
}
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
</style>
