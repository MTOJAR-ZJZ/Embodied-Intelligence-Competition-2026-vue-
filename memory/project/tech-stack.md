---
name: tech-stack
description: 技术栈及选型理由
metadata:
  type: project
  scope: shareable
  status: active
---

# 技术栈

| 层级 | 技术 | 版本 |
|------|------|------|
| 框架 | Vue 3 (Composition API) | ^3.4.0 |
| 构建工具 | Vite | ^5.4.0 |
| 包管理器 | npm | 11.13.0 |
| 运行时 | Node.js | v24.16.0 |
| 样式方案 | CSS 变量 + scoped style | — |
| 状态管理 | 无（Props 足够） | — |

## 选型理由
- **Vue 3 Composition API**：组件逻辑可复用，比 Options API 更灵活
- **Vite**：构建速度快，开发 HMR 体验好
- **CSS 变量**：保持原版暗色主题，无须重写样式
- **无状态管理**：项目简单，Props 单向数据流即可满足
