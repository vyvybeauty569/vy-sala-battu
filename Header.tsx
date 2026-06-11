import styles from './Header.module.css'

export default function Header() {
  return (
    <header className={styles.header}>
      <div className={styles.logo}>
        <span className={styles.brand}>Vy Sala</span>
        <span className={styles.dot}>·</span>
        <span className={styles.sub}>Nhân Tướng</span>
      </div>
      <span className={styles.badge}>10 năm kinh nghiệm</span>
    </header>
  )
}
