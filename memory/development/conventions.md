---
name: conventions
description: 编码规范和命名约定
metadata:
  type: reference
  scope: shareable
  status: active
---

# 编码规范

## 命名
| 对象 | 规范 | 示例 |
|------|------|------|
| 组件 | PascalCase | `HeroSection.vue` |
| 文件/目录 | kebab-case | `use-scroll-reveal.js` |
| 变量/函数 | camelCase | `activeIndex`, `toggle()` |
| Composables | use 前缀 | `useCountdown` |

## 组件设计
- 每个 Section 一个独立 `.vue` 文件
- 样式使用 `<style scoped>` 避免污染全局
- 静态数据用 `v-for` 在组件内渲染，不抽离 JSON
- Composables 是纯 `.js` 文件，**不要使用 `<script setup>` 标签**

## CSS
- 全局变量在 `main.css` 的 `:root` 中定义
- 图片路径使用 `/assets/xxx`（对应 `public/` 目录）
- 暗色主题，无 UI 框架

## 图片资源
- 存放于 `public/assets/images/`
- 引用方式：`/assets/images/xxx.png`
- 在 Vite 中，`public/` 目录的文件以根路径 `/` 引用
