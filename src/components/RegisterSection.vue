<template>
  <section class="section" id="register">
    <div class="container">
      <div class="section-header reveal">
        <span class="section-tag">Register</span>
        <h2 class="section-title">报名入口</h2>
        <p class="section-subtitle">报名截止：<strong>2026年7月30日</strong></p>
        <p class="register-notice" style="font-size:1.2rem">📧 请将报名信息表以及参赛方案书发送至下方邮箱，方视为报名成功。</p>
        <p class="register-notice">大赛报名邮箱： chenhongliang@cmhi.chinamobile.com</p>
      </div>
      <div class="register-form reveal delay-1">
        <div class="register-note" style="margin-top:0">
          <p>入围结果将在 <strong>8月1日</strong> 以邮件形式通知。</p>
          <p><a href="#download" class="link-accent">下载方案书模板 &rarr;</a></p>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.register-notice {
  color: #e74c3c;
  font-size: 0.9rem;
  font-weight: 600;
  text-align: center;
  margin-top: -8px;
  margin-bottom: 20px;
}
.register-form {
  max-width: 640px;
  margin: 0 auto;
}

.register-note {
  padding: 20px;
  background: var(--accent-dim);
  border: 1px solid rgba(0, 184, 255, 0.15);
  border-radius: 12px;
  text-align: center;
}

.register-note p {
  font-size: 0.85rem;
  color: var(--text-dim);
}

.register-note strong { color: var(--text); }

.link-accent {
  color: var(--accent);
  text-decoration: none;
  font-weight: 600;
  transition: color 0.3s;
}
.link-accent:hover { color: #fff; }
</style>
