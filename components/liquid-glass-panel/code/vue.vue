<template>
  <div class="glass-scene" ref="root">

      <span class="glass-orb glass-orb--a"></span>
      <span class="glass-orb glass-orb--b"></span>
      <span class="glass-word">GLASS</span>

      <section class="glass-panel" data-vars-root>
        <span class="gl-eyebrow">Liquid Glass</span>
        <h2 class="gl-title" data-bind="title">液态玻璃</h2>
        <p class="gl-sub" data-bind="subtitle">Backdrop blur · 边缘高光 · 分层阴影</p>
        <div class="gl-actions">
          <button class="gl-btn gl-btn--primary" type="button">主要操作</button>
          <button class="gl-btn" type="button">次要</button>
        </div>
      </section>
  </div>
</template>

<script setup>
import './styles.css';
</script>
