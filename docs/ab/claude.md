```html
<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>Liquid Glass Panel</title>
<style>
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif;
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
}

.glass-scene {
  position: relative;
  width: 100vw;
  height: 100vh;
  background: 
    radial-gradient(circle at 20% 30%, rgba(138, 43, 226, 0.4), transparent 50%),
    radial-gradient(circle at 80% 70%, rgba(59, 130, 246, 0.35), transparent 50%),
    radial-gradient(circle at 50% 50%, rgba(236, 72, 153, 0.25), transparent 60%),
    linear-gradient(135deg, #667eea 0%, #764ba2 50%, #f093fb 100%);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px;
}

html[data-theme="dark"] .glass-scene {
  background: 
    radial-gradient(circle at 20% 30%, rgba(88, 28, 135, 0.6), transparent 50%),
    radial-gradient(circle at 80% 70%, rgba(30, 64, 175, 0.5), transparent 50%),
    radial-gradient(circle at 50% 50%, rgba(157, 23, 77, 0.4), transparent 60%),
    linear-gradient(135deg, #1e1b4b 0%, #4c1d95 50%, #831843 100%);
}

.glass-scene::before {
  content: '';
  position: absolute;
  top: 15%;
  left: 25%;
  width: 300px;
  height: 300px;
  background: radial-gradient(circle, rgba(255, 255, 255, 0.15), transparent 70%);
  filter: blur(60px);
  pointer-events: none;
}

.glass-scene::after {
  content: 'GLASS';
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  font-size: 280px;
  font-weight: 900;
  color: rgba(255, 255, 255, 0.03);
  letter-spacing: 20px;
  pointer-events: none;
  user-select: none;
}

.blur-orb {
  position: absolute;
  border-radius: 50%;
  filter: blur(80px);
  pointer-events: none;
  animation: float 8s ease-in-out infinite;
}

.blur-orb:nth-child(1) {
  top: 60%;
  right: 20%;
  width: 400px;
  height: 400px;
  background: radial-gradient(circle, rgba(96, 165, 250, 0.3), transparent 70%);
  animation-delay: -2s;
}

.blur-orb:nth-child(2) {
  bottom: 20%;
  left: 15%;
  width: 350px;
  height: 350px;
  background: radial-gradient(circle, rgba(167, 139, 250, 0.25), transparent 70%);
  animation-delay: -4s;
}

@keyframes float {
  0%, 100% { transform: translate(0, 0) scale(1); }
  33% { transform: translate(30px, -30px) scale(1.05); }
  66% { transform: translate(-20px, 20px) scale(0.95); }
}

.glass-panel {
  --lg-radius: 28px;
  --lg-blur: 18px;
  position: relative;
  max-width: 480px;
  width: 100%;
  padding: 28px 30px;
  border-radius: var(--lg-radius);
  background: linear-gradient(180deg, rgba(255, 255, 255, 0.30), rgba(255, 255, 255, 0.10));
  backdrop-filter: blur(var(--lg-blur)) saturate(180%) brightness(1.06);
  -webkit-backdrop-filter: blur(var(--lg-blur)) saturate(180%) brightness(1.06);
  border: 1px solid rgba(255, 255, 255, 0.55);
  box-shadow:
    0 2px 6px rgba(0, 0, 0, 0.18),
    0 18px 40px -18px rgba(0, 0, 0, 0.5),
    0 44px 90px -34px rgba(0, 0, 0, 0.6),
    inset 0 1px 0 rgba(255, 255, 255, 0.7),
    inset 0 0 0 0.5px rgba(255, 255, 255, 0.35);
  color: #fff;
  transition: transform 0.3s ease, box-shadow 0.3s ease;
}

.glass-panel:hover {
  transform: translateY(-4px);
  box-shadow:
    0 4px 12px rgba(0, 0, 0, 0.22),
    0 24px 50px -20px rgba(0, 0, 0, 0.6),
    0 60px 110px -40px rgba(0, 0, 0, 0.7),
    inset 0 1px 0 rgba(255, 255, 255, 0.7),
    inset 0 0 0 0.5px rgba(255, 255, 255, 0.35);
}

.glass-panel::before {
  content: '';
  position: absolute;
  inset: 0;
  border-radius: var(--lg-radius);
  background: 
    radial-gradient(circle at 20% 20%, rgba(255, 255, 255, 0.4), transparent 40%),
    radial-gradient(circle at 80% 80%, rgba(255, 255, 255, 0.2), transparent 50%);
  mix-blend-mode: screen;
  pointer-events: none;
}

.glass-panel::after {
  content: '';
  position: absolute;
  inset: 1.5px;
  border-radius: calc(var(--lg-radius) - 1.5px);
  border: 0.5px solid rgba(255, 255, 255, 0.5);
  pointer-events: none;
}

.glass-content {
  position: relative;
  z-index: 1;
}

.glass-tag {
  display: inline-block;
  padding: 6px 14px;
  background: rgba(255, 255, 255, 0.2);
  border-radius: 20px;
  font-size: 12px;
  font-weight: 600;
  letter-spacing: 0.5px;
  text-transform: uppercase;
  margin-bottom: 16px;
  border: 1px solid rgba(255, 255, 255, 0.3);
}

.glass-title {
  font-size: 30px;
  font-weight: 800;
  margin-bottom: 10px;
  text-shadow: 0 1px 3px rgba(0, 0, 0, 0.28);
  line-height: 1.2;
}

.glass-subtitle {
  font-size: 15px;
  font-weight: 400;
  color: rgba(255, 255, 255, 0.85);
  margin-bottom: 24px;
  line-height: 1.5;
}

.glass-buttons {
  display: flex;
  gap: 12px;
  flex-wrap: wrap;
}

.glass-btn {
  padding: 12px 24px;
  border-radius: 14px;
  font-size: 14px;
  font-weight: 600;
  border: none;
  cursor: pointer;
  transition: all 0.2s ease;
  outline: none;
}

.glass-btn-primary {
  background: rgba(255, 255, 255, 0.95);
  color: #4c1d95;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.15);
}

.glass-btn-primary:hover {
  background: rgba(255, 255, 255, 1);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);
  transform: translateY(-1px);
}

.glass-btn-primary:active {
  transform: translateY(-1px) scale(0.98);
}

.glass-btn-secondary {
  background: rgba(255, 255, 255, 0.15);
  color: #fff;
  border: 1px solid rgba(255, 255, 255, 0.4);
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.1);
}

.glass-btn-secondary:hover {
  background: rgba(255, 255, 255, 0.25);
  border-color: rgba(255, 255, 255, 0.5);
  box-shadow: 0 4px 10px rgba(0, 0, 0, 0.15);
  transform: translateY(-1px);
}

.glass-btn-secondary:active {
  transform: translateY(-1px) scale(0.98);
}
</style>
</head>
<body>
<div class="glass-scene">
  <div class="blur-orb"></div>
  <div class="blur-orb"></div>
  
  <div class="glass-panel">
    <div class="glass-content">
      <span class="glass-tag">New Feature</span>
      <h1 class="glass-title">Liquid Glass Panel</h1>
      <p class="glass-subtitle">体验前沿的液态玻璃材质设计，多层阴影、背景模糊与镜面光泽完美融合。</p>
      <div class="glass-buttons">
        <button class="glass-btn glass-btn-primary">Get Started</button>
        <button class="glass-btn glass-btn-secondary">Learn More</button>
      </div>
    </div>
  </div>
</div>
</body>
</html>
```
