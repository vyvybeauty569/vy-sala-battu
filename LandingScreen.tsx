import styles from './LandingScreen.module.css'

interface Props {
  onStart: () => void
}

export default function LandingScreen({ onStart }: Props) {
  return (
    <div>
      {/* Hero */}
      <div className={styles.hero}>
        <p className={styles.eyebrow}>Phương pháp độc quyền của Vy Sala</p>
        <h1 className={styles.title}>
          Khuôn mặt bạn<br />
          <em>đang nói điều gì?</em>
        </h1>
        <p className={styles.desc}>
          Vy kết hợp bát tự tứ trụ và nhân tướng học để phân tích những điểm trên gương mặt
          cần được cân bằng — để ngoại hình đồng thuận với vận số của riêng bạn.
        </p>
        <button className={styles.cta} onClick={onStart}>
          Bắt đầu phân tích miễn phí →
        </button>
      </div>

      {/* Trust strip */}
      <div className={styles.trust}>
        {[
          { num: '10+', label: 'Năm tư vấn PTTM' },
          { num: '3.000+', label: 'Ca tư vấn thành công' },
          { num: '97%', label: 'Khách hàng hài lòng' },
        ].map(item => (
          <div key={item.label} className={styles.trustItem}>
            <div className={styles.trustNum}>{item.num}</div>
            <div className={styles.trustLabel}>{item.label}</div>
          </div>
        ))}
      </div>

      {/* How it works */}
      <div className={styles.how}>
        <p className={styles.sectionEyebrow}>Cách hoạt động</p>
        <h2 className={styles.sectionTitle}>3 bước để hiểu khuôn mặt của bạn</h2>
        <div className={styles.steps}>
          {[
            {
              num: '1',
              title: 'Nhập thông tin bát tự',
              desc: 'Ngày giờ tháng năm sinh — đủ tứ trụ để Vy luận chính xác mệnh và ngũ hành của bạn.',
            },
            {
              num: '2',
              title: 'Upload ảnh khuôn mặt',
              desc: 'Vy phân tích tướng thực tế từ ảnh — không chỉ từ lý thuyết mà từ những gì Vy thực sự nhìn thấy.',
            },
            {
              num: '3',
              title: 'Nhận phân tích chuyên sâu',
              desc: 'Báo cáo cá nhân hóa: mệnh + tướng + gợi ý PTTM phù hợp với vận số của riêng bạn.',
            },
          ].map(s => (
            <div key={s.num} className={styles.step}>
              <div className={styles.stepNum}>{s.num}</div>
              <div>
                <div className={styles.stepTitle}>{s.title}</div>
                <div className={styles.stepDesc}>{s.desc}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Testimonials */}
      <div className={styles.testi}>
        <p className={styles.sectionEyebrow}>Phản hồi</p>
        {[
          {
            text: '"Vy phân tích mình mệnh Thủy vượng Thổ yếu, và đề xuất chỉnh hàm để cân bằng. Sau ca mê mình mới thực sự hiểu vì sao trước đây cứ nhìn gương thấy thiếu thiếu..."',
            name: 'Hà Linh',
            meta: '31 tuổi · TP.HCM',
          },
          {
            text: '"Mình cứ tưởng muốn làm mắt to hơn. Nhưng Vy giải thích mệnh Kim vượng không hợp với mắt to tròn, thay vào đó nên giữ dáng mắt và chỉnh đuôi nhẹ. Kết quả tự nhiên hơn mình nghĩ rất nhiều."',
            name: 'Minh Châu',
            meta: '27 tuổi · Hà Nội',
          },
        ].map(t => (
          <div key={t.name} className={styles.testiCard}>
            <p className={styles.testiText}>{t.text}</p>
            <p className={styles.testiMeta}>
              <span className={styles.testiName}>{t.name}</span> · {t.meta}
            </p>
          </div>
        ))}
      </div>

      {/* About */}
      <div className={styles.about}>
        <span className={styles.aboutTag}>Về Vy Sala</span>
        <p className={styles.aboutText}>
          Vy có 10 năm trong nghề tư vấn PTTM. Điều Vy tin tưởng nhất là: không có khuôn mặt
          đẹp chuẩn chung — chỉ có khuôn mặt đúng với người đang sống trong đó.
        </p>
        <p className={styles.aboutText}>
          Nhân tướng học và bát tự là công cụ để Vy hiểu bạn sâu hơn trước khi đưa ra
          bất kỳ gợi ý nào về PTTM.
        </p>
        <button className={styles.aboutCta} onClick={onStart}>
          Nhận phân tích của tôi →
        </button>
      </div>
    </div>
  )
}
