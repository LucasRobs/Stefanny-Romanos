<script setup>
import { rodape } from '../content.js';
</script>

<template>
  <footer class="rod">
    <div class="wrap rod__in">
      <div class="rod__marca">
        <span class="rod__glifo" aria-hidden="true"></span>
        <div>
          <strong>{{ rodape.marca }}</strong>
          <span>{{ rodape.autor }}</span>
        </div>
      </div>
      <nav class="rod__links">
        <a v-for="l in rodape.links" :key="l" href="#">{{ l }}</a>
      </nav>
    </div>
    <div class="wrap rod__base">
      <p>{{ rodape.nota }}</p>
      <p>{{ rodape.aviso }}</p>
      <p class="rod__copy">{{ rodape.copy }}</p>
    </div>
  </footer>
</template>

<style scoped>
.rod{ background:#120D19; color:var(--tx-claro-2); padding-block:clamp(44px,5vw,64px) 34px; }
.rod__in{
  display:flex; align-items:center; justify-content:space-between; gap:24px; flex-wrap:wrap;
  padding-bottom:26px; border-bottom:1px solid rgba(255,255,255,.09);
}
.rod__marca{ display:flex; align-items:center; gap:12px; }
.rod__glifo{
  width:30px; height:30px; border-radius:50%; flex:none;
  background:radial-gradient(circle at 34% 30%, var(--ambar-claro), var(--ambar-esc) 72%);
  box-shadow:0 0 16px rgba(217,164,65,.3);
}
.rod__marca strong{ display:block; font-family:'Fraunces',serif; font-size:17px; color:var(--tx-claro); }
.rod__marca span{ display:block; font-size:12.6px; color:var(--tx-claro-2); opacity:.8; }
.rod__links{ display:flex; gap:22px; flex-wrap:wrap; }
.rod__links a{ font-size:13.4px; opacity:.78; transition:opacity .3s var(--ease), color .3s var(--ease); }
.rod__links a:hover{ opacity:1; color:var(--ambar-claro); }
.rod__base{ padding-top:22px; display:flex; flex-direction:column; gap:8px; }
.rod__base p{ font-size:12.4px; line-height:1.6; opacity:.62; max-width:80ch; }
.rod__copy{ margin-top:6px; opacity:.5 !important; }
@media (max-width:620px){ .rod__in{ flex-direction:column; align-items:flex-start; } }
</style>
