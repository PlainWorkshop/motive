function initCapsule(stage) {
  if (!stage || stage.dataset.capInit) return;
  stage.dataset.capInit = '1';
  var scene = stage.querySelector('.lg-scene-canvas');
  var lens = stage.querySelector('.lg-lens');
  var params = { refraction: 70, depth: 80, light: 45, frost: 6, dispersion: 0, splay: 0 };
  var dpr = Math.min(window.devicePixelRatio || 1, 2);
  var visible = true;

  function rr(ctx, x, y, w, h, r) {
    r = Math.min(r, w / 2, h / 2);
    if (ctx.roundRect) { ctx.beginPath(); ctx.roundRect(x, y, w, h, r); return; }
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
  }

  function drawScene(W, H) {
    scene.width = Math.round(W * dpr); scene.height = Math.round(H * dpr);
    var x = scene.getContext('2d');
    x.setTransform(dpr, 0, 0, dpr, 0, 0);
    x.fillStyle = '#0a0a0a'; x.fillRect(0, 0, W, H);
    var blobs = [[W*0.16,H*0.28,'#6d5efc'],[W*0.84,H*0.24,'#17c3e6'],[W*0.72,H*0.84,'#ff5ea8'],[W*0.2,H*0.86,'#22d3a5']];
    for (var bi=0; bi<blobs.length; bi++){ var b=blobs[bi]; var g=x.createRadialGradient(b[0],b[1],0,b[0],b[1],H*0.55); g.addColorStop(0,b[2]); g.addColorStop(1,'rgba(0,0,0,0)'); x.fillStyle=g; x.beginPath(); x.arc(b[0],b[1],H*0.55,0,Math.PI*2); x.fill(); }
    var grad = x.createLinearGradient(0, H*0.15, W, H*0.9);
    grad.addColorStop(0,'#8b7bff'); grad.addColorStop(0.34,'#31d0ff'); grad.addColorStop(0.66,'#ff7ac2'); grad.addColorStop(1,'#ffc45e');
    x.fillStyle = grad; x.textAlign='center'; x.textBaseline='middle';
    x.font = '900 ' + Math.round(H*0.62) + 'px -apple-system, BlinkMacSystemFont, "SF Pro Display", system-ui, sans-serif';
    x.fillText('AQUA', W/2, H*0.55);
    var bars = ['#ff5d5d','#ffb02e','#ffe23e','#4ade80','#22d3ee','#7c5cff','#f472b6'];
    var bw = Math.max(8, W*0.05), gap = W*0.012, total = bars.length*bw + (bars.length-1)*gap, sx = (W-total)/2, y0=H*0.30, hh=H*0.5;
    x.globalAlpha = 0.55;
    for (var i=0;i<bars.length;i++){ x.fillStyle=bars[i]; rr(x, sx+i*(bw+gap), y0, bw, hh, bw/2); x.fill(); }
    x.globalAlpha = 1;
  }

  function drawLens() {
    var lr = lens.getBoundingClientRect(), sr = scene.getBoundingClientRect();
    var W = lr.width, H = lr.height;
    if (!W || !H) return;
    var LW = Math.round(W*dpr), LH = Math.round(H*dpr);
    lens.width = LW; lens.height = LH;
    var ctx = lens.getContext('2d');
    var ox = Math.round((lr.left - sr.left) * dpr), oy = Math.round((lr.top - sr.top) * dpr);
    var tmp = document.createElement('canvas'); tmp.width = LW; tmp.height = LH;
    var tctx = tmp.getContext('2d');
    var fpx = Math.max(0.2, params.frost/100*10) * dpr;
    tctx.filter = 'blur(' + fpx + 'px) saturate(1.06) brightness(1.02)';
    tctx.drawImage(scene, ox, oy, LW, LH, 0, 0, LW, LH);
    tctx.filter = 'none';
    var src = tctx.getImageData(0, 0, LW, LH).data;
    var out = ctx.createImageData(LW, LH); var o = out.data;
    var r = LH/2;
    var band = LH * (0.10 + params.depth/100 * 0.10);
    var strength = band * (params.refraction/100) * 0.95;
    for (var y=0; y<LH; y++) {
      for (var x2=0; x2<LW; x2++) {
        var idx=(y*LW+x2)*4;
        var qx=Math.abs(x2-LW/2)-(LW/2-r), qy=Math.abs(y-LH/2)-(LH/2-r);
        var sdf=Math.hypot(Math.max(qx,0),Math.max(qy,0)) + Math.min(Math.max(qx,qy),0) - r;
        var de=-sdf;
        var sxk=x2, syk=y;
        if (de < band) {
          var t=1-Math.max(0,de)/band, w=Math.pow(t,3);
          var spx=Math.min(Math.max(x2,r),LW-r), spy=LH/2;
          var dx=spx-x2, dy=spy-y; var len=Math.hypot(dx,dy)||1; dx/=len; dy/=len;
          var shift=w*strength;
          sxk=x2+dx*shift; syk=y+dy*shift;
          if (sxk<0)sxk=0; if(syk<0)syk=0; if(sxk>LW-1)sxk=LW-1; if(syk>LH-1)syk=LH-1;
        }
        var si=((syk|0)*LW+(sxk|0))*4;
        o[idx]  = src[si]*0.8 + 51;
        o[idx+1]= src[si+1]*0.8 + 51;
        o[idx+2]= src[si+2]*0.8 + 51;
        o[idx+3]= 255;
      }
    }
    ctx.putImageData(out, 0, 0);
    ctx.save();
    ctx.globalCompositeOperation = 'screen';
    var a = params.light/100 * 0.9;
    var lg = ctx.createLinearGradient(0, 0, LW, LH);
    lg.addColorStop(0, 'rgba(255,255,255,' + a + ')');
    lg.addColorStop(0.28, 'rgba(255,255,255,' + (a*0.35) + ')');
    lg.addColorStop(0.55, 'rgba(255,255,255,0)');
    lg.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.strokeStyle = lg; ctx.lineWidth = Math.max(1.5, 2*dpr);
    rr(ctx, 0.5, 0.5, LW-1, LH-1, r); ctx.stroke();
    var rg = ctx.createRadialGradient(LW*0.22, LH*0.10, 0, LW*0.22, LH*0.10, LW*0.46);
    rg.addColorStop(0, 'rgba(255,255,255,' + (a*0.30) + ')');
    rg.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = rg; rr(ctx, 0, 0, LW, LH, r); ctx.fill();
    ctx.restore();
    ctx.save();
    ctx.globalCompositeOperation = 'source-atop';
    var dg = ctx.createLinearGradient(LW, LH, LW*0.30, LH*0.15);
    dg.addColorStop(0, 'rgba(0,0,0,0.22)'); dg.addColorStop(0.6, 'rgba(0,0,0,0)');
    ctx.fillStyle = dg; ctx.fillRect(0, 0, LW, LH);
    ctx.restore();
  }

  function render() {
    var sr = scene.getBoundingClientRect();
    drawScene(sr.width, sr.height);
    drawLens();
  }
  var pending = 0;
  function schedule() { clearTimeout(pending); pending = setTimeout(function(){ if (visible) render(); }, 120); }

  window.__lg = { params: params, render: render, set: function(k,v){ params[k]=parseFloat(v)||0; render(); } };

  addEventListener('message', function (e) {
    var d = e.data || {};
    if (d.type === 'pcl:theme') { /* 固定深色，忽略主题 */ }
    if (d.type === 'pcl:vars' && d.values) {
      var vals = d.values;
      for (var k in vals) {
        var v = vals[k];
        if (k in params) { params[k] = parseFloat(v) || 0; }
        else {
          var els = document.querySelectorAll('[data-bind="' + k + '"]');
          for (var i=0;i<els.length;i++) els[i].textContent = v;
        }
      }
      schedule();
    }
  });
  try { parent.postMessage({ type: 'pcl:ready' }, '*'); } catch (e) {}

  var io = ('IntersectionObserver' in window) ? new IntersectionObserver(function (ents) {
    ents.forEach(function (en) { visible = en.isIntersecting; if (visible) render(); });
  }, { rootMargin: '200px' }) : null;
  if (io) { io.observe(stage); } else { visible = true; }
  addEventListener('resize', schedule);
  requestAnimationFrame(function(){ setTimeout(render, 40); });
}
window.initCapsule = initCapsule;
(function () { function boot() { document.querySelectorAll('.lg-stage').forEach(function (s) { initCapsule(s); }); } if (document.readyState !== 'loading') boot(); else document.addEventListener('DOMContentLoaded', boot); })();