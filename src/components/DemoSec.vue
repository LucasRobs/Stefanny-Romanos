<script setup>
import { demo } from '../content.js';
import Botao from './Botao.vue';
/* print do Meet só entra na página quando tiver arquivo */
const meet = demo.meet.filter(f => f.src);
</script>

<template>
  <section class="sec sec--nevoa">
    <div class="col cab">
      <h2 class="h2">{{ demo.titulo }}</h2>
      <p>{{ demo.texto }}</p>
    </div>

    <div class="larga">
      <ul class="telas">
        <li v-for="t in demo.telas" :key="t.src" class="tela">
          <figure>
            <div class="tela__moldura">
              <img :src="t.src" :alt="t.alt" width="400" height="600" loading="lazy" decoding="async" />
            </div>
            <figcaption>{{ t.legenda }}</figcaption>
          </figure>
        </li>
      </ul>

      <div v-if="meet.length" class="meet">
        <ul class="meet__grade">
          <li v-for="f in meet" :key="f.src">
            <img :src="f.src" :alt="f.alt" loading="lazy" decoding="async" />
          </li>
        </ul>
        <p class="nota">{{ demo.meetLegenda }}</p>
      </div>
    </div>

    <div class="col">
      <Botao :texto="demo.cta" posicao="demonstracao" />
    </div>
  </section>
</template>

<style scoped>
.telas{
  display:grid; grid-template-columns:1fr 1fr; gap:16px;
  max-width:640px; margin-inline:auto;
}
.tela__moldura{
  border-radius:22px; padding:6px;
  background:var(--tinta);
  box-shadow:0 24px 44px -26px rgba(21,32,43,.55);
}
.tela__moldura img{ width:100%; border-radius:16px; background:var(--papel); }
.tela figcaption{ margin-top:12px; font-size:14.5px; line-height:1.4; color:var(--texto); }
@media (min-width:700px){
  .telas{ gap:40px; }
  .tela__moldura{ border-radius:30px; padding:9px; }
  .tela__moldura img{ border-radius:22px; }
  .tela figcaption{ font-size:15.5px; }
}
.meet{ margin-top:clamp(36px, 5vw, 56px); }
.meet__grade{ display:grid; grid-template-columns:1fr; gap:14px; }
.meet__grade img{ width:100%; aspect-ratio:16/10; object-fit:cover; border-radius:var(--r); border:1px solid var(--linha); }
.meet .nota{ margin-top:12px; }
@media (min-width:700px){ .meet__grade{ grid-template-columns:1fr 1fr; } }
</style>
