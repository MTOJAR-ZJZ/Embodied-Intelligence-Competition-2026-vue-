<template>
  <section class="section" id="intro">
    <div class="container">
      <div class="section-header reveal">
        <span class="section-tag">About</span>
        <h2 class="section-title">赛事简介</h2>
      </div>
      <div class="intro-grid reveal delay-1">
        <div class="intro-text">
          <p class="intro-p">
            2026具身智能高校创客大赛，由湖南移动、蓝思科技与中移杭研联合主办，面向湖南省内高校，旨在通过最具前沿性的机器狗平台，激发大学生的创新潜能，推动具身智能技术从实验室走向真实场景。
          </p>
        </div>
        <div class="intro-stats">
          <div class="stat-card">
            <span class="stat-num">30-40</span>
            <span class="stat-label">参赛队伍</span>
          </div>
          <div class="stat-card">
            <span class="stat-num">&yen;10万</span>
            <span class="stat-label">最高奖金</span>
          </div>
          <div class="stat-card">
            <span class="stat-num">11月</span>
            <span class="stat-label">总决赛</span>
          </div>
          <div class="stat-card">
            <span class="stat-num">2</span>
            <span class="stat-label">大赛道</span>
          </div>
        </div>
      </div>
      <div class="intro-goals reveal delay-2">
        <div class="goal-card">
          <div class="goal-icon">
            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M12 2L2 7l10 5 10-5-10-5z"/><path d="M2 17l10 5 10-5"/><path d="M2 12l10 5 10-5"/></svg>
          </div>
          <h3>推广机器狗应用</h3>
          <p>推动具身智能机器狗在真实场景中的落地与创新</p>
        </div>
        <div class="goal-card">
          <div class="goal-icon">
            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 00-3-3.87"/><path d="M16 3.13a4 4 0 010 7.75"/></svg>
          </div>
          <h3>挖掘创新人才</h3>
          <p>发现并培育具身智能领域的下一代创新者</p>
        </div>
        <div class="goal-card">
          <div class="goal-icon">
            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="2" y="2" width="20" height="8" rx="2" ry="2"/><rect x="2" y="14" width="20" height="8" rx="2" ry="2"/><path d="M6 6h.01"/><path d="M6 18h.01"/></svg>
          </div>
          <h3>丰富应用生态</h3>
          <p>赋能开发者，共建机器狗软硬件生态</p>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.intro-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 48px;
  align-items: center;
  margin-bottom: 60px;
}

.intro-p {
  font-size: 1.05rem;
  color: var(--text-dim);
  line-height: 1.8;
  max-width: 65ch;
}

.intro-stats {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 16px;
}

.stat-card {
  background: var(--bg-card);
  border: 1px solid var(--border);
  border-radius: var(--radius);
  padding: 24px;
  text-align: center;
  transition: all 0.3s var(--transition);
}
.stat-card:hover {
  border-color: var(--accent);
  transform: translateY(-4px);
}

.stat-num {
  display: block;
  font-size: 1.8rem;
  font-weight: 800;
  color: var(--accent);
  margin-bottom: 4px;
}

.stat-label {
  font-size: 0.8rem;
  color: var(--text-muted);
}

.intro-goals {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 24px;
}

.goal-card {
  background: var(--bg-card);
  border: 1px solid var(--border);
  border-radius: var(--radius);
  padding: 32px;
  text-align: center;
  transition: all 0.3s var(--transition);
  position: relative;
  overflow: hidden;
}
.goal-card::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 3px;
  background: linear-gradient(90deg, var(--accent), transparent);
  opacity: 0;
  transition: opacity 0.3s;
}
.goal-card:hover::before { opacity: 1; }
.goal-card:hover {
  border-color: var(--accent-dim);
  transform: translateY(-4px);
}

.goal-icon {
  width: 56px;
  height: 56px;
  background: var(--accent-dim);
  border-radius: 16px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--accent);
  margin: 0 auto 16px;
}

.goal-card h3 {
  font-size: 1.1rem;
  font-weight: 700;
  margin-bottom: 8px;
}

.goal-card p {
  font-size: 0.9rem;
  color: var(--text-dim);
  line-height: 1.6;
}
</style>
