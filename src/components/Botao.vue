<script setup>
import { LINKS } from '../content.js';

/* Modelo B do diretor: os botões do meio rolam até a oferta,
   só o da oferta e o do fechamento vão pro checkout.
   Todo botão leva data-cta com a posição, que vira o parâmetro
   "posicao" do evento ClickButton (script no index.html). */
defineProps({
  texto: { type: String, required: true },
  posicao: { type: String, required: true },
  checkout: { type: Boolean, default: false },
  micro: { type: String, default: '' }
});
</script>

<template>
  <div class="acao">
    <a
      class="btn"
      :href="checkout ? LINKS.checkout : '#oferta'"
      :data-cta="posicao"
      :data-checkout="checkout ? '' : null"
    >{{ texto }}</a>
    <p v-if="micro" class="acao__micro">{{ micro }}</p>
  </div>
</template>

<style scoped>
.acao{ margin-top:32px; }
.acao__micro{ margin-top:12px; font-size:14.5px; line-height:1.45; color:var(--suave); max-width:46ch; }
</style>
