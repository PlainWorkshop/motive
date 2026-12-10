<!DOCTYPE html>
<html lang="zh-CN" data-theme="light">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>液态玻璃面板</title>
  <style>
    :root {
      color-scheme: light dark;
      --lg-radius: 28px;
      --lg-blur: 18px;
    }

    * {
      box-sizing: border-box;
    }

    body {
      margin: 0;
      font-family: system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
    }

    .glass-scene {
      position: relative;
      isolation: isolate;
      display: grid;
      min-height: 100vh;
      min-height: 100svh;
      overflow: hidden;
      place-items: center;
      padding: 32px 20px;
      background:
        radial-gradient(circle at 16% 20%, rgba(157, 99, 255, .95), transparent 38%),
        radial-gradient(circle at 83% 18%, rgba(70, 147, 255, .9), transparent 36%),
        radial-gradient(circle at 77% 82%, rgba(255, 105, 188, .8), transparent 37%),
        radial-gradient(circle at 20% 80%, rgba(47, 214, 218, .8), transparent 38%),
        #5869b7;
    }

    html[data-theme="dark"] .glass-scene {
      background:
        radial-gradient(circle at 16% 20%, rgba(101, 31, 204, .95), transparent 38%),
        radial-gradient(circle at 83% 18%, rgba(18, 75, 190, .9), transparent 36%),
        radial-gradient(circle at 77% 82%, rgba(173, 35, 116, .85), transparent 37%),
        radial-gradient(circle at 20% 80%, rgba(0, 130, 151, .85), transparent 38%),
        #171a45;
    }

    .glass-scene::before,
    .glass-scene::after {
      position: absolute;
      z-index: -1;
      width: min(38vw, 420px);
      aspect-ratio: 1;
      border-radius: 50%;
      content: "";
      filter: blur(35px);
      pointer-events: none;
    }

    .glass-scene::before {
      top: 12%;
      left: 14%;
      background: rgba(255, 166, 230, .65);
    }

    .glass-scene::after {
      right: 12%;
      bottom: 8%;
      background: rgba(98, 245, 255, .55);
    }

    .scene-word {
      position: absolute;
      z-index: -1;
      color: rgba(255, 255, 255, .16);
      font-size: clamp(110px, 24vw, 360px);
      font-weight: 900;
      letter-spacing: -.08em;
      line-height: 1;
      user-select: none;
      pointer-events: none;
    }

    .glass-panel {
      position: relative;
      width: min(100%, 460px);
      padding: 30px;
      border: 1px solid rgba(255, 255, 255, .55);
      border-radius: var(--lg-radius);
      background: linear-gradient(180deg, rgba(255, 255, 255, .30), rgba(255, 255, 255, .10));
      box-shadow:
        0 2px 6px rgba(0, 0, 0, .18),
        0 18px 40px -18px rgba(0, 0, 0, .5),
        0 44px 90px -34px rgba(0, 0, 0, .6),
        inset 0 1px 0 rgba(255, 255, 255, .7),
        inset 0 0 0 .5px rgba(255, 255, 255, .35);
      color: #fff;
      -webkit-backdrop-filter: blur(var(--lg-blur)) saturate(180%) brightness(1.06);
      backdrop-filter: blur(var(--lg-blur)) saturate(180%) brightness(1.06);
      transition: transform .25s ease, box-shadow .25s ease;
    }

    .glass-panel:hover {
      transform: translateY(-4px);
      box-shadow:
        0 4px 10px rgba(0, 0, 0, .22),
        0 24px 48px -18px rgba(0, 0, 0, .58),
        0 52px 100px -34px rgba(0, 0, 0, .68),
        inset 0 1px 0 rgba(255, 255, 255, .7),
        inset 0 0 0 .5px rgba(255, 255, 255, .35);
    }

    .glass-panel::before,
    .glass-panel::after {
      position: absolute;
      border-radius: inherit;
      content: "";
      pointer-events: none;
    }

    .glass-panel::before {
      inset: 0;
      background:
        radial-gradient(ellipse at top left, rgba(255, 255, 255, .55), transparent 48%),
        radial-gradient(ellipse at bottom right, rgba(255, 255, 255, .24), transparent 42%);
      mix-blend-mode: screen;
    }

    .glass-panel::after {
      inset: 1.5px;
      border: .5px solid rgba(255, 255, 255, .45);
      border-radius: max(0px, calc(var(--lg-radius) - 1.5px));
    }

    .panel-content {
      position: relative;
    }

    .label {
      display: inline-block;
      padding: 6px 10px;
      border: 1px solid rgba(255, 255, 255, .35);
      border-radius: 999px;
      background: rgba(30, 30, 75, .25);
      font-size: 12px;
      font-weight: 700;
      letter-spacing: .08em;
    }

    h1 {
      margin: 22px 0 10px;
      font-size: 30px;
      font-weight: 800;
      line-height: 1.2;
      text-shadow: 0 1px 3px rgba(0, 0, 0, .28);
    }

    p {
      margin: 0;
      color: #fff;
      font-size: 15px;
      line-height: 1.7;
      text-shadow: 0 1px 3px rgba(0, 0, 0, .5);
    }

    .actions {
      display: flex;
      flex-wrap: wrap;
      gap: 12px;
      margin-top: 28px;
    }

    button {
      min-height: 44px;
      padding: 0 18px;
      border: 1px solid rgba(255, 255, 255, .55);
      border-radius: 12px;
      font: inherit;
      font-size: 14px;
      font-weight: 700;
      cursor: pointer;
      transition: transform .2s ease, box-shadow .2s ease, background-color .2s ease;
    }

    button:hover {
      transform: translateY(-2px);
      box-shadow: 0 8px 20px rgba(0, 0, 0, .2);
    }

    button:active {
      transform: scale(.98);
    }

    button:focus-visible {
      outline: 3px solid #fff;
      outline-offset: 3px;
    }

    .button-primary {
      background: #fff;
      color: #252044;
    }

    .button-primary:hover {
      background: #f0f7ff;
    }

    .button-secondary {
      background: rgba(255, 255, 255, .18);
      color: #fff;
      text-shadow: 0 1px 3px rgba(0, 0, 0, .4);
    }

    .button-secondary:hover {
      background: rgba(255, 255, 255, .32);
    }

    @media (prefers-reduced-motion: reduce) {
      .glass-panel,
      button {
        transition: none;
      }
    }
  </style>
</head>
<body>
  <main class="glass-scene">
    <div class="scene-word" aria-hidden="true">GLASS</div>
    <section class="glass-panel" aria-labelledby="panel-title">
      <div class="panel-content">
        <span class="label">LIQUID GLASS</span>
        <h1 id="panel-title">让灵感自由流动</h1>
        <p>透过光与色的交织，为每一个想法留出清晰而从容的空间。</p>
        <div class="actions">
          <button class="button-primary" type="button">开始探索</button>
          <button class="button-secondary" type="button">了解更多</button>
        </div>
      </div>
    </section>
  </main>
</body>
</html>