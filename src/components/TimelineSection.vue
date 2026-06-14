<template>
  <section class="section section-dark" id="timeline">
    <div class="container">
      <div class="section-header reveal">
        <span class="section-tag">Timeline</span>
        <h2 class="section-title">赛事时间轴</h2>
      </div>
      <div class="timeline reveal delay-1">
        <div class="timeline-line"></div>
        <div class="timeline-item" v-for="(item, index) in timeline" :key="index">
          <div class="timeline-dot"></div>
          <div class="timeline-content">
            <span class="timeline-date">{{ item.date }}</span>
            <h4>{{ item.title }}</h4>
            <p>{{ item.desc }}</p>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
const timeline = [
  { date: '6月', title: '开放报名', desc: '赛事启动，团队报名通道开启' },
  { date: '7月30日', title: '报名截止', desc: '方案书提交截止，入围评选' },
  { date: '8月1日', title: '入围公布', desc: '公布入围团队名单' },
  { date: '8月初', title: '集中培训', desc: '基础培训 + 安全培训 + 平台熟悉' },
  { date: '8-11月', title: '开发阶段', desc: '团队自主开发 + 工程师支持' },
  { date: '11月底', title: '总决赛', desc: '线下总决赛，巅峰对决' },
]
</script>

<style scoped>
.timeline {
  position: relative;
  max-width: 700px;
  margin: 0 auto;
  padding: 20px 0;
}

.timeline-line {
  position: absolute;
  left: 24px;
  top: 0;
  bottom: 0;
  width: 2px;
  background: linear-gradient(180deg, var(--accent), var(--accent-dim), transparent);
}

.timeline-item {
  position: relative;
  padding: 0 0 40px 68px;
}
.timeline-item:last-child { padding-bottom: 0; }

.timeline-dot {
  position: absolute;
  left: 16px;
  top: 4px;
  width: 18px;
  height: 18px;
  border-radius: 50%;
  background: var(--bg-primary);
  border: 3px solid var(--accent);
  z-index: 2;
}

.timeline-content {
  background: var(--bg-card);
  border: 1px solid var(--border);
  border-radius: var(--radius);
  padding: 20px 24px;
  transition: border-color 0.3s;
}
.timeline-item:hover .timeline-content {
  border-color: var(--accent-dim);
}

.timeline-date {
  display: inline-block;
  font-size: 0.75rem;
  font-weight: 700;
  color: var(--accent);
  background: var(--accent-dim);
  padding: 3px 10px;
  border-radius: 6px;
  margin-bottom: 8px;
}

.timeline-content h4 {
  font-size: 1rem;
  font-weight: 700;
  margin-bottom: 4px;
}

.timeline-content p {
  font-size: 0.85rem;
  color: var(--text-dim);
}
</style>
