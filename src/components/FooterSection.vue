<template>
  <footer class="footer" id="contact">
    <div class="container">
      <div class="footer-grid">
        <div class="footer-brand">
          <h3>2026具身智能高校创客大赛</h3>
          <p>让创新改变未来</p>
        </div>
        <div class="footer-info">
          <div class="footer-item">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>
            <span>chenhongliang@cmhi.chinamobile.com</span>
          </div>
          <div class="footer-item">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72 12.84 12.84 0 00.7 2.81 2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45 12.84 12.84 0 002.81.7A2 2 0 0122 16.92z"/></svg>
            <span>赛事咨询热线：18867120866 陈老师</span>
          </div>
          <div class="footer-item">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/><circle cx="12" cy="10" r="3"/></svg>
            <span>湖南具身智能创新中心</span>
          </div>
        </div>
      </div>
      <div class="footer-mid">
        <div class="footer-logos">
          <span class="footer-logo-item">湖南移动</span>
          <span class="footer-logo-sep">&times;</span>
          <span class="footer-logo-item">蓝思科技</span>
          <span class="footer-logo-sep">&times;</span>
          <span class="footer-logo-item">中移杭研</span>
        </div>
        <div class="footer-qr">
          <span class="footer-qr-label">扫码关注公众号 / 视频号</span>
          <img src="/assets/images/Qcode.png" alt="微信公众号/视频号二维码" class="footer-qr-img">
        </div>
      </div>
      <div class="footer-bottom">
        <p>&copy; 2026 湖南移动-蓝思科技-中移杭研 联合主办</p>
        <div class="footer-links">
          <a href="#">隐私政策</a>
          <a href="#">友情链接</a>
        </div>
      </div>
    </div>
  </footer>
</template>

<style scoped>
.footer {
  background: var(--bg-secondary);
  border-top: 1px solid var(--border);
  padding: 60px 0 30px;
}

.footer-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 40px;
  margin-bottom: 40px;
}

.footer-brand h3 {
  font-size: 1.1rem;
  font-weight: 700;
  margin-bottom: 8px;
}

.footer-brand p {
  font-size: 0.88rem;
  color: var(--text-dim);
}

.footer-info {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.footer-item {
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: 0.88rem;
  color: var(--text-dim);
}
.footer-item svg { flex-shrink: 0; color: var(--accent); }

.footer-mid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 40px;
  padding: 30px 0;
  border-top: 1px solid var(--border);
  border-bottom: 1px solid var(--border);
  margin-bottom: 30px;
}

.footer-logos {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 14px;
}

.footer-logo-item {
  font-size: 0.85rem;
  font-weight: 600;
  color: var(--text);
  padding: 6px 16px;
  background: var(--bg-card);
  border: 1px solid var(--border);
  border-radius: 8px;
}

.footer-logo-sep {
  color: var(--text-muted);
  font-size: 0.85rem;
}

.footer-qr {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 10px;
}

.footer-qr-label {
  font-size: 0.8rem;
  color: var(--text-muted);
}

.footer-qr-img {
  width: 120px;
  height: 120px;
  border-radius: 8px;
  object-fit: cover;
  border: 1px solid var(--border);
  transition: transform 0.3s var(--transition);
}

.footer-qr-img:hover {
  transform: scale(1.05);
}

.footer-bottom {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding-top: 30px;
  border-top: 1px solid var(--border);
  font-size: 0.8rem;
  color: var(--text-muted);
}

.footer-links {
  display: flex;
  gap: 20px;
}

.footer-links a {
  color: var(--text-muted);
  text-decoration: none;
  transition: color 0.3s;
}
.footer-links a:hover { color: var(--text); }
</style>
