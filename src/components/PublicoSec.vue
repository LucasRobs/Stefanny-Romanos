<script setup>
import { publico } from '../content.js';
</script>

<template>
  <section class="sec">
    <div class="col">
      <h2 class="h2 cab">{{ publico.titulo }}</h2>
      <ul class="lista-check pub__lista">
        <li v-for="i in publico.itens" :key="i">{{ i }}</li>
      </ul>

      <div class="nao">
        <h3 class="h3">{{ publico.naoTitulo }}</h3>
        <ul class="nao__lista">
          <li v-for="i in publico.nao" :key="i">{{ i }}</li>
        </ul>
      </div>
    </div>
  </section>
</template>

<style scoped>
.pub__lista li + li{ margin-top:16px; }
.nao{
  margin-top:clamp(36px, 5vw, 52px);
  padding:clamp(20px, 3vw, 28px);
  border-radius:var(--r); background:var(--nevoa);
}
.nao__lista{ margin-top:14px; display:flex; flex-direction:column; gap:12px; font-size:16.5px; color:var(--texto); }
.nao__lista li{ position:relative; padding-left:28px; }
.nao__lista li::before, .nao__lista li::after{
  content:''; position:absolute; left:3px; top:.78em; width:13px; height:2px; border-radius:1px;
  background:var(--suave); transform:rotate(45deg);
}
.nao__lista li::after{ transform:rotate(-45deg); }
</style>
