import { ref, onMounted, onUnmounted } from 'vue'

export function useCountdown(deadlineStr = '2026-07-30T23:59:59+08:00') {
  const months = ref('00')
  const days = ref('00')
  const hours = ref('00')
  const minutes = ref('00')
  const seconds = ref('00')
  let timer = null

  function getMonthDiff(start, end) {
    let m = (end.getFullYear() - start.getFullYear()) * 12 +
            (end.getMonth() - start.getMonth())
    const testDate = new Date(start)
    testDate.setMonth(start.getMonth() + m)
    if (testDate > end) m -= 1
    return Math.max(0, m)
  }

  function update() {
    const now = new Date()
    const deadline = new Date(deadlineStr)
    let diff = deadline - now

    if (diff <= 0) {
      months.value = '00'
      days.value = '00'
      hours.value = '00'
      minutes.value = '00'
      seconds.value = '00'
      return
    }

    const m = getMonthDiff(now, deadline)
    const afterMonths = new Date(now)
    afterMonths.setMonth(now.getMonth() + m)
    diff = deadline - afterMonths

    const d = Math.floor(diff / (1000 * 60 * 60 * 24))
    const h = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60))
    const min = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60))
    const sec = Math.floor((diff % (1000 * 60)) / 1000)

    months.value = String(m).padStart(2, '0')
    days.value = String(d).padStart(2, '0')
    hours.value = String(h).padStart(2, '0')
    minutes.value = String(min).padStart(2, '0')
    seconds.value = String(sec).padStart(2, '0')
  }

  onMounted(() => {
    update()
    timer = setInterval(update, 1000)
  })

  onUnmounted(() => {
    if (timer) clearInterval(timer)
  })

  return { months, days, hours, minutes, seconds }
}
