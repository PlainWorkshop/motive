# 我的组件库

个人开发专用的 UI 组件库，基于 [Transitions.dev](https://transitions.dev/) 开源项目。

## 功能特点

- **精选组件**：收录常用的 UI 过渡动画组件
- **完整代码**：提供 CSS 和 HTML 代码，可直接复制使用
- **AI Prompt**：每个组件附带结构化的 AI Agent Prompt 模板
- **开源免费**：所有组件均为开源免费版本

## 快速开始

在浏览器中打开 `index.html` 即可使用。

## 项目结构

```
my-component-library/
├── index.html              # 主页面
├── components/
│   └── data.js            # 组件数据
├── assets/
│   └── main.js            # 主逻辑
├── prompts/               # 预留：独立 prompt 文件
└── README.md
```

## 使用方式

### 1. 浏览组件

在主页面查看所有可用组件的展示和说明。

### 2. 复制代码

点击"查看代码"按钮，复制 CSS 和 HTML 到你的项目。

### 3. 使用 AI Prompt

点击"AI Prompt"按钮，复制 prompt 给 Claude、Cursor 等 AI 工具，让它们帮你生成组件。

## 当前组件列表

- **通知徽章**：对角线滑入 + 弹性弹出效果
- **成功勾选**：淡入 + 旋转 + 模糊 + Y轴弹跳 + SVG路径绘制
- **卡片尺寸调整**：平滑的宽高过渡动画
- **模态框开关**：缩放 + 淡入淡出
- **下拉菜单**：原点感知的缩放动画
- **错误抖动**：输入验证失败的抖动反馈

## 添加新组件

编辑 `components/data.js`，添加新的组件对象：

```javascript
{
  id: 'your-component',
  name: '组件名称',
  description: '组件描述',
  category: 'feedback',
  css: `/* CSS 代码 */`,
  html: `<!-- HTML 代码 -->`,
  prompt: `AI Prompt 内容`
}
```

## 技术栈

- 纯 HTML/CSS/JavaScript
- 无框架依赖
- CSS Custom Properties（设计 Token）
- 响应式设计
- 深色模式支持

## 许可

基于 Transitions.dev 开源项目，仅供个人学习和开发使用。

原项目许可：可用于个人和商业项目，但不得重新分发组件库本身。

## 致谢

感谢 [Transitions.dev](https://transitions.dev/) 项目提供的优质组件。
