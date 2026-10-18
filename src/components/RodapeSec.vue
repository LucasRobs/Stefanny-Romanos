<script setup>
import { rodape, quem, LINKS } from '../content.js';
const e = rodape.empresa;
const links = rodape.links.filter(l => l.href);
</script>

<template>
  <footer class="rod">
    <div class="larga">
      <p class="rod__marca">{{ rodape.marca }}</p>
      <p class="rod__autor">{{ rodape.autor }}<template v-if="quem.crp">, {{ quem.crp }}</template></p>

      <p v-if="e.razaoSocial || e.cnpj" class="rod__emp">
        <template v-if="e.razaoSocial">{{ e.razaoSocial }}</template>
        <template v-if="e.razaoSocial && e.cnpj">, </template>
        <template v-if="e.cnpj">CNPJ {{ e.cnpj }}</template>
      </p>
      <p v-if="e.endereco" class="rod__emp">{{ e.endereco }}</p>
      <p v-if="e.email || LINKS.whatsapp" class="rod__emp">
        Atendimento:
        <a v-if="e.email" :href="'mailto:' + e.email">{{ e.email }}</a>
        <template v-if="e.email && LINKS.whatsapp"> ou </template>
        <a v-if="LINKS.whatsapp" :href="LINKS.whatsapp" data-cta="whatsapp-rodape" target="_blank" rel="noopener">WhatsApp</a>
      </p>

      <nav v-if="links.length" class="rod__links" aria-label="Páginas legais">
        <a v-for="l in links" :key="l.t" :href="l.href" target="_blank" rel="noopener">{{ l.t }}</a>
      </nav>

      <div class="rod__avisos">
        <p v-for="a in rodape.avisos" :key="a">{{ a }}</p>
      </div>
      <p class="rod__copy">{{ rodape.copy }}</p>
    </div>
  </footer>
</template>

<style scoped>
.rod{ padding-block:48px 40px; border-top:1px solid var(--linha); font-size:14.5px; color:var(--suave); }
.rod__marca{ font-family:var(--serif); font-size:20px; color:var(--tinta); }
.rod__autor{ margin-top:2px; }
.rod__emp{ margin-top:6px; }
.rod__emp a, .rod__links a{ color:var(--texto); text-underline-offset:3px; }
.rod__links{ margin-top:18px; display:flex; flex-wrap:wrap; gap:6px 22px; }
.rod__links a{ display:inline-flex; align-items:center; min-height:44px; }
.rod__avisos{ margin-top:22px; padding-top:20px; border-top:1px solid var(--linha); display:flex; flex-direction:column; gap:8px; max-width:78ch; font-size:13.5px; line-height:1.55; }
.rod__copy{ margin-top:18px; font-size:13px; }
</style>
