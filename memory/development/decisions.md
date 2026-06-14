---
name: decisions
description: 关键开发决策记录
metadata:
  type: project
  scope: shareable
  status: active
---

# 决策记录

## 2026-06-14 项目重构

### 决策：从纯 HTML 重写为 Vue 3 + Vite
- **方案 A**：保留纯 HTML/JS — 否决，难以维护
- **方案 B**：Vue 3 + Vite — 选中，用户指定
- **方案 C**：React/Vite — 否决，用户明确指定 Vue

### 决策：不使用状态管理库
- 项目只有 12 个展示型组件，无复杂数据交互
- Props 单向数据流足够用
- 无需引入 Pinia 增加体积

### 决策：保留原版 CSS 变量体系
- 原版暗色主题设计完整，无需重写
- 直接提取为全局 `main.css`，组件使用 scoped style
- 不使用 Tailwind/UnoCSS，避免全部重写样式

### 决策：12 个 Section 组件 + 3 个 composable
- 每个页面区块独立组件，职责清晰
- 可复用的逻辑（倒计时、滚动动画、视差）抽离为 composable

### 被否方案
- **表单组件封装**：原版表单是静态展示，无实际提交逻辑，保留静态即可
- **抽离 JSON 数据文件**：静态数据量小，组件内定义更直观
