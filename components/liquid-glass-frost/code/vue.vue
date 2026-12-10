<template>
  <section class="gt-stage" data-look="frost" ref="root">

      <canvas class="gt-canvas" id="scene"></canvas>
      <canvas class="gt-tile" id="tile"></canvas>
      <nav class="gt-nav"><span class="word">KALLA</span><span class="links"><span>Saunas</span><span>Stay</span><span>Gift cards</span></span><span class="btn">Book a session</span></nav>
      <div class="gt-captions"><span>Open daily, 7–22</span><span>Lofoten, Norway</span></div>
  </section>
</template>

<script setup>
import { onMounted, ref } from 'vue';
import './styles.css';
import './glass-tile.js';
const root = ref(null);
onMounted(() => { window.initGlassTile && window.initGlassTile(root.value); });
</script>
