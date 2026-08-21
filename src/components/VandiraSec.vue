<script setup>
import { vandira } from '../content.js';
</script>

<template>
  <section class="sec sec--linho van">
    <div class="wrap van__in">
      <figure class="van__foto rev">
        <img src="/img/vandira.webp" alt="Missionária Vandira Cardoso" loading="lazy" width="720" height="900" />
      </figure>

      <div class="van__texto rev">
        <span class="olho">{{ vandira.olho }}</span>
        <h2 class="t-sec">{{ vandira.titulo }}</h2>
        <p class="lead">{{ vandira.texto }}</p>
        <ol class="van__aulas">
          <li v-for="(a, i) in vandira.aulas" :key="i">{{ a }}</li>
        </ol>
        <p class="van__nota">{{ vandira.nota }}</p>
      </div>
    </div>
  </section>
</template>

<style scoped>
.van__in{ display:grid; grid-template-columns:.8fr 1.2fr; gap:clamp(30px,5vw,72px); align-items:center; }
.van__foto{ margin:0; border-radius:var(--r-xl); overflow:hidden; box-shadow:var(--sombra-lg); }
.van__foto img{ width:100%; aspect-ratio:4/5; object-fit:cover; transition:transform 1s var(--ease); }
.van__foto:hover img{ transform:scale(1.03); }
.van__texto{ display:flex; flex-direction:column; gap:15px; }
.van__texto .t-sec{ max-width:19ch; text-wrap:balance; }
.van__aulas{ list-style:none; margin:10px 0 0; padding:0; display:flex; flex-direction:column; gap:0; counter-reset:a; }
.van__aulas li{
  padding:14px 0 14px 4px; border-top:1px solid var(--linha);
  font-size:15.8px; color:var(--tx-corpo); line-height:1.5;
  transition:padding-left .3s var(--ease), color .3s var(--ease);
}
.van__aulas li:last-child{ border-bottom:1px solid var(--linha); }
.van__aulas li:hover{ padding-left:12px; color:var(--tx-forte); }
.van__nota{ font-size:13.4px; color:var(--tx-suave); }
@media (max-width:880px){
  .van__in{ grid-template-columns:1fr; }
  .van__foto{ max-width:420px; }
  .van__texto .t-sec{ max-width:100%; }
}
</style>
