'use client'
import { useEffect } from 'react'
import type { AnalysisResult, BatTuResult } from '@/types'
import styles from './ResultsScreen.module.css'

interface Props {
  result: AnalysisResult
  batTu: BatTuResult
  name: string
  day: number
  month: number
  year: number
  photoDataUrl: string | null
  onReset: () => void
}

const HANH_ITEMS = [
  { key: 'Mộc', cls: styles.barMoc, color: '#6B8F5E' },
  { key: 'Hỏa', cls: styles.barHoa, color: '#C45C3A' },
  { key: 'Thổ', cls: styles.barTho, color: '#A8893A' },
  { key: 'Kim', cls: styles.barKim, color: '#9A9A9A' },
  { key: 'Thủy', cls: styles.barThuy, color: '#4A7FA5' },
]

export default function ResultsScreen({
  result, batTu, name, day, month, year, photoDataUrl, onReset
}: Props) {
  const { pct, yCan, yChi, menh, dominant, weak, nhutChu, hourChi } = batTu

  useEffect(() => {
    window.scrollTo(0, 0)
    const timer = setTimeout(() => {
      HANH_ITEMS.forEach(h => {
        const el = document.getElementById('bar_' + h.key)
        if (el) el.style.width = pct[h.key] + '%'
      })
    }, 200)
    return () => clearTimeout(timer)
  }, [pct])

  return (
    <div>
      {/* Identity */}
      <div className={styles.identity}>
        <div className={styles.identityName}>{name}</div>
        <div className={styles.identityMeta}>
          {day}/{month}/{year}{hourChi ? ` · Giờ ${hourChi}` : ''}<br />
          {yCan} {yChi} · Nhật chủ {nhutChu} · Mệnh {menh}<br />
          Hành vượng: {dominant} · Hành thiếu: {weak}
        </div>
      </div>

      {/* Ngũ hành bars */}
      <div className={styles.nguHanh}>
        <p className={styles.eyebrow}>Ngũ Hành Tứ Trụ</p>
        <div className={styles.hanhRow}>
          {HANH_ITEMS.map(h => (
            <div key={h.key} className={styles.hanhItem}>
              <div className={styles.barWrap}>
                <div
                  id={'bar_' + h.key}
                  className={styles.bar}
                  style={{ width: '0%', background: h.color }}
                />
              </div>
              <div className={styles.hanhPct}>{pct[h.key]}%</div>
              <div className={styles.hanhName}>{h.key}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Mệnh */}
      <div className={styles.block}>
        <p className={styles.eyebrow}>Luận Mệnh</p>
        <h3 className={styles.blockTitle}>Bản chất của {name}</h3>
        <p className={styles.blockText}>{result.menh_tong_quan}</p>
        {result.tu_tru_note && (
          <p className={styles.blockNote}>{result.tu_tru_note}</p>
        )}
      </div>

      {/* Tướng */}
      <div className={styles.block}>
        {photoDataUrl ? (
          <>
            <p className={styles.eyebrow}>Phân tích từ ảnh thực tế</p>
            <h3 className={styles.blockTitle}>Những gì Vy thấy</h3>
            <div className={styles.photoWrap}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={photoDataUrl} alt={name} className={styles.photoThumb} />
              <p className={styles.photoText}>{result.tuong_khuon_mat}</p>
            </div>
          </>
        ) : (
          <>
            <p className={styles.eyebrow}>Nhân Tướng Học</p>
            <h3 className={styles.blockTitle}>Khuôn mặt theo mệnh</h3>
            <p className={styles.blockText}>{result.tuong_khuon_mat}</p>
          </>
        )}
      </div>

      {/* PTTM */}
      <div className={styles.block}>
        <p className={styles.eyebrow}>Gợi Ý PTTM</p>
        <h3 className={styles.blockTitle}>Cân bằng tướng theo mệnh</h3>
        <p className={styles.blockSub}>Không phải xu hướng thẩm mỹ chung — mà là những điểm phù hợp riêng với {name}</p>
        {result.pttm_goi_y.map((item, i) => (
          <div key={i} className={styles.pttmCard}>
            <div className={styles.pttmHeader}>
              <div className={styles.pttmIcon}>{item.icon || '✦'}</div>
              <div className={styles.pttmTitle}>{item.vung}</div>
            </div>
            <div className={styles.pttmReason}>{item.ly_do}</div>
            <div className={styles.pttmAction}>→ {item.can_thiep}</div>
          </div>
        ))}
      </div>

      {/* Quote */}
      <div className={`${styles.block} ${styles.blockNoBorder}`}>
        <div className={styles.quote}>
          <p>{result.loi_khuyen_vy}</p>
        </div>
        <p className={styles.quoteAttr}>— Vy Sala</p>
      </div>

      {/* CTA footer */}
      <div className={styles.ctaBlock}>
        <p className={styles.ctaEyebrow}>Bước tiếp theo</p>
        <p className={styles.ctaTitle}>Để Vy nhìn<br />thực tế cùng bạn</p>
        <p className={styles.ctaSub}>Tư vấn 1:1 trực tiếp với Vy — phân tích sâu hơn từ ảnh thực tế và bát tự đầy đủ</p>
        <button className={styles.ctaBtn}>Đặt lịch tư vấn với Vy →</button>
      </div>

      <button className={styles.resetLink} onClick={onReset}>
        ← Phân tích lại từ đầu
      </button>
    </div>
  )
}
