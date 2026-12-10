# Prompt A/B 对比 · liquid-glass-panel

- 输入：同一个组件 Prompt（来自 `components/liquid-glass-panel/prompt.md` 的「完整提示词」），要求输出单文件可运行 HTML，禁止工具/文件写入。
- 模型：**Codex `gpt-6.1-terra`** vs **Claude Code `claude-opus-5-5[1M]`**（同一台机、同一 Prompt）。
- 产出：`codex.html` / `claude.html` + 对应截图 `codex.png` / `claude.png`；原始回答 `codex.md` / `claude.md`。

## 视觉评分（同一评审口径）

| 维度 | Codex | Claude |
|---|---|---|
| 玻璃质感（模糊/边缘高光/阴影） | 7.5 | 7.0 |
| 文字可读性 | 8.0 | 7.5 |
| 完成度 | 8.0 | 8.5 |
| **综合** | **8.0** | **7.5** |

## 结论

- 本次 **Codex 略胜**：层次更完整、主次按钮对比更清楚，玻璃透色更好。
- **Claude 排版/留白更干净**，但玻璃偏不透明、背景透射弱，`Learn More` 白字对比偏低。
- 两者都偏「glassmorphism」，液态折射细节都不足（这份 Prompt 本身没要求折射）——符合预期。
- 样本只有 1 个组件，**不足以给两个模型下总体结论**；要扩到 6 个组件的 Prompt 才能比较稳定。
