<script setup>
import { quem } from '../content.js';
</script>

<template>
  <section class="sec sec--nevoa" id="quem">
    <div class="col">
      <h2 class="h2">{{ quem.titulo }}</h2>

      <div class="quem__id">
        <img
          src="/img/stefanny-about.webp"
          :alt="quem.nome + ', ' + quem.papel.toLowerCase()"
          width="400" height="600"
          loading="lazy" decoding="async"
        />
        <p class="quem__nome">
          <strong>{{ quem.nome }}</strong>
          <span>{{ quem.papel }}<template v-if="quem.crp">, {{ quem.crp }}</template></span>
        </p>
      </div>

      <div class="texto quem__p">
        <p v-for="(p, i) in quem.paragrafos" :key="i">{{ p }}</p>
      </div>
      <ul class="lista-check quem__cred">
        <li v-for="c in quem.credenciais" :key="c">{{ c }}</li>
      </ul>
    </div>
  </section>
</template>

<style scoped>
.quem__id{ margin-top:24px; display:flex; align-items:center; gap:16px; }
.quem__id img{
  flex:none; width:84px; height:84px; border-radius:50%;
  object-fit:cover; object-position:50% 22%;
  box-shadow:0 0 0 3px var(--papel), 0 0 0 4px var(--linha);
}
.quem__nome{ display:flex; flex-direction:column; line-height:1.35; }
.quem__nome strong{ font-family:var(--serif); font-weight:500; font-size:23px; }
.quem__nome span{ font-size:15.5px; color:var(--petroleo); font-weight:700; }
.quem__p{ margin-top:24px; }
.quem__cred{ margin-top:26px; padding-top:22px; border-top:1px solid var(--linha); font-size:16.5px; }
@media (min-width:860px){
  .quem__id img{ width:104px; height:104px; }
}
</style>
