<script setup>
import { ref, onMounted, onUnmounted } from 'vue';
import { nav, LINKS } from '../content.js';
const preso = ref(false);
const aoRolar = () => { preso.value = window.scrollY > 24; };
onMounted(() => window.addEventListener('scroll', aoRolar, { passive: true }));
onUnmounted(() => window.removeEventListener('scroll', aoRolar));
</script>

<template>
  <header class="nav" :class="{ 'nav--preso': preso }">
    <div class="wrap nav__in">
      <div class="nav__marca">
        <span class="nav__glifo" aria-hidden="true"></span>
        <span>
          <strong>{{ nav.marca }}</strong>
          <em>{{ nav.assinatura }}</em>
        </span>
      </div>
      <a class="btn nav__cta" :href="LINKS.checkout" target="_blank" rel="noopener">
        {{ nav.cta }}<span class="seta" aria-hidden="true">→</span>
      </a>
    </div>
  </header>
</template>

<style scoped>
.nav{
  position:fixed; top:0; left:0; right:0; z-index:50;
  transition:background .4s var(--ease), box-shadow .4s var(--ease), backdrop-filter .4s var(--ease);
}
.nav--preso{
  background:rgba(23,17,31,.82);
  backdrop-filter:blur(14px) saturate(1.2);
  box-shadow:0 1px 0 rgba(255,255,255,.08);
}
.nav__in{ display:flex; align-items:center; justify-content:space-between; gap:16px; padding-block:14px; }
.nav__marca{ display:flex; align-items:center; gap:11px; color:var(--tx-claro); line-height:1.15; }
.nav__marca strong{ display:block; font-family:'Fraunces',serif; font-size:16px; font-weight:600; letter-spacing:-.01em; }
.nav__marca em{ display:block; font-style:normal; font-size:11.5px; color:var(--tx-claro-2); letter-spacing:.04em; }
.nav__glifo{
  width:28px; height:28px; border-radius:50%; flex:none;
  background:radial-gradient(circle at 34% 30%, var(--ambar-claro), var(--ambar-esc) 72%);
  box-shadow:0 0 0 1px rgba(240,197,114,.35), 0 0 18px rgba(217,164,65,.35);
}
.nav__cta{ padding:11px 22px; font-size:14.5px; box-shadow:0 4px 14px rgba(184,134,43,.28); }
@media (max-width:560px){
  .nav__marca em{ display:none; }
  .nav__cta{ padding:10px 18px; font-size:13.5px; }
}
</style>
