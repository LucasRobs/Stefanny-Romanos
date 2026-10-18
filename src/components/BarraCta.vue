<script setup>
import { ref, onMounted, onUnmounted } from 'vue';
import { barra } from '../content.js';

/* Aparece depois que a primeira tela sai de vista e some
   enquanto o bloco da oferta está na tela. Rola até a oferta. */
const visivel = ref(false);
let heroFora = false;
let ofertaNaTela = false;
let ioHero = null;
let ioOferta = null;

const atualiza = () => {
  const mostrar = heroFora && !ofertaNaTela;
  if (mostrar === visivel.value) return;
  visivel.value = mostrar;
  document.body.classList.toggle('tem-barra', mostrar);
};

onMounted(() => {
  if (!('IntersectionObserver' in window)) return;
  const hero = document.getElementById('topo');
  const oferta = document.getElementById('oferta');
  ioHero = new IntersectionObserver(([e]) => { heroFora = !e.isIntersecting; atualiza(); });
  ioOferta = new IntersectionObserver(([e]) => { ofertaNaTela = e.isIntersecting; atualiza(); }, { threshold: 0.05 });
  if (hero) ioHero.observe(hero);
  if (oferta) ioOferta.observe(oferta);
});
onUnmounted(() => {
  ioHero && ioHero.disconnect();
  ioOferta && ioOferta.disconnect();
  document.body.classList.remove('tem-barra');
});
</script>

<template>
  <div class="barra" :class="{ 'barra--on': visivel }" :aria-hidden="!visivel">
    <div class="larga barra__in">
      <p class="barra__txt">
        <span class="barra__marca">{{ barra.marca }}</span>
        <span class="barra__preco">{{ barra.preco }}</span>
      </p>
      <a class="barra__btn" href="#oferta" data-cta="barra" :tabindex="visivel ? 0 : -1">{{ barra.cta }}</a>
    </div>
  </div>
</template>

<style scoped>
.barra{
  position:fixed; left:0; right:0; bottom:0; z-index:40;
  background:var(--papel);
  border-top:1px solid var(--linha);
  box-shadow:0 -10px 30px -18px rgba(21,32,43,.35);
  padding-bottom:env(safe-area-inset-bottom);
  transform:translateY(105%);
  visibility:hidden;
  transition:transform .3s ease, visibility .3s;
}
.barra--on{ transform:none; visibility:visible; }
.barra__in{ display:flex; align-items:center; justify-content:space-between; gap:14px; padding-block:10px; }
.barra__txt{ display:flex; flex-direction:column; line-height:1.25; min-width:0; }
.barra__marca{ font-family:var(--serif); font-size:16.5px; color:var(--tinta); white-space:nowrap; overflow:hidden; text-overflow:ellipsis; }
.barra__preco{ font-size:14px; color:var(--suave); }
.barra__btn{
  flex:none; display:inline-flex; align-items:center; justify-content:center;
  min-height:50px; padding:10px 22px; border-radius:12px;
  background:var(--cta); color:#fff; font-weight:700; font-size:16px; text-decoration:none;
}
.barra__btn:hover{ background:var(--cta-escuro); }
.barra__btn:focus-visible{ outline:3px solid var(--tinta); outline-offset:3px; }
</style>
