<template>
  <section class="section section-dark" id="tracks">
    <div class="container">
      <div class="section-header reveal">
        <span class="section-tag">Tracks</span>
        <h2 class="section-title">赛道介绍</h2>
      </div>

      <!-- 赛道一 -->
      <div class="track-card reveal">
        <div class="track-header">
          <div class="track-badge track-1-badge">赛道一</div>
          <h3 class="track-name">智能体应用</h3>
        </div>
        <div class="track-body">
          <div class="track-info">
            <p class="track-desc">聚焦于机器狗的智能交互与场景应用。利用大语言模型、情感识别、多模态感知等技术，让机器狗成为真正的智能伙伴。</p>
            <div class="track-tags">
              <span class="tag">大语言模型</span>
              <span class="tag">情感识别</span>
              <span class="tag">语音交互</span>
              <span class="tag">多模态感知</span>
            </div>
            <div class="track-cases">
              <h4>应用案例</h4>
              <ul>
                <li>情智关怀机器狗</li>
                <li>实景故事机</li>
                <li>自主巡逻机器狗</li>
              </ul>
            </div>
            <p class="track-audience"><strong>适合人群：</strong>AI爱好者、产品经理型、创意型选手</p>
          </div>
          <div class="track-preview preview-1">
            <img src="/assets/images/情智兼备.png" alt="赛道一智能体应用预览图" class="preview-image">
          </div>
        </div>
      </div>

      <!-- 赛道二 -->
      <div class="track-card reveal delay-1">
        <div class="track-header">
          <div class="track-badge track-2-badge">赛道二</div>
          <h3 class="track-name">硬核运控（竞速）</h3>
        </div>
        <div class="track-body">
          <div class="track-info">
            <p class="track-desc">挑战机器狗的运动极限。利用强化学习、SLAM、运动控制等技术，征服楼梯、斜坡、石子路、草地等全地形赛道。</p>
            <div class="track-tags">
              <span class="tag">强化学习</span>
              <span class="tag">SLAM</span>
              <span class="tag">运动控制</span>
              <span class="tag">仿真迁移</span>
            </div>
            <div class="track-cases">
              <h4>地形类型</h4>
              <ul>
                <li>楼梯 &middot; 斜坡</li>
                <li>石子路 &middot; 草地</li>
                <li>瓷砖 &middot; 地毯</li>
                <li>障碍区</li>
              </ul>
            </div>
            <p class="track-audience"><strong>适合人群：</strong>算法控、ROS玩家、机器人竞赛老手</p>
          </div>
          <div class="track-preview preview-1">
            <img src="/assets/images/仿生运控.png" alt="赛道二硬核运控（竞速）预览图" class="preview-image">
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.track-card {
  background: var(--bg-card);
  border: 1px solid var(--border);
  border-radius: var(--radius-lg);
  padding: 40px;
  margin-bottom: 28px;
  transition: border-color 0.3s var(--transition);
}
.track-card:hover { border-color: var(--accent-dim); }

.track-header {
  display: flex;
  align-items: center;
  gap: 16px;
  margin-bottom: 28px;
}

.track-badge {
  font-size: 0.7rem;
  font-weight: 700;
  padding: 4px 12px;
  border-radius: 100px;
  letter-spacing: 0.05em;
}
.track-1-badge { background: rgba(0, 184, 255, 0.15); color: var(--accent); }
.track-2-badge { background: rgba(240, 180, 41, 0.15); color: var(--gold); }

.track-name {
  font-size: 1.5rem;
  font-weight: 700;
}

.track-body {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 40px;
  align-items: center;
}

.track-desc {
  color: var(--text-dim);
  line-height: 1.7;
  margin-bottom: 20px;
}

.track-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 20px;
}

.tag {
  font-size: 0.78rem;
  padding: 6px 14px;
  border-radius: 100px;
  background: rgba(255,255,255,0.04);
  border: 1px solid var(--border);
  color: var(--text-dim);
}

.track-cases {
  margin-bottom: 16px;
}
.track-cases h4 {
  font-size: 0.85rem;
  font-weight: 600;
  color: var(--text-muted);
  margin-bottom: 8px;
}
.track-cases ul {
  list-style: none;
  display: flex;
  flex-wrap: wrap;
  gap: 6px 16px;
}
.track-cases li {
  font-size: 0.9rem;
  color: var(--text);
  position: relative;
  padding-left: 16px;
}
.track-cases li::before {
  content: '';
  position: absolute;
  left: 0;
  top: 50%;
  transform: translateY(-50%);
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: var(--accent);
}

.track-audience {
  font-size: 0.85rem;
  color: var(--text-dim);
}
.track-audience strong { color: var(--text); }

.track-preview {
  position: relative;
  height: 240px;
  border-radius: var(--radius);
  overflow: hidden;
  background: rgba(0,0,0,0.3);
  border: 1px solid var(--border);
}

.preview-1 {
  background: radial-gradient(circle at 50% 50%, rgba(0,184,255,0.06) 0%, transparent 60%);
}

.preview-image {
  width: 100%;
  height: 100%;
  border-radius: 8px;
  object-fit: cover;
  aspect-ratio: 21/9;
  display: block;
}
</style>
