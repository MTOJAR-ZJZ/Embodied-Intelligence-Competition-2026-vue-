<template>
  <section class="hero" id="hero">
    <div class="hero-bg" :style="{ transform: `translateY(${scrollY * 0.2}px)` }"></div>
    <div class="container hero-content">
      <div class="hero-badge animate-fade-in">湖南移动 &times; 蓝思科技 &times; 中移杭研</div>
      <h1 class="hero-title animate-slide-up">
        2026具身智能<br>
        <span class="text-accent">高校创客大赛</span>
      </h1>
      <p class="hero-subtitle animate-slide-up delay-1">让你的机器狗活起来</p>
      <div class="hero-countdown animate-fade-in delay-2" id="countdown">
        <p class="hero-subtitle animate-slide-up delay-1">报名截止日期：2026年7月30日</p>
        <div class="countdown-grid">
          <div class="countdown-item">
            <span class="countdown-num">{{ months }}</span>
            <span class="countdown-text">月</span>
          </div>
          <span class="countdown-sep">:</span>
          <div class="countdown-item">
            <span class="countdown-num">{{ days }}</span>
            <span class="countdown-text">日</span>
          </div>
          <span class="countdown-sep">:</span>
          <div class="countdown-item">
            <span class="countdown-num">{{ hours }}</span>
            <span class="countdown-text">时</span>
          </div>
          <span class="countdown-sep">:</span>
          <div class="countdown-item">
            <span class="countdown-num">{{ minutes }}</span>
            <span class="countdown-text">分</span>
          </div>
        </div>
      </div>
      <div class="hero-ctas animate-fade-in delay-3">
        <a href="#register" class="btn btn-primary">立即报名</a>
        <a href="#download" class="btn btn-outline">下载方案书模板</a>
      </div>
    </div>
    <div class="scroll-indicator" aria-hidden="true">
      <span></span>
    </div>
  </section>
</template>

<script setup>
import { useCountdown } from '../composables/useCountdown.js'
import { useParallax } from '../composables/useParallax.js'

const { months, days, hours, minutes } = useCountdown()
const { scrollY } = useParallax()
</script>

<style scoped>
.hero {
  min-height: 100dvh;
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
  overflow: hidden;
}

.hero-bg {
  position: absolute;
  inset: 0;
  background:
    radial-gradient(ellipse 80% 60% at 50% 0%, rgba(0, 184, 255, 0.08) 0%, transparent 60%),
    radial-gradient(ellipse 60% 50% at 70% 80%, rgba(0, 184, 255, 0.04) 0%, transparent 50%),
    radial-gradient(ellipse 50% 40% at 30% 70%, rgba(240, 180, 41, 0.03) 0%, transparent 50%);
}

.hero::before {
  content: '';
  position: absolute;
  inset: 0;
  background-image:
    linear-gradient(rgba(255,255,255,0.015) 1px, transparent 1px),
    linear-gradient(90deg, rgba(255,255,255,0.015) 1px, transparent 1px);
  background-size: 60px 60px;
  mask-image: radial-gradient(ellipse 70% 60% at 50% 40%, black, transparent 60%);
}

.hero-content {
  position: relative;
  z-index: 2;
  text-align: center;
  padding: 40px 24px;
}

.hero-badge {
  display: inline-block;
  font-size: 0.8rem;
  font-weight: 500;
  color: var(--accent);
  background: var(--accent-dim);
  border: 1px solid rgba(0, 184, 255, 0.2);
  padding: 8px 20px;
  border-radius: 100px;
  margin-bottom: 32px;
  letter-spacing: 0.05em;
}

.hero-title {
  font-size: clamp(2.5rem, 6vw, 4.5rem);
  font-weight: 800;
  letter-spacing: -0.04em;
  line-height: 1.1;
  margin-bottom: 20px;
}

.hero-subtitle {
  font-size: clamp(1.1rem, 2vw, 1.3rem);
  color: var(--text-dim);
  margin-bottom: 40px;
}

.hero-countdown {
  margin-bottom: 40px;
}

.countdown-grid {
  display: inline-flex;
  align-items: center;
  gap: 8px;
}

.countdown-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 4px;
}

.countdown-num {
  font-size: 2.5rem;
  font-weight: 800;
  font-variant-numeric: tabular-nums;
  color: var(--accent);
  background: rgba(0,0,0,0.3);
  border: 1px solid var(--border);
  border-radius: 12px;
  padding: 8px 16px;
  min-width: 64px;
  text-align: center;
  backdrop-filter: blur(10px);
}

.countdown-text {
  font-size: 0.7rem;
  color: var(--text-muted);
  text-transform: uppercase;
  letter-spacing: 0.1em;
}

.countdown-sep {
  font-size: 2rem;
  font-weight: 800;
  color: var(--text-muted);
  padding-bottom: 20px;
}

.hero-ctas {
  display: flex;
  gap: 16px;
  justify-content: center;
  flex-wrap: wrap;
}

.scroll-indicator {
  position: absolute;
  bottom: 40px;
  left: 50%;
  transform: translateX(-50%);
  z-index: 2;
}
.scroll-indicator span {
  display: block;
  width: 24px;
  height: 40px;
  border: 2px solid var(--text-muted);
  border-radius: 12px;
  position: relative;
}
.scroll-indicator span::after {
  content: '';
  position: absolute;
  top: 8px;
  left: 50%;
  transform: translateX(-50%);
  width: 4px;
  height: 8px;
  background: var(--accent);
  border-radius: 2px;
  animation: scrollBounce 2s infinite;
}

.animate-fade-in {
  opacity: 0;
  animation: fadeIn 0.8s var(--transition) forwards;
}
.animate-slide-up {
  opacity: 0;
  transform: translateY(40px);
  animation: slideUp 0.8s var(--transition) forwards;
}
.delay-1 { animation-delay: 0.2s; }
.delay-2 { animation-delay: 0.4s; }
.delay-3 { animation-delay: 0.6s; }

@keyframes fadeIn { to { opacity: 1; } }
@keyframes slideUp { to { opacity: 1; transform: translateY(0); } }
@keyframes scrollBounce {
  0%, 100% { transform: translateX(-50%) translateY(0); opacity: 1; }
  50% { transform: translateX(-50%) translateY(8px); opacity: 0.4; }
}
</style>
