<template>
  <nav class="top-nav" aria-label="顶部导航">
    <div class="nav-container">
      <a class="nav-logo" href="#hero">2026年具身智能创客大赛</a>
      <div class="nav-links">
        <a href="#hero">首页</a>
        <a href="#intro">赛事简介</a>
        <a href="#tracks">赛道介绍</a>
        <a href="#timeline">赛程安排</a>
        <a href="#awards">奖项设置</a>
        <a href="#register">报名入口</a>
        <a href="#download">下载文件</a>
      </div>
      <div class="nav-countdown" aria-label="报名倒计时">
        <span>距截止</span>
        <strong>{{ months }}</strong><span>月</span>
        <strong>{{ days }}</strong><span>日</span>
        <strong>{{ hours }}</strong><span>时</span>
        <strong>{{ minutes }}</strong><span>分</span>
      </div>
    </div>
  </nav>
</template>

<script setup>
import { useCountdown } from '../composables/useCountdown.js'

const { months, days, hours, minutes } = useCountdown()
</script>

<style scoped>
.top-nav {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  z-index: 1000;
  background: rgba(8, 10, 16, 0.78);
  border-bottom: 1px solid var(--border);
  backdrop-filter: blur(14px);
}

.nav-container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 14px 24px;
  display: grid;
  grid-template-columns: 1fr auto 1fr;
  align-items: center;
  gap: 20px;
}

.nav-logo {
  justify-self: start;
  color: var(--text);
  text-decoration: none;
  font-size: 1rem;
  font-weight: 800;
  letter-spacing: 0.04em;
  white-space: nowrap;
}

.nav-links {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 22px;
  justify-self: center;
}

.nav-links a {
  color: var(--text-dim);
  text-decoration: none;
  font-size: 0.9rem;
  transition: color 0.3s var(--transition);
  white-space: nowrap;
}

.nav-links a:hover {
  color: var(--accent);
}

.nav-countdown {
  justify-self: end;
  display: flex;
  align-items: center;
  gap: 4px;
  color: var(--text-muted);
  font-size: 0.78rem;
  white-space: nowrap;
}

.nav-countdown strong {
  color: var(--accent);
  font-size: 0.9rem;
  font-variant-numeric: tabular-nums;
}

@media (max-width: 900px) {
  .nav-container { justify-content: center; }
  .nav-links { display: none; }
}

@media (max-width: 480px) {
  .nav-countdown { display: none; }
}
</style>
