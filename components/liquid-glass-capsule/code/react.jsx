import { useEffect, useRef } from 'react';
import './styles.css';
import './capsule-engine.js'; // 复制 demo/capsule-engine.js 到同目录（挂载 window.initCapsule）
export default function LiquidGlassCapsule() {
  const ref = useRef(null);
  useEffect(() => { window.initCapsule && window.initCapsule(ref.current); }, []);
  return (
    <div className="lg-stage" ref={ref}>

        <canvas className="lg-scene-canvas" id="scene"></canvas>
        <div className="lg-capsule">
          <canvas className="lg-lens" id="lens"></canvas>
          <div className="lg-copy">
            <span className="lg-eyebrow">LIQUID GLASS</span>
            <span className="lg-label" data-bind="text">Liquid Glass</span>
            <span className="lg-cap" data-bind="caption">Refraction · Depth · No Blur</span>
          </div>
        </div>
    </div>
  );
}
