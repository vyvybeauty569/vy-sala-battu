import { useEffect, useState } from 'react'
import styles from './LoadingScreen.module.css'

const STEPS = [
  'Tính can chi tứ trụ từ bát tự',
  'Phân tích ngũ hành và mệnh cục',
  'Đọc tướng khuôn mặt từ ảnh',
  'Kết hợp nhân tướng và bát tự',
  'Soạn gợi ý PTTM cá nhân hóa',
]

export default function LoadingScreen({ hasPhoto }: { hasPhoto: boolean }) {
  const [active, setActive] = useState(0)

  useEffect(() => {
    setActive(0)
    let i = 0
    const iv = setInterval(() => {
      i++
      if (!hasPhoto && i === 2) i = 3
      if (i >= STEPS.length) { clearInterval(iv); return }
      setActive(i)
    }, 700)
    return () => clearInterval(iv)
  }, [hasPhoto])

  return (
    <div className={styles.wrap}>
      <div className={styles.sigil}>
        <div className={styles.ring} />
        <div className={styles.ring2} />
      </div>
      <p className={styles.title}>Vy đang luận giải…</p>
      <p className={styles.sub}>Phân tích tứ trụ và đọc tướng khuôn mặt của bạn</p>
      <div className={styles.steps}>
        {STEPS.map((s, i) => (
          <div
            key={i}
            className={`${styles.step} ${i < active ? styles.done : i === active ? styles.stepActive : ''}`}
          >
            <div className={styles.stepDot} />
            {s}
          </div>
        ))}
      </div>
    </div>
  )
}
