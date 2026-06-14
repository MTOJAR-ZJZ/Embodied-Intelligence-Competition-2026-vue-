<template>
  <section class="section" id="support">
    <div class="container">
      <div class="section-header reveal">
        <span class="section-tag">Support</span>
        <h2 class="section-title">参赛支持</h2>
        <p class="section-subtitle">降低参赛门槛，让每个团队都能专注于创新</p>
      </div>
      <div class="support-grid reveal delay-1">
        <div class="support-card" v-for="item in supports" :key="item.title">
          <div class="support-icon" v-html="item.icon"></div>
          <h3>{{ item.title }}</h3>
          <p v-html="item.desc"></p>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
const supports = [
  {
    icon: '<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="2" y="2" width="20" height="8" rx="2" ry="2"/><rect x="2" y="14" width="20" height="8" rx="2" ry="2"/><path d="M6 6h.01"/><path d="M6 18h.01"/></svg>',
    title: '设备支持',
    desc: '主办方提供 <strong>40台实体机器狗</strong>，无需自备硬件'
  },
  {
    icon: '<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="12" cy="12" r="10"/><path d="M8 12l2 2 4-4"/></svg>',
    title: '仿真平台',
    desc: '中移杭研提供仿真环境，支持远程开发调试'
  },
  {
    icon: '<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"/><polyline points="14 2 14 8 20 8"/><path d="M12 18v-6"/><path d="M9 15l3-3 3 3"/></svg>',
    title: '开放能力',
    desc: '音视频流 &middot; 运动控制 &middot; 语音交互 &middot; 雷达建图 &middot; 大模型API'
  },
  {
    icon: '<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M4 19.5A2.5 2.5 0 016.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 014 19.5v-15A2.5 2.5 0 016.5 2z"/></svg>',
    title: '技术文档',
    desc: 'BOM表 &middot; SDK说明 &middot; 接口文档 &middot; URDF文件全面开放'
  },
  {
    icon: '<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>',
    title: '培训答疑',
    desc: '基础培训 + 安全培训 + 每周线上答疑 + 工程师驻场支持'
  },
  {
    icon: '<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/><circle cx="12" cy="10" r="3"/></svg>',
    title: '调试场地',
    desc: '湖南具身智能创新中心提供含全地形赛道的调试场地'
  }
]
</script>

<style scoped>
.support-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 20px;
}

.support-card {
  background: var(--bg-card);
  border: 1px solid var(--border);
  border-radius: var(--radius);
  padding: 28px;
  transition: all 0.3s var(--transition);
}
.support-card:hover {
  border-color: var(--accent-dim);
  transform: translateY(-4px);
  background: var(--bg-card-hover);
}

.support-icon {
  width: 48px;
  height: 48px;
  background: var(--accent-dim);
  border-radius: 14px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--accent);
  margin-bottom: 16px;
}

.support-card h3 {
  font-size: 1rem;
  font-weight: 700;
  margin-bottom: 8px;
}

.support-card p {
  font-size: 0.88rem;
  color: var(--text-dim);
  line-height: 1.6;
}

.support-card :deep(strong) { color: var(--accent); }
</style>
