# Vy Sala · Nhân Tướng Bát Tự

Web app phân tích nhân tướng học kết hợp bát tự tứ trụ — tư vấn PTTM cá nhân hóa theo thương hiệu Vy Sala.

## Tính năng

- Landing page với trust signals, testimonials, how-it-works
- Form 3 bước: bát tự đầy đủ (tứ trụ) + upload ảnh + lead form
- Phân tích AI via Anthropic Claude: mệnh + ngũ hành + nhân tướng + gợi ý PTTM
- Responsive, mobile-first, tiếng Việt UTF-8

## Deploy lên Vercel

### 1. Cài dependencies

```bash
npm install
```

### 2. Tạo file `.env.local`

```bash
cp .env.local.example .env.local
```

Mở `.env.local` và điền API key Anthropic:

```
ANTHROPIC_API_KEY=sk-ant-xxxxxxxxxxxxxxxxxxxxx
```

Lấy API key tại: https://console.anthropic.com

### 3. Chạy local

```bash
npm run dev
```

Mở http://localhost:3000

### 4. Deploy Vercel

```bash
npm install -g vercel
vercel
```

Hoặc push lên GitHub rồi import vào https://vercel.com/new

**Quan trọng:** Thêm environment variable `ANTHROPIC_API_KEY` trong Vercel dashboard:
Settings → Environment Variables → Add

## Cấu trúc project

```
src/
├── app/
│   ├── api/analyze/route.ts   ← Server-side Anthropic API call
│   ├── layout.tsx
│   ├── page.tsx               ← Main orchestrator
│   └── globals.css
├── components/
│   ├── Header.tsx / .module.css
│   ├── LandingScreen.tsx / .module.css
│   ├── FormScreen.tsx / .module.css
│   ├── LoadingScreen.tsx / .module.css
│   └── ResultsScreen.tsx / .module.css
├── lib/
│   └── battu.ts               ← Tính toán bát tự / ngũ hành
└── types/
    └── index.ts
```

## Tùy chỉnh

- **Testimonials, trust numbers:** `src/components/LandingScreen.tsx`
- **CTA button "Đặt lịch":** `src/components/ResultsScreen.tsx` — thêm link Zalo/Calendly
- **Model AI:** `src/app/api/analyze/route.ts` — đổi `model` field
- **Màu sắc / typography:** `src/app/globals.css` → CSS variables
