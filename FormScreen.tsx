'use client'
import { useState, useRef } from 'react'
import type { FormData, Gender } from '@/types'
import { HOUR_OPTIONS } from '@/lib/battu'
import styles from './FormScreen.module.css'

interface Props {
  formData: FormData
  onChange: (updates: Partial<FormData>) => void
  onBack: () => void
  onSubmit: () => void
  loading: boolean
}

const INTERESTS = [
  { key: 'pttm', label: 'Phẫu Thuật Thẩm Mỹ' },
  { key: 'tuvan', label: 'Tư vấn trước ca mê' },
  { key: 'nhantuong', label: 'Nhân tướng học' },
  { key: 'khac', label: 'Khác' },
]

export default function FormScreen({ formData, onChange, onBack, onSubmit, loading }: Props) {
  const [step, setStep] = useState<1 | 2 | 3>(1)
  const [errors, setErrors] = useState<Record<string, string>>({})
  const fileRef = useRef<HTMLInputElement>(null)

  function validateStep1() {
    const d = parseInt(formData.day), m = parseInt(formData.month), y = parseInt(formData.year)
    if (!d || !m || !y || d < 1 || d > 31 || m < 1 || m > 12 || y < 1920 || y > 2010) {
      setErrors({ step1: 'Vui lòng nhập ngày tháng năm sinh hợp lệ.' })
      return false
    }
    setErrors({})
    return true
  }

  function validateStep3() {
    if (!formData.name.trim()) {
      setErrors({ step3: 'Vui lòng nhập tên của bạn.' })
      return false
    }
    if (!formData.phone.trim()) {
      setErrors({ step3: 'Vui lòng nhập số điện thoại.' })
      return false
    }
    setErrors({})
    return true
  }

  function goNext(n: 1 | 2 | 3) {
    setErrors({})
    setStep(n)
    window.scrollTo(0, 0)
  }

  function handlePhoto(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0]
    if (!file) return
    const mediaType = file.type || 'image/jpeg'
    const reader = new FileReader()
    reader.onload = (ev) => {
      const dataUrl = ev.target?.result as string
      onChange({
        photoBase64: dataUrl.split(',')[1],
        photoMediaType: mediaType,
        photoDataUrl: dataUrl,
      })
    }
    reader.readAsDataURL(file)
  }

  function toggleInterest(key: string) {
    const cur = formData.interests
    const next = cur.includes(key) ? cur.filter(k => k !== key) : [...cur, key]
    onChange({ interests: next })
  }

  const stepDotClass = (n: number) => {
    if (n < step) return styles.dotDone
    if (n === step) return styles.dotActive
    return styles.dotPending
  }

  return (
    <div>
      {/* Form header */}
      <div className={styles.formHeader}>
        <button className={styles.backLink} onClick={onBack}>← Quay lại</button>
        <h2 className={styles.formTitle}>
          Thông tin<br /><em>của bạn</em>
        </h2>
        <p className={styles.formSub}>Vy cần 3 bước ngắn để hoàn thành phân tích</p>
      </div>

      {/* Step indicator */}
      <div className={styles.stepIndicator}>
        <div className={`${styles.dot} ${stepDotClass(1)}`}>1</div>
        <div className={`${styles.line} ${step > 1 ? styles.lineDone : ''}`} />
        <div className={`${styles.dot} ${stepDotClass(2)}`}>2</div>
        <div className={`${styles.line} ${step > 2 ? styles.lineDone : ''}`} />
        <div className={`${styles.dot} ${stepDotClass(3)}`}>3</div>
      </div>

      {/* ─── STEP 1: Bát tự ─── */}
      {step === 1 && (
        <div className={styles.body}>
          <label className={styles.label}>Ngày · Tháng · Năm sinh</label>
          <div className={styles.row3}>
            {[
              { id: 'day', placeholder: '15', label: 'Ngày', max: 31 },
              { id: 'month', placeholder: '08', label: 'Tháng', max: 12 },
              { id: 'year', placeholder: '1990', label: 'Năm', max: 2010 },
            ].map(f => (
              <div key={f.id} className={styles.fieldGroup}>
                <input
                  type="number"
                  className={styles.numInput}
                  placeholder={f.placeholder}
                  value={formData[f.id as keyof FormData] as string}
                  min={f.id === 'year' ? 1920 : 1}
                  max={f.max}
                  onChange={e => onChange({ [f.id]: e.target.value } as Partial<FormData>)}
                />
                <div className={styles.fieldLabel}>{f.label}</div>
              </div>
            ))}
          </div>

          <label className={styles.label}>Giờ sinh</label>
          <div className={styles.selectWrap}>
            <select
              className={styles.select}
              value={formData.hourChi}
              onChange={e => onChange({ hourChi: e.target.value })}
            >
              <option value="">-- Chọn giờ sinh (nếu biết) --</option>
              {HOUR_OPTIONS.map(h => (
                <option key={h.value} value={h.value}>{h.label}</option>
              ))}
            </select>
            <span className={styles.selectArrow}>▾</span>
          </div>
          <p className={styles.hint}>
            Giờ sinh cho phép Vy tính đủ tứ trụ để phân tích chính xác nhất. Nếu không nhớ, bỏ trống vẫn được.
          </p>

          <label className={styles.label}>Giới tính</label>
          <div className={styles.row2}>
            {(['nu', 'nam'] as Gender[]).map(g => (
              <button
                key={g}
                className={`${styles.toggle} ${formData.gender === g ? styles.toggleActive : ''}`}
                onClick={() => onChange({ gender: g })}
              >
                {g === 'nu' ? 'Nữ' : 'Nam'}
              </button>
            ))}
          </div>

          {errors.step1 && <p className={styles.error}>{errors.step1}</p>}
          <button className={styles.btnFull} onClick={() => validateStep1() && goNext(2)}>
            Tiếp theo →
          </button>
        </div>
      )}

      {/* ─── STEP 2: Photo ─── */}
      {step === 2 && (
        <div className={styles.body}>
          <label className={styles.label}>Ảnh khuôn mặt của bạn</label>
          <div
            className={`${styles.uploadArea} ${formData.photoDataUrl ? styles.uploadHasFile : ''}`}
            onClick={() => fileRef.current?.click()}
          >
            {formData.photoDataUrl ? (
              <>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={formData.photoDataUrl} alt="Preview" className={styles.photoPreview} />
                <p className={styles.uploadTextSmall}><strong>Ảnh đã chọn</strong>Nhấn để đổi ảnh khác</p>
              </>
            ) : (
              <>
                <div className={styles.uploadIcon}>📷</div>
                <div className={styles.uploadText}>
                  <strong>Chọn ảnh để upload</strong>
                  Ảnh chân dung rõ mặt, ánh sáng tốt<br />nhìn thẳng hoặc hơi nghiêng 3/4
                </div>
              </>
            )}
          </div>
          <input
            ref={fileRef}
            type="file"
            accept="image/*"
            style={{ display: 'none' }}
            onChange={handlePhoto}
          />
          <p className={styles.hint}>
            Ảnh chỉ dùng để phân tích nhân tướng trong phiên này — không lưu trữ. Nếu không muốn upload, bỏ qua cũng được.
          </p>

          <div className={styles.navRow}>
            <button className={styles.btnBack} onClick={() => goNext(1)}>← Lại</button>
            <button className={styles.btnNext} onClick={() => goNext(3)}>Tiếp theo →</button>
          </div>
        </div>
      )}

      {/* ─── STEP 3: Lead ─── */}
      {step === 3 && (
        <div className={styles.body}>
          <div className={styles.leadNote}>
            <p>Vy muốn gửi kết quả phân tích đầy đủ và theo dõi hành trình của bạn — để lại thông tin để Vy có thể liên hệ khi cần...</p>
          </div>

          <label className={styles.label}>Họ và tên</label>
          <input
            type="text"
            className={styles.textInput}
            placeholder="Tên của bạn"
            value={formData.name}
            onChange={e => onChange({ name: e.target.value })}
          />

          <label className={styles.label}>Số điện thoại</label>
          <input
            type="tel"
            className={styles.textInput}
            placeholder="09x xxx xxxx"
            value={formData.phone}
            onChange={e => onChange({ phone: e.target.value })}
          />

          <label className={styles.label}>Bạn quan tâm đến</label>
          <div className={styles.interestGrid}>
            {INTERESTS.map(item => (
              <button
                key={item.key}
                className={`${styles.toggle} ${formData.interests.includes(item.key) ? styles.toggleActive : ''}`}
                onClick={() => toggleInterest(item.key)}
              >
                {item.label}
              </button>
            ))}
          </div>

          {errors.step3 && <p className={styles.error}>{errors.step3}</p>}
          <div className={styles.navRow} style={{ marginTop: 20 }}>
            <button className={styles.btnBack} onClick={() => goNext(2)}>← Lại</button>
            <button
              className={styles.btnNext}
              disabled={loading}
              onClick={() => validateStep3() && onSubmit()}
            >
              {loading ? 'Đang phân tích...' : 'Xem kết quả →'}
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
