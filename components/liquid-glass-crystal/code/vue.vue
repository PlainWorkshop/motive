<template>
  <section class="gt-stage" data-look="crystal" ref="root">

      <canvas class="gt-canvas" id="scene"></canvas>
      <canvas class="gt-tile" id="tile"></canvas>
      <nav class="gt-nav"><span class="word">KLAR</span><span class="links"><span>Glassware</span><span>Atelier</span><span>Stockists</span></span><span class="btn">Shop</span></nav>
      <div class="gt-captions"><span>Hand-cut in Bohemia</span><span>From €140</span></div>
  </section>
</template>

<script setup>
import { onMounted, ref } from 'vue';
import './styles.css';
import './glass-tile.js';
const root = ref(null);
onMounted(() => { window.initGlassTile && window.initGlassTile(root.value); });
</script>
