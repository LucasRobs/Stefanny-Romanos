<script setup>
import { bonus } from '../content.js';
import Botao from './Botao.vue';
</script>

<template>
  <section class="sec sec--nevoa">
    <div class="larga bonus">
      <figure class="bonus__foto">
        <img src="/img/vandira.webp" :alt="bonus.fotoAlt" width="400" height="600" loading="lazy" decoding="async" />
      </figure>
      <div class="bonus__texto">
        <h2 class="h2">{{ bonus.titulo }}</h2>
        <p class="bonus__p">{{ bonus.texto }}</p>
        <p class="bonus__obj">{{ bonus.objecao }}</p>
        <ol class="aulas">
          <li v-for="(a, i) in bonus.aulas" :key="a">
            <span class="aulas__n">Aula {{ i + 1 }}</span>
            <span>{{ a }}</span>
          </li>
        </ol>
        <p v-if="bonus.valor" class="bonus__valor">Vendidas separadamente por <s>{{ bonus.valor }}</s>. Aqui vêm junto, sem pagar nada a mais.</p>
        <p class="nota bonus__nota">{{ bonus.nota }}</p>
        <Botao :texto="bonus.cta" posicao="bonus" />
      </div>
    </div>
  </section>
</template>

<style scoped>
.bonus{ display:grid; gap:28px; }
.bonus__foto{ max-width:200px; }
.bonus__foto img{ width:100%; aspect-ratio:4/5; object-fit:cover; object-position:50% 20%; border-radius:var(--r); }
.bonus__p{ margin-top:20px; }
.bonus__obj{ margin-top:14px; font-weight:700; color:var(--tinta); }
.aulas{ margin-top:24px; border-top:1px solid var(--linha); }
.aulas li{
  display:grid; grid-template-columns:62px 1fr; gap:10px; align-items:baseline;
  padding-block:13px; border-bottom:1px solid var(--linha);
  font-family:var(--serif); font-size:20px; line-height:1.3; color:var(--tinta);
}
.aulas__n{ font-family:var(--sans); font-size:14px; font-weight:700; color:var(--petroleo); }
.bonus__valor{ margin-top:18px; }
.bonus__nota{ margin-top:14px; }
@media (min-width:860px){
  .bonus{ grid-template-columns:320px minmax(0, 1fr); gap:72px; align-items:start; }
  .bonus__foto{ max-width:none; position:sticky; top:32px; }
  .bonus__foto img{ aspect-ratio:2/3; }
  .bonus__texto{ max-width:var(--col); }
}
</style>
