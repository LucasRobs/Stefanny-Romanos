<script setup>
import { useReveal } from './composables/useReveal.js';
import BarraCta from './components/BarraCta.vue';
import HeroSec from './components/HeroSec.vue';
import DorSec from './components/DorSec.vue';
import MecanismoSec from './components/MecanismoSec.vue';
import AutoridadeSec from './components/AutoridadeSec.vue';
import SolucaoSec from './components/SolucaoSec.vue';
import PublicoSec from './components/PublicoSec.vue';
import EntregaveisSec from './components/EntregaveisSec.vue';
import ComunidadeSec from './components/ComunidadeSec.vue';
import MeetSec from './components/MeetSec.vue';
import PorDentroSec from './components/PorDentroSec.vue';
import VandiraSec from './components/VandiraSec.vue';
import ProvaSec from './components/ProvaSec.vue';
import OfertaSec from './components/OfertaSec.vue';
import GarantiaSec from './components/GarantiaSec.vue';
import FaqSec from './components/FaqSec.vue';
import FechamentoSec from './components/FechamentoSec.vue';
import RodapeSec from './components/RodapeSec.vue';

useReveal();
</script>

<template>
  <main>
    <HeroSec />
    <DorSec />
    <MecanismoSec />
    <AutoridadeSec />
    <SolucaoSec />
    <PublicoSec />
    <EntregaveisSec />
    <ComunidadeSec />
    <MeetSec />
    <PorDentroSec />
    <VandiraSec />
    <ProvaSec />
    <OfertaSec />
    <GarantiaSec />
    <FaqSec />
    <FechamentoSec />
  </main>
  <RodapeSec />
  <BarraCta />
</template>
