import { useState } from 'react';
import './styles.css';

export default function MenuDropdown() {
  const [open, setOpen] = useState(false);
  const items = ['新建文件', '导入…', '设置'];
  return (
    <div className="demo-anchor">
      <button className="demo-trigger" type="button" onClick={() => setOpen((v) => !v)}>打开菜单</button>
      <div className="t-dropdown" data-state={open ? 'open' : 'closed'} style={{ '--dropdown-origin': 'top center' }}>
        <div className="demo-menu">
          {items.map((t) => <a key={t} href="#" onClick={(e) => e.preventDefault()}>{t}</a>)}
        </div>
      </div>
    </div>
  );
}
