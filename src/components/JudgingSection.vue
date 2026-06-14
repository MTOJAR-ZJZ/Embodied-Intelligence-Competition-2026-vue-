<template>
  <section class="section section-dark" id="judging">
    <div class="container">
      <div class="section-header reveal">
        <span class="section-tag">Criteria</span>
        <h2 class="section-title">评审维度</h2>
      </div>
      <div class="judging-grid reveal">
        <div class="judging-card">
          <h3><span class="track-1-badge track-badge-small">赛道一</span> 智能体应用</h3>
          <div class="judging-bars">
            <div class="judging-bar-item" v-for="item in track1Criteria" :key="item.label">
              <div class="bar-label"><span>{{ item.label }}</span><span>{{ item.pct }}</span></div>
              <div class="bar-track"><div class="bar-fill" :style="{ '--w': item.pct }"></div></div>
            </div>
          </div>
        </div>
        <div class="judging-card">
          <h3><span class="track-2-badge track-badge-small">赛道二</span> 硬核运控</h3>
          <div class="judging-bars">
            <div class="judging-bar-item" v-for="item in track2Criteria" :key="item.label">
              <div class="bar-label"><span>{{ item.label }}</span><span>{{ item.pct }}</span></div>
              <div class="bar-track"><div class="bar-fill" :style="{ '--w': item.pct }"></div></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
const track1Criteria = [
  { label: '用户接受度', pct: '30%' },
  { label: '创新性', pct: '30%' },
  { label: '技术稳定性', pct: '30%' },
  { label: '市场潜力', pct: '10%' },
]

const track2Criteria = [
  { label: '赛道完成度', pct: '30%' },
  { label: '过程稳定度', pct: '25%' },
  { label: '运动流畅性', pct: '25%' },
  { label: '完赛用时', pct: '20%' },
]
</script>

<style scoped>
.judging-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 28px;
}

.judging-card {
  background: var(--bg-card);
  border: 1px solid var(--border);
  border-radius: var(--radius);
  padding: 32px;
}

.judging-card h3 {
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: 1rem;
  font-weight: 700;
  margin-bottom: 24px;
}

.track-badge-small {
  font-size: 0.65rem;
  font-weight: 700;
  padding: 3px 10px;
  border-radius: 100px;
  letter-spacing: 0.05em;
}
.track-1-badge { background: rgba(0, 184, 255, 0.15); color: var(--accent); }
.track-2-badge { background: rgba(240, 180, 41, 0.15); color: var(--gold); }

.judging-bars {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.bar-label {
  display: flex;
  justify-content: space-between;
  font-size: 0.85rem;
  color: var(--text-dim);
  margin-bottom: 6px;
}

.bar-track {
  height: 8px;
  background: rgba(255,255,255,0.06);
  border-radius: 100px;
  overflow: hidden;
}

.bar-fill {
  height: 100%;
  width: var(--w);
  background: linear-gradient(90deg, var(--accent), #33c8ff);
  border-radius: 100px;
  transition: width 1s var(--transition);
}
</style>
