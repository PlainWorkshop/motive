import { useEffect, useRef } from 'react';
import './styles.css';
import './glass-tile.js'; // 复制 demo/glass-tile.js 到同目录（挂载 window.initGlassTile）
export default function LiquidGlassFrost() {
  const ref = useRef(null);
  useEffect(() => { window.initGlassTile && window.initGlassTile(ref.current); }, []);
  return (
    <section className="gt-stage" data-look="frost" ref={ref}>

        <canvas className="gt-canvas" id="scene"></canvas>
        <canvas className="gt-tile" id="tile"></canvas>
        <nav className="gt-nav"><span className="word">KALLA</span><span className="links"><span>Saunas</span><span>Stay</span><span>Gift cards</span></span><span className="btn">Book a session</span></nav>
        <div className="gt-captions"><span>Open daily, 7–22</span><span>Lofoten, Norway</span></div>
    </section>
  );
}
