<template>
  <div class="demo-anchor">
    <button class="demo-trigger" type="button" @click="open = !open">打开菜单</button>
    <div class="t-dropdown" :data-state="open ? 'open' : 'closed'" style="--dropdown-origin: top center">
      <div class="demo-menu">
        <a href="#" @click.prevent>新建文件</a>
        <a href="#" @click.prevent>导入…</a>
        <a href="#" @click.prevent>设置</a>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue';
import './styles.css';
const open = ref(false);
</script>
