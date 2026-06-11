import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Nhân Tướng Bát Tự · Vy Sala',
  description: 'Kết hợp bát tự tứ trụ và nhân tướng học để phân tích những điểm trên gương mặt cần được cân bằng — để ngoại hình đồng thuận với vận số của riêng bạn.',
  keywords: 'bát tự, nhân tướng học, phẫu thuật thẩm mỹ, tư vấn PTTM, Vy Sala',
  openGraph: {
    title: 'Nhân Tướng Bát Tự · Vy Sala',
    description: 'Phân tích khuôn mặt theo mệnh bát tự — tư vấn PTTM cá nhân hóa.',
    type: 'website',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="vi">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="theme-color" content="#F5F0E8" />
      </head>
      <body>{children}</body>
    </html>
  )
}
