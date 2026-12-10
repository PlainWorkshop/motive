function initGlassTile(stage) {
  if (!stage || stage.dataset.glInit) return;
  stage.dataset.glInit = '1';
  var scene = document.getElementById('scene');
  var tile = document.getElementById('tile');
  var look = stage.getAttribute('data-look') || 'frost';
  var dpr = Math.min(window.devicePixelRatio || 1, 2);

  function rr(ctx, x, y, w, h, r) {
    r = Math.min(r, w / 2, h / 2);
    if (ctx.roundRect) { ctx.beginPath(); ctx.roundRect(x, y, w, h, r); return; }
    ctx.beginPath(); ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r); ctx.closePath();
  }
  function rnd(seed) { return function () { seed |= 0; seed = seed + 0x6D2B79F5 | 0; var t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }

  function drawFrostScene(ctx, W, H) {
    var bg = ctx.createLinearGradient(0, 0, W, H);
    bg.addColorStop(0, '#0a1c33'); bg.addColorStop(0.55, '#12283f'); bg.addColorStop(1, '#3b2a1c');
    ctx.fillStyle = bg; ctx.fillRect(0, 0, W, H);
    var warm = ctx.createRadialGradient(W * 0.88, H * 0.28, 0, W * 0.88, H * 0.28, W * 0.5);
    warm.addColorStop(0, 'rgba(255,170,90,.38)'); warm.addColorStop(1, 'rgba(255,170,90,0)');
    ctx.fillStyle = warm; ctx.fillRect(0, 0, W, H);
    var cool = ctx.createRadialGradient(W * 0.16, H * 0.35, 0, W * 0.16, H * 0.35, W * 0.55);
    cool.addColorStop(0, 'rgba(150,210,255,.24)'); cool.addColorStop(1, 'rgba(150,210,255,0)');
    ctx.fillStyle = cool; ctx.fillRect(0, 0, W, H);
    var r = rnd(9);
    for (var i = 0; i < 240; i++) {
      var x = r() * W, y = r() * H, len = (0.05 + r() * 0.16) * W;
      var ang = (r() < 0.5 ? -0.6 : 0.6) + (r() - 0.5) * 1.1;
      var ex = x + Math.cos(ang) * len, ey = y + Math.sin(ang) * len;
      var cxp = x + Math.cos(ang + 0.5) * len * 0.5, cyp = y + Math.sin(ang + 0.5) * len * 0.5;
      var warmish = x > W * 0.58;
      ctx.strokeStyle = 'rgba(' + (warmish ? '255,225,200' : '215,235,255') + ',' + (0.05 + r() * 0.13) + ')';
      ctx.lineWidth = 0.6 + r() * 1.3;
      ctx.beginPath(); ctx.moveTo(x, y); ctx.quadraticCurveTo(cxp, cyp, ex, ey); ctx.stroke();
      for (var b = 0; b < 3; b++) {
        var t = 0.3 + b * 0.22, bx = x + (ex - x) * t, by = y + (ey - y) * t;
        var ba = ang + (b % 2 ? 0.7 : -0.7), bl = len * 0.16;
        ctx.beginPath(); ctx.moveTo(bx, by); ctx.lineTo(bx + Math.cos(ba) * bl, by + Math.sin(ba) * bl); ctx.stroke();
      }
    }
    for (var j = 0; j < 10; j++) {
      var bx2 = r() * W, by2 = r() * H, br = (0.02 + r() * 0.06) * W;
      var g = ctx.createRadialGradient(bx2, by2, 0, bx2, by2, br);
      g.addColorStop(0, 'rgba(240,248,255,.10)'); g.addColorStop(1, 'rgba(240,248,255,0)');
      ctx.fillStyle = g; ctx.fillRect(bx2 - br, by2 - br, br * 2, br * 2);
    }
    ctx.fillStyle = 'rgba(233,240,245,.97)'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.font = '600 ' + Math.round(H * 0.33) + 'px Georgia, "Times New Roman", serif';
    ctx.fillText('frost', W * 0.5, H * 0.40);
    ctx.fillText('veil', W * 0.5, H * 0.73);
  }

  function drawCrystalScene(ctx, W, H) {
    ctx.fillStyle = '#070b14'; ctx.fillRect(0, 0, W, H);
    var g = ctx.createRadialGradient(W * 0.7, H * 0.4, 0, W * 0.7, H * 0.4, W * 0.9);
    g.addColorStop(0, '#13223d'); g.addColorStop(1, '#05070c');
    ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    ctx.save(); ctx.translate(W * 0.55, H * 0.5); ctx.rotate(-0.62);
    var lg = ctx.createLinearGradient(-W * 0.6, 0, W * 0.6, 0);
    lg.addColorStop(0, 'rgba(90,170,255,0)'); lg.addColorStop(0.45, 'rgba(150,205,255,.5)');
    lg.addColorStop(0.55, 'rgba(225,242,255,.85)'); lg.addColorStop(0.7, 'rgba(90,170,255,.15)'); lg.addColorStop(1, 'rgba(90,170,255,0)');
    ctx.fillStyle = lg; ctx.fillRect(-W * 0.6, -H * 0.12, W * 1.2, H * 0.24);
    ctx.fillStyle = 'rgba(120,190,255,.16)'; ctx.fillRect(-W * 0.6, H * 0.12, W * 1.2, H * 0.05);
    ctx.fillStyle = 'rgba(80,150,255,.10)'; ctx.fillRect(-W * 0.6, -H * 0.24, W * 1.2, H * 0.06);
    ctx.restore();
    var st = ctx.createRadialGradient(W * 0.16, H * 0.2, 0, W * 0.16, H * 0.2, W * 0.22);
    st.addColorStop(0, 'rgba(230,245,255,.9)'); st.addColorStop(0.2, 'rgba(150,210,255,.35)'); st.addColorStop(1, 'rgba(150,210,255,0)');
    ctx.fillStyle = st; ctx.fillRect(0, 0, W, H * 0.6);
    ctx.strokeStyle = 'rgba(120,150,200,.10)'; ctx.lineWidth = 1;
    for (var i = 1; i < 8; i++) { ctx.beginPath(); ctx.moveTo(W * i / 8, 0); ctx.lineTo(W * i / 8, H); ctx.stroke(); }
    var db = ctx.createLinearGradient(0, H * 0.15, 0, H * 0.85);
    db.addColorStop(0, 'rgba(0,0,0,0)'); db.addColorStop(0.5, 'rgba(0,0,0,.10)'); db.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = db; ctx.fillRect(0, 0, W, H);
    ctx.fillStyle = '#F4EEE4'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.font = '800 ' + Math.round(H * 0.30) + 'px -apple-system, "SF Pro Display", system-ui, sans-serif';
    ctx.fillText('clear', W * 0.5, H * 0.40);
    ctx.fillText('crystal', W * 0.5, H * 0.71);
  }

  function drawTile(W, H) {
    var S = Math.round(Math.max(150, Math.min(260, Math.min(W, H) * 0.52)));
    var cx = W * 0.38, cy = H * 0.52;
    tile.style.width = S + 'px'; tile.style.height = S + 'px';
    tile.style.left = (cx - S / 2) + 'px'; tile.style.top = (cy - S / 2) + 'px';
    tile.style.borderRadius = Math.round(S * 0.30) + 'px';
    var LW = Math.round(S * dpr);
    tile.width = LW; tile.height = LW;
    var ctx = tile.getContext('2d');
    var ox = Math.round((cx - S / 2) * dpr), oy = Math.round((cy - S / 2) * dpr);
    var tmp = document.createElement('canvas'); tmp.width = LW; tmp.height = LW;
    var tctx = tmp.getContext('2d');
    var R = LW * 0.30;
    if (look === 'frost') {
      var fpx = Math.max(1, S * 0.041) * dpr;
      tctx.filter = 'blur(' + fpx + 'px) saturate(1.05) brightness(1.02)';
    } else {
      tctx.filter = 'none';
    }
    tctx.drawImage(scene, ox, oy, LW, LW, 0, 0, LW, LW);
    tctx.filter = 'none';

    if (look === 'frost') {
      ctx.drawImage(tmp, 0, 0);
      var d = tctx.getImageData(0, 0, LW, LW).data, lum = 0, n = 0;
      for (var i = 0; i < d.length; i += 997) { lum += 0.2126 * d[i] + 0.7152 * d[i + 1] + 0.0722 * d[i + 2]; n++; }
      lum /= n;
      var veil = (lum < 128 ? 0.16 : 0.10);
      ctx.fillStyle = 'rgba(255,255,255,' + veil + ')'; ctx.fillRect(0, 0, LW, LW);
      ctx.save(); ctx.globalCompositeOperation = 'screen';
      var rg = ctx.createRadialGradient(LW * 0.24, LW * 0.14, 0, LW * 0.24, LW * 0.14, LW * 0.8);
      rg.addColorStop(0, 'rgba(255,255,255,.16)'); rg.addColorStop(1, 'rgba(255,255,255,0)');
      ctx.fillStyle = rg; ctx.fillRect(0, 0, LW, LW); ctx.restore();
    } else {
      var img = tctx.getImageData(0, 0, LW, LW), s = img.data;
      var out = ctx.createImageData(LW, LW), o = out.data;
      var band = LW * 0.34;
      function sdfv(px, py) {
        var qx = Math.abs(px - LW / 2) - (LW / 2 - R), qy = Math.abs(py - LW / 2) - (LW / 2 - R);
        return Math.hypot(Math.max(qx, 0), Math.max(qy, 0)) + Math.min(Math.max(qx, qy), 0) - R;
      }
      for (var y = 0; y < LW; y++) {
        for (var x = 0; x < LW; x++) {
          var idx = (y * LW + x) * 4;
          var de = -sdfv(x, y);
          var sx = x, sy = y;
          if (de < band) {
            var gx = sdfv(x + 1, y) - sdfv(x - 1, y), gy = sdfv(x, y + 1) - sdfv(x, y - 1);
            var gl = Math.hypot(gx, gy) || 1; gx /= gl; gy /= gl;
            var dist = Math.pow(1 - de / band, 2) * band * 0.85;
            sx = x - gx * dist; sy = y - gy * dist;
            if (sx < 0) sx = 0; if (sy < 0) sy = 0; if (sx > LW - 1) sx = LW - 1; if (sy > LW - 1) sy = LW - 1;
          }
          var si = ((sy | 0) * LW + (sx | 0)) * 4;
          o[idx] = s[si]; o[idx + 1] = s[si + 1]; o[idx + 2] = s[si + 2]; o[idx + 3] = 255;
        }
      }
      ctx.putImageData(out, 0, 0);
      ctx.save(); ctx.globalCompositeOperation = 'screen';
      var hl = ctx.createLinearGradient(0, 0, LW, LW);
      hl.addColorStop(0, 'rgba(255,255,255,.55)'); hl.addColorStop(0.35, 'rgba(255,255,255,.12)');
      hl.addColorStop(0.6, 'rgba(255,255,255,0)'); hl.addColorStop(1, 'rgba(255,255,255,.22)');
      ctx.strokeStyle = hl; ctx.lineWidth = Math.max(1.2, 1.6 * dpr);
      rr(ctx, 0.8, 0.8, LW - 1.6, LW - 1.6, R); ctx.stroke();
      var bh = ctx.createLinearGradient(0, LW, 0, LW * 0.5);
      bh.addColorStop(0, 'rgba(255,255,255,.35)'); bh.addColorStop(1, 'rgba(255,255,255,0)');
      ctx.strokeStyle = bh; ctx.lineWidth = Math.max(1.2, 1.4 * dpr);
      rr(ctx, 0.8, 0.8, LW - 1.6, LW - 1.6, R); ctx.stroke();
      var refl = ctx.createLinearGradient(0, 0, LW, LW);
      refl.addColorStop(0, 'rgba(190,225,255,.04)'); refl.addColorStop(0.4, 'rgba(255,255,255,0)');
      refl.addColorStop(0.75, 'rgba(255,255,255,0)'); refl.addColorStop(1, 'rgba(190,225,255,.03)');
      ctx.fillStyle = refl; ctx.fillRect(0, 0, LW, LW);
      ctx.restore();
    }
  }

  function render() {
    var sr = stage.getBoundingClientRect();
    var W = sr.width, H = sr.height;
    scene.width = Math.round(W * dpr); scene.height = Math.round(H * dpr);
    var ctx = scene.getContext('2d');
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    if (look === 'frost') drawFrostScene(ctx, W, H); else drawCrystalScene(ctx, W, H);
    drawTile(W, H);
  }

  var visible = true, pending = 0;
  function schedule() { clearTimeout(pending); pending = setTimeout(function () { if (visible) render(); }, 120); }
  window.__gt = { render: render, look: look };
  var io = ('IntersectionObserver' in window) ? new IntersectionObserver(function (es) {
    es.forEach(function (e) { visible = e.isIntersecting; if (visible) render(); });
  }, { rootMargin: '200px' }) : null;
  if (io) io.observe(stage); else visible = true;
  addEventListener('resize', schedule);
  addEventListener('message', function (e) { var d = e.data || {}; if (d.type === 'pcl:theme') { /* fixed look */ } });
  try { parent.postMessage({ type: 'pcl:ready' }, '*'); } catch (e) {}
  requestAnimationFrame(function () { setTimeout(render, 50); });
}
window.initGlassTile = initGlassTile;
(function () { function boot() { document.querySelectorAll('.gt-stage').forEach(function (s) { initGlassTile(s); }); } if (document.readyState !== 'loading') boot(); else document.addEventListener('DOMContentLoaded', boot); })();