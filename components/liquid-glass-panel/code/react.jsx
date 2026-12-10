import './styles.css';
export default function LiquidGlassPanel() {
  return (
    <div className="glass-scene">

        <span className="glass-orb glass-orb--a"></span>
        <span className="glass-orb glass-orb--b"></span>
        <span className="glass-word">GLASS</span>

        <section className="glass-panel" data-vars-root="true">
          <span className="gl-eyebrow">Liquid Glass</span>
          <h2 className="gl-title" data-bind="title">液态玻璃</h2>
          <p className="gl-sub" data-bind="subtitle">Backdrop blur · 边缘高光 · 分层阴影</p>
          <div className="gl-actions">
            <button className="gl-btn gl-btn--primary" type="button">主要操作</button>
            <button className="gl-btn" type="button">次要</button>
          </div>
        </section>
    </div>
  );
}
