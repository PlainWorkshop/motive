<template>
  <div class="modal-demo">
    <button class="demo-trigger" type="button" @click="open = !open">打开 / 关闭</button>
    <div class="t-modal-overlay" :data-state="open ? 'open' : 'closed'">
      <div class="t-modal demo-modal">
        <h4>确认操作</h4>
        <p>这是缩放 + 淡入淡出的模态框。<br />点击下方按钮切换状态。</p>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue';
import './styles.css';
const open = ref(false);
</script>
