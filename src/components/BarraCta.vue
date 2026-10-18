<script setup>
import { ref, onMounted, onUnmounted } from 'vue';
import { nav, LINKS } from '../content.js';

/* A barra não existe no topo. Ela nasce depois da primeira rolagem,
   colada embaixo, e acompanha a página até o fim. */
const visivel = ref(false);

const aoRolar = () => {
  const gatilho = Math.max(320, window.innerHeight * 0.65);
  const mostrar = window.scrollY > gatilho;
  if (mostrar === visivel.value) return;
  visivel.value = mostrar;
  document.body.classList.toggle('tem-barra', mostrar);
};

onMounted(() => {
  window.addEventListener('scroll', aoRolar, { passive: true });
  aoRolar();
});
onUnmounted(() => {
  window.removeEventListener('scroll', aoRolar);
  document.body.classList.remove('tem-barra');
});
</script>

<template>
  <div class="barra" :class="{ 'barra--on': visivel }" :aria-hidden="!visivel">
    <div class="wrap barra__in">
      <div class="barra__marca">
        <span class="barra__glifo" aria-hidden="true"></span>
        <span>
          <strong>{{ nav.marca }}</strong>
          <em>{{ nav.assinatura }}</em>
        </span>
      </div>
      <a
        class="btn barra__cta"
        :href="LINKS.checkout"
        target="_blank"
        rel="noopener"
        :tabindex="visivel ? 0 : -1"
      >
        {{ nav.cta }}<span class="seta" aria-hidden="true">→</span>
      </a>
    </div>
  </div>
</template>

<style scoped>
.barra{
  position:fixed; left:0; right:0; bottom:0; z-index:50;
  background:rgba(255,255,255,.9);
  backdrop-filter:blur(14px) saturate(1.15);
  border-top:1px solid var(--linha-ouro);
  box-shadow:0 -6px 26px rgba(94,74,42,.09);
  transform:translateY(110%);
  opacity:0;
  visibility:hidden;
  transition:transform .42s var(--ease), opacity .32s var(--ease), visibility .42s;
  padding-bottom:env(safe-area-inset-bottom);
}
.barra--on{ transform:none; opacity:1; visibility:visible; }
.barra__in{ display:flex; align-items:center; justify-content:space-between; gap:16px; padding-block:13px; }
.barra__marca{ display:flex; align-items:center; gap:11px; color:var(--tx-forte); line-height:1.15; }
.barra__marca strong{ display:block; font-family:'Fraunces',serif; font-size:16px; font-weight:600; letter-spacing:-.01em; }
.barra__marca em{ display:block; font-style:normal; font-size:11.5px; color:var(--tx-suave); letter-spacing:.04em; }
.barra__glifo{
  width:28px; height:28px; border-radius:50%; flex:none;
  background:radial-gradient(circle at 34% 30%, #FBF0DA, var(--ambar) 72%);
  box-shadow:0 0 0 1px var(--linha-ouro), 0 0 16px rgba(222,190,133,.55);
}
.barra__cta{ padding:12px 24px; font-size:14.5px; box-shadow:0 4px 14px rgba(169,134,63,.22); }
@media (max-width:560px){
  .barra__marca em{ display:none; }
  .barra__marca strong{ font-size:14.5px; }
  .barra__cta{ padding:11px 18px; font-size:13.5px; }
}
</style>
