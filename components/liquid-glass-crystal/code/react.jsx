import { useEffect, useRef } from 'react';
import './styles.css';
import './glass-tile.js'; // 复制 demo/glass-tile.js 到同目录（挂载 window.initGlassTile）
export default function LiquidGlassCrystal() {
  const ref = useRef(null);
  useEffect(() => { window.initGlassTile && window.initGlassTile(ref.current); }, []);
  return (
    <section className="gt-stage" data-look="crystal" ref={ref}>

        <canvas className="gt-canvas" id="scene"></canvas>
        <canvas className="gt-tile" id="tile"></canvas>
        <nav className="gt-nav"><span className="word">KLAR</span><span className="links"><span>Glassware</span><span>Atelier</span><span>Stockists</span></span><span className="btn">Shop</span></nav>
        <div className="gt-captions"><span>Hand-cut in Bohemia</span><span>From €140</span></div>
    </section>
  );
}
