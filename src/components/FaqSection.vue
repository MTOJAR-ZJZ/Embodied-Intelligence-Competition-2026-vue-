<template>
  <section class="section section-dark" id="faq">
    <div class="container">
      <div class="section-header reveal">
        <span class="section-tag">FAQ</span>
        <h2 class="section-title">常见问题</h2>
      </div>
      <div class="faq-list reveal delay-1">
        <div
          class="faq-item"
          v-for="(faq, index) in faqs"
          :key="index"
          :class="{ active: activeIndex === index }"
        >
          <div
            class="faq-question"
            role="button"
            tabindex="0"
            @click="toggle(index)"
            @keydown.enter.prevent="toggle(index)"
            @keydown.space.prevent="toggle(index)"
          >
            <span>{{ faq.q }}</span>
            <svg class="faq-arrow" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="6 9 12 15 18 9"/></svg>
          </div>
          <div class="faq-answer" :style="{ maxHeight: activeIndex === index ? answerHeight + 'px' : '0' }">
            <p>{{ faq.a }}</p>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref, computed } from 'vue'

const activeIndex = ref(null)

const faqs = [
  { q: '必须会写代码才能参加吗？', a: '赛道一（智能体应用）偏创意方向，门槛较低，适合跨专业团队；赛道二（硬核运控）则建议具备一定编程基础。欢迎各专业同学组队互补！' },
  { q: '需要自己购买机器狗吗？', a: '不需要！主办方提供40台实体机器狗供参赛团队在指定场地使用。同时中移杭研提供仿真平台，支持远程开发和调试。' },
  { q: '非计算机专业可以参加吗？', a: '完全可以！我们鼓励跨专业组队，融合人工智能、机械、设计、产品等多学科背景。赛道一尤其欢迎创意型选手参与。' },
  { q: '一个人参赛还是组队？', a: '建议2-5人组队参赛，鼓励多学科背景互补，提升作品的完整度和创新性。' },
  { q: '机器狗可以带走吗？', a: '机器狗统一在指定调试场地使用和管理，不可带走。我们提供充足的场地时间供团队开发和测试。' },
  { q: '异地学生如何参与？', a: '仿真平台支持远程开发和调试。实体调试阶段需到现场——湖南具身智能创新中心。建议合理安排行程。' },
  { q: '机器狗损坏怎么办？', a: '非人为损坏由主办方负责维修；恶意损坏需按成本赔偿。请规范操作，爱护设备。' },
  { q: '可以进行跨校组队吗？', a: '当然可以！大赛非常欢迎跨校、跨专业组队。不同院校、不同学科背景的同学优势互补、协同创新，往往能打造出更具竞争力的作品。鼓励大家跨出校园边界，寻找志同道合的伙伴！' },
  { q: '如果队伍需要退赛，该如何操作？', a: '如需退赛，请发送邮件至大赛指定邮箱，邮件标题统一为"【退赛申请】+队伍名称"，并在正文中说明退赛原因。组委会收到邮件后将及时处理并回复确认。' },
]

const answerHeight = computed(() => {
  // A reasonable max-height for the FAQ answer animation
  return 160
})

function toggle(index) {
  activeIndex.value = activeIndex.value === index ? null : index
}
</script>

<style scoped>
.faq-list {
  max-width: 700px;
  margin: 0 auto;
}

.faq-item {
  border: 1px solid var(--border);
  border-radius: 12px;
  margin-bottom: 12px;
  overflow: hidden;
  transition: border-color 0.3s;
}
.faq-item:hover { border-color: var(--accent-dim); }
.faq-item.active { border-color: var(--accent-dim); }

.faq-question {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 20px 24px;
  cursor: pointer;
  font-size: 0.95rem;
  font-weight: 600;
  background: var(--bg-card);
  transition: background 0.3s;
  user-select: none;
}
.faq-question:hover { background: var(--bg-card-hover); }

.faq-arrow {
  transition: transform 0.3s var(--transition);
  flex-shrink: 0;
  color: var(--text-muted);
}
.faq-item.active .faq-arrow { transform: rotate(180deg); }

.faq-answer {
  overflow: hidden;
  transition: max-height 0.4s var(--transition);
}

.faq-answer p {
  padding: 0 24px 20px;
  font-size: 0.9rem;
  color: var(--text-dim);
  line-height: 1.7;
}
</style>
