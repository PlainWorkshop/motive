import { useState } from 'react';
import './styles.css';

export default function ModalOpenClose() {
  const [open, setOpen] = useState(false);
  return (
    <div className="modal-demo">
      <button className="demo-trigger" type="button" onClick={() => setOpen((v) => !v)}>打开 / 关闭</button>
      <div className="t-modal-overlay" data-state={open ? 'open' : 'closed'}>
        <div className="t-modal demo-modal">
          <h4>确认操作</h4>
          <p>这是缩放 + 淡入淡出的模态框。<br />点击下方按钮切换状态。</p>
        </div>
      </div>
    </div>
  );
}
