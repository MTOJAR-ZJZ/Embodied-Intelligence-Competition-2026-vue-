---
name: architecture
description: 组件关系和架构说明
metadata:
  type: project
  scope: shareable
  status: active
---

# 架构说明

## 组件树

```
App.vue（根组件）
├── NavBar.vue          ← 顶部导航 + 倒计时
├── HeroSection.vue     ← 英雄区（标题、倒计时、视差背景）
├── IntroSection.vue    ← 赛事简介（统计卡片 + 目标卡片）
├── TracksSection.vue   ← 赛道介绍（智能体应用 + 硬核运控）
├── SupportSection.vue  ← 参赛支持（6个支持点，v-for 渲染）
├── TimelineSection.vue ← 赛事时间轴（6个节点，v-for 渲染）
├── AwardsSection.vue   ← 奖项设置（金/银/铜 + 单项奖）
├── JudgingSection.vue  ← 评审维度（进度条）
├── RegisterSection.vue ← 报名入口（静态展示）
├── FaqSection.vue      ← 常见问题（手风琴折叠，响应式 activeIndex）
├── DownloadSection.vue ← 下载中心（二维码 + 下载链接）
└── FooterSection.vue   ← 页脚（联系方式、主办方、二维码）
```

## Composables

| Composable | 作用 | 使用方 |
|-----------|------|--------|
| `useCountdown` | 倒计时（截止 2026-07-30） | NavBar + HeroSection |
| `useScrollReveal` | IntersectionObserver 滚动渐入 | App.vue（全局） |
| `useParallax` | 滚动视差 | HeroSection |

## 数据流
- 单向 Props 从上到下
- 无跨组件状态管理库
- composable 通过 Vue 的 `onMounted`/`onUnmounted` 管理生命周期
- 静态数据在组件内定义（v-for 渲染）
