<template>
  <div class="lg-stage" ref="root">

      <canvas class="lg-scene-canvas" id="scene"></canvas>
      <div class="lg-capsule">
        <canvas class="lg-lens" id="lens"></canvas>
        <div class="lg-copy">
          <span class="lg-eyebrow">LIQUID GLASS</span>
          <span class="lg-label" data-bind="text">Liquid Glass</span>
          <span class="lg-cap" data-bind="caption">Refraction · Depth · No Blur</span>
        </div>
      </div>
  </div>
</template>

<script setup>
import { onMounted, ref } from 'vue';
import './styles.css';
import './capsule-engine.js';
const root = ref(null);
onMounted(() => { window.initCapsule && window.initCapsule(root.value); });
</script>
