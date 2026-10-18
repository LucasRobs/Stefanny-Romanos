<script setup>
import { porDentro } from '../content.js';
</script>

<template>
  <section class="sec" id="incluso">
    <div class="col">
      <h2 class="h2 cab">{{ porDentro.titulo }}</h2>
      <ul class="itens">
        <li v-for="i in porDentro.itens" :key="i.t" class="item">
          <span class="item__tag">{{ i.tag }}</span>
          <div>
            <h3 class="item__t">{{ i.t }}</h3>
            <p class="item__d">{{ i.d }}</p>
          </div>
        </li>
      </ul>
      <p class="incluso__nota">{{ porDentro.nota }}</p>
    </div>
  </section>
</template>

<style scoped>
.itens{ border-top:1px solid var(--linha); }
.item{ padding-block:22px; border-bottom:1px solid var(--linha); display:grid; gap:6px; }
.item__tag{ font-size:14.5px; font-weight:700; color:var(--petroleo); }
.item__t{ font-size:clamp(21px, 2.4vw, 25px); line-height:1.2; }
.item__d{ margin-top:6px; }
.incluso__nota{
  margin-top:26px; padding:16px 18px; border-radius:var(--r-sm);
  background:var(--petroleo-claro); color:var(--tinta); font-weight:700; font-size:16.5px;
}
@media (min-width:700px){
  .item{ grid-template-columns:130px minmax(0, 1fr); gap:20px; align-items:baseline; }
}
</style>
