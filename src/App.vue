<script setup>
/* Ordem do modelo B do Diretor de Páginas DR (variante regulada).
   Quem conduz entra cedo porque a autoridade da Stefanny é parte da compra. */
import HeroSec from './components/HeroSec.vue';               // B1 a B6
import CenasSec from './components/CenasSec.vue';             // B8
import ViradaSec from './components/ViradaSec.vue';           // B9
import QuemSec from './components/QuemSec.vue';               // B19
import MecanismoSec from './components/MecanismoSec.vue';     // B10
import DemoSec from './components/DemoSec.vue';               // B7
import PorDentroSec from './components/PorDentroSec.vue';     // B11
import TransformacaoSec from './components/TransformacaoSec.vue'; // B12
import PublicoSec from './components/PublicoSec.vue';         // B13
import BonusSec from './components/BonusSec.vue';             // B14
import ProvaSec from './components/ProvaSec.vue';             // B15
import OfertaSec from './components/OfertaSec.vue';           // B16 e B17
import FaqSec from './components/FaqSec.vue';                 // B18
import FechamentoSec from './components/FechamentoSec.vue';   // B20
import RodapeSec from './components/RodapeSec.vue';           // B21
import BarraCta from './components/BarraCta.vue';
</script>

<template>
  <main>
    <HeroSec />
    <CenasSec />
    <ViradaSec />
    <QuemSec />
    <MecanismoSec />
    <DemoSec />
    <PorDentroSec />
    <TransformacaoSec />
    <PublicoSec />
    <BonusSec />
    <ProvaSec />
    <OfertaSec />
    <FaqSec />
    <FechamentoSec />
  </main>
  <RodapeSec />
  <BarraCta />
</template>
