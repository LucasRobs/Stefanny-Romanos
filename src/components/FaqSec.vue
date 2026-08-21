<script setup>
import { ref } from 'vue';
import { faq } from '../content.js';
const aberto = ref(-1);
const alterna = i => { aberto.value = aberto.value === i ? -1 : i; };
</script>

<template>
  <section class="sec sec--linho" id="faq">
    <div class="wrap-sm">
      <header class="cab centro rev">
        <span class="olho">{{ faq.olho }}</span>
        <h2 class="t-sec">{{ faq.titulo }}</h2>
      </header>

      <ul class="faq">
        <li v-for="(f, i) in faq.itens" :key="i" class="faq__item rev" :class="{ 'faq__item--on': aberto === i }">
          <button class="faq__q" :aria-expanded="aberto === i" @click="alterna(i)">
            <span>{{ f.q }}</span>
            <span class="faq__mais" aria-hidden="true"></span>
          </button>
          <div class="faq__r" :style="{ gridTemplateRows: aberto === i ? '1fr' : '0fr' }">
            <div><p>{{ f.a }}</p></div>
          </div>
        </li>
      </ul>
    </div>
  </section>
</template>

<style scoped>
.cab{ display:flex; flex-direction:column; align-items:center; gap:15px; }
.cab .t-sec{ max-width:22ch; text-wrap:balance; }
.faq{ list-style:none; margin:clamp(34px,4vw,52px) 0 0; padding:0; display:flex; flex-direction:column; gap:10px; }
.faq__item{
  background:#fff; border:1px solid var(--linha); border-radius:var(--r-md);
  transition:border-color .32s var(--ease), box-shadow .32s var(--ease);
}
.faq__item:hover{ border-color:var(--linha-esc); }
.faq__item--on{ border-color:rgba(217,164,65,.4); box-shadow:var(--sombra-sm); }
.faq__q{
  width:100%; display:flex; align-items:center; justify-content:space-between; gap:18px;
  padding:19px 22px; background:none; border:0; cursor:pointer; text-align:left;
  font-family:'Fraunces',serif; font-size:17.2px; font-weight:600; color:var(--tx-forte); line-height:1.35;
}
.faq__q:focus-visible{ outline:2px solid var(--ambar-esc); outline-offset:-3px; border-radius:var(--r-md); }
.faq__mais{ position:relative; width:17px; height:17px; flex:none; }
.faq__mais::before,.faq__mais::after{
  content:''; position:absolute; background:var(--ambar-esc); border-radius:2px;
  transition:transform .34s var(--ease), opacity .34s var(--ease);
}
.faq__mais::before{ inset:8px 0 8px 0; height:1.6px; }
.faq__mais::after{ inset:0 8px 0 8px; width:1.6px; }
.faq__item--on .faq__mais::after{ transform:rotate(90deg); opacity:0; }
.faq__r{ display:grid; transition:grid-template-rows .38s var(--ease); }
.faq__r > div{ overflow:hidden; }
.faq__r p{ padding:0 22px 20px; font-size:15.6px; line-height:1.68; color:var(--tx-suave); }
</style>
