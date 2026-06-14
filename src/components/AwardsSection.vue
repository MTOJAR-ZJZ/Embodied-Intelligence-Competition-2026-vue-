<template>
  <section class="section" id="awards">
    <div class="container">
      <div class="section-header reveal">
        <span class="section-tag">Awards</span>
        <h2 class="section-title">奖项设置</h2>
      </div>

      <!-- 赛道一奖项 -->
      <div class="awards-group reveal">
        <h3 class="awards-group-title">
          <span class="track-1-badge track-badge-small">赛道一</span>
          智能体应用
        </h3>
        <div class="awards-grid">
          <div v-for="a in track1Awards" :key="a.rank" class="award-card" :class="a.level">
            <div class="award-icon" v-html="starIcon"></div>
            <div class="award-rank">{{ a.rank }}</div>
            <div class="award-qty">{{ a.qty }}</div>
            <div class="award-prize">{{ a.prize }}</div>
            <ul class="award-perks">
              <li v-for="p in a.perks" :key="p">{{ p }}</li>
            </ul>
          </div>
        </div>
        <div class="award-special reveal">
          <div class="award-special-inner">
            <span class="special-label">单项奖</span>
            <span class="special-qty">3名</span>
            <span class="special-prize">各 5,000元</span>
            <span class="special-cats">最佳创意 / 最佳技术 / 最具家庭价值</span>
          </div>
        </div>
      </div>

      <!-- 赛道二奖项 -->
      <div class="awards-group reveal delay-1">
        <h3 class="awards-group-title">
          <span class="track-2-badge track-badge-small">赛道二</span>
          硬核运控（竞速）
        </h3>
        <div class="awards-grid">
          <div v-for="a in track2Awards" :key="a.rank" class="award-card" :class="a.level">
            <div class="award-icon" v-html="boltIcon"></div>
            <div class="award-rank">{{ a.rank }}</div>
            <div class="award-qty">{{ a.qty }}</div>
            <div class="award-prize">{{ a.prize }}</div>
            <ul class="award-perks">
              <li v-for="p in a.perks" :key="p">{{ p }}</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
const starIcon = '<svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>'
const boltIcon = '<svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/></svg>'

const track1Awards = [
  { level: 'gold', rank: '一等奖', qty: '1名', prize: '5万元', perks: ['证书', '蓝思/移动实习直通卡', '基金对接'] },
  { level: 'silver', rank: '二等奖', qty: '前20%', prize: '1.5万元', perks: ['证书', '优先蓝思/移动实习', '基金对接'] },
  { level: 'bronze', rank: '三等奖', qty: '前40%', prize: '1万元', perks: ['证书', '优先蓝思/移动实习'] },
]

const track2Awards = [
  { level: 'gold', rank: '一等奖', qty: '1名', prize: '10万元', perks: ['证书', '蓝思/移动实习直通卡', '基金对接'] },
  { level: 'silver', rank: '二等奖', qty: '前20%', prize: '3万元', perks: ['证书', '优先蓝思/移动实习', '基金对接'] },
  { level: 'bronze', rank: '三等奖', qty: '前40%', prize: '1.5万元', perks: ['证书', '优先蓝思/移动实习'] },
]
</script>

<style scoped>
.awards-group {
  margin-bottom: 60px;
}
.awards-group:last-child { margin-bottom: 0; }

.awards-group-title {
  display: flex;
  align-items: center;
  gap: 12px;
  font-size: 1.2rem;
  font-weight: 700;
  margin-bottom: 28px;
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

.awards-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 20px;
}

.award-card {
  background: var(--bg-card);
  border: 1px solid var(--border);
  border-radius: var(--radius-lg);
  padding: 32px 24px;
  text-align: center;
  transition: all 0.3s var(--transition);
  position: relative;
  overflow: hidden;
}
.award-card.gold { --card-accent: var(--gold); }
.award-card.silver { --card-accent: var(--silver); }
.award-card.bronze { --card-accent: var(--bronze); }

.award-card::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 3px;
  background: var(--card-accent);
  opacity: 0.3;
}

.award-card :deep(.award-icon) {
  color: var(--card-accent);
  margin-bottom: 12px;
}

.award-rank {
  font-size: 0.85rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.1em;
  color: var(--card-accent);
  margin-bottom: 8px;
}

.award-qty {
  font-size: 0.78rem;
  color: var(--text-muted);
  margin-bottom: 12px;
}

.award-prize {
  font-size: 1.8rem;
  font-weight: 800;
  color: #fff;
  margin-bottom: 16px;
}

.award-perks {
  list-style: none;
}
.award-perks li {
  font-size: 0.82rem;
  color: var(--text-dim);
  padding: 4px 0;
  border-bottom: 1px solid var(--border);
}
.award-perks li:last-child { border-bottom: none; }

.award-special {
  margin-top: 20px;
}

.award-special-inner {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 16px;
  flex-wrap: wrap;
  background: var(--bg-card);
  border: 1px solid var(--border);
  border-radius: var(--radius);
  padding: 20px 32px;
}

.special-label {
  font-size: 0.8rem;
  font-weight: 700;
  color: var(--gold);
  background: var(--gold-dim);
  padding: 4px 12px;
  border-radius: 100px;
}

.special-qty {
  font-size: 0.9rem;
  color: var(--text);
}

.special-prize {
  font-size: 1.2rem;
  font-weight: 700;
  color: #fff;
}

.special-cats {
  font-size: 0.82rem;
  color: var(--text-dim);
}
</style>
