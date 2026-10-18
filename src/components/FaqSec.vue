<script setup>
import { faq } from '../content.js';
</script>

<template>
  <section class="sec" id="duvidas">
    <div class="col">
      <h2 class="h2 cab">{{ faq.maseTitulo }}</h2>
      <ul class="mase">
        <li v-for="m in faq.mase" :key="m.q">
          <p class="mase__q">{{ m.q }}</p>
          <p class="mase__a">{{ m.a }}</p>
        </li>
      </ul>

      <h2 class="h2 cab faq__h">{{ faq.titulo }}</h2>
      <div class="faq">
        <details v-for="f in faq.itens" :key="f.q" class="faq__item">
          <summary>
            <span>{{ f.q }}</span>
            <span class="faq__mais" aria-hidden="true"></span>
          </summary>
          <p>{{ f.a }}</p>
        </details>
      </div>
    </div>
  </section>
</template>

<style scoped>
.mase{ display:flex; flex-direction:column; gap:22px; }
.mase__q{ font-family:var(--serif); font-style:italic; font-size:clamp(21px, 2.4vw, 24px); line-height:1.3; color:var(--tinta); }
.mase__a{ margin-top:6px; }

.faq__h{ margin-top:clamp(56px, 8vw, 88px); }
.faq{ border-top:1px solid var(--linha); }
.faq__item{ border-bottom:1px solid var(--linha); }
.faq__item summary{
  list-style:none; cursor:pointer;
  display:flex; align-items:center; justify-content:space-between; gap:16px;
  min-height:56px; padding:16px 2px;
  font-weight:700; color:var(--tinta); font-size:17px; line-height:1.4;
}
.faq__item summary::-webkit-details-marker{ display:none; }
.faq__item summary:focus-visible{ outline:3px solid var(--petroleo); outline-offset:2px; border-radius:4px; }
.faq__mais{ position:relative; flex:none; width:18px; height:18px; }
.faq__mais::before, .faq__mais::after{
  content:''; position:absolute; left:0; right:0; top:8px; height:2px; border-radius:1px; background:var(--petroleo);
  transition:transform .2s ease;
}
.faq__mais::after{ transform:rotate(90deg); }
.faq__item[open] .faq__mais::after{ transform:rotate(0deg); }
.faq__item p{ padding:0 2px 20px; color:var(--texto); }
</style>
