<template>
  <section class="section" id="download">
    <div class="container">
      <div class="section-header reveal">
        <span class="section-tag">Downloads</span>
        <h2 class="section-title">下载文件</h2>
        <p class="section-subtitle">（或扫描二维码下载）</p>
      </div>
      <div class="download-grid reveal delay-1">
        <a
          v-for="item in downloads"
          :key="item.label"
          :href="item.url"
          class="download-item"
          :target="item.external ? '_blank' : '_self'"
        >
          <div class="download-icon" v-html="fileIcon"></div>
          <span>{{ item.label }}</span>
        </a>
        <div class="download-qr">
          <span class="download-qr-label">移动云盘下载链接</span>
          <img src="/assets/images/下载链接.png" alt="移动云盘下载二维码" class="download-qr-img">
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
const fileIcon = '<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"/><polyline points="14 2 14 8 20 8"/><path d="M12 18v-6"/><path d="M9 15l3-3 3 3"/></svg>'

const downloadURL = 'https://yun.139.com/shareweb/#/w/i/2v3EKoYkyBFi3'

const downloads = [
  { label: '创意方案书模板（Word）', url: downloadURL, external: false },
  { label: '赛事章程完整版（PDF）', url: downloadURL, external: true },
  { label: '技术文档包（SDK/接口文档）', url: downloadURL, external: false },
  { label: '评审标准表（PDF）', url: downloadURL, external: false },
]
</script>

<style scoped>
.download-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(240px, 1fr));
  gap: 16px;
}

.download-item {
  display: flex;
  align-items: center;
  gap: 14px;
  padding: 20px 24px;
  background: var(--bg-card);
  border: 1px solid var(--border);
  border-radius: 12px;
  text-decoration: none;
  color: var(--text);
  transition: all 0.3s var(--transition);
}
.download-item:hover {
  border-color: var(--accent-dim);
  background: var(--bg-card-hover);
  transform: translateY(-2px);
}

.download-icon {
  width: 44px;
  height: 44px;
  background: var(--accent-dim);
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--accent);
  flex-shrink: 0;
}

.download-item span {
  font-size: 0.88rem;
  font-weight: 500;
}

.download-qr {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 10px;
  grid-column: 1 / -1;
  justify-self: center;
  padding-top: 10px;
}

.download-qr-label {
  font-size: 0.8rem;
  color: var(--text-muted);
}

.download-qr-img {
  width: 160px;
  height: 160px;
  border-radius: 8px;
  object-fit: cover;
  border: 1px solid var(--border);
}

.download-qr-img:hover {
  transform: scale(1.05);
  transition: transform 0.3s var(--transition);
}
</style>
