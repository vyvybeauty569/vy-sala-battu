import type { BatTuResult } from '@/types'

const CAN = ['Canh','Tân','Nhâm','Quý','Giáp','Ất','Bính','Đinh','Mậu','Kỷ']
const CHI = ['Thân','Dậu','Tuất','Hợi','Tý','Sửu','Dần','Mão','Thìn','Tỵ','Ngọ','Mùi']

const HANH_CAN: Record<string, string> = {
  'Giáp':'Mộc','Ất':'Mộc','Bính':'Hỏa','Đinh':'Hỏa',
  'Mậu':'Thổ','Kỷ':'Thổ','Canh':'Kim','Tân':'Kim',
  'Nhâm':'Thủy','Quý':'Thủy'
}

const HANH_CHI: Record<string, string> = {
  'Tý':'Thủy','Sửu':'Thổ','Dần':'Mộc','Mão':'Mộc',
  'Thìn':'Thổ','Tỵ':'Hỏa','Ngọ':'Hỏa','Mùi':'Thổ',
  'Thân':'Kim','Dậu':'Kim','Tuất':'Thổ','Hợi':'Thủy'
}

const MENH_MAP: Record<string, string> = {
  'Giáp':'Đại Lâm Mộc','Ất':'Đại Lâm Mộc',
  'Bính':'Sơn Đầu Hỏa','Đinh':'Sơn Đầu Hỏa',
  'Mậu':'Đại Dịch Thổ','Kỷ':'Đại Dịch Thổ',
  'Canh':'Lộ Bàng Thổ','Tân':'Lộ Bàng Thổ',
  'Nhâm':'Trường Lưu Thủy','Quý':'Trường Lưu Thủy'
}

function getCanChi(n: number, arr: string[]): string {
  return arr[((n % arr.length) + arr.length) % arr.length]
}

export function calcBatTu(
  day: number,
  month: number,
  year: number,
  hourChi: string | null
): BatTuResult {
  const yCan = getCanChi(year - 4, CAN)
  const yChi = getCanChi(year - 4, CHI)
  const mCan = CAN[((year * 12 + month + 1) % 10 + 10) % 10]
  const mChi = CHI[(month + 1) % 12]
  const dCan = CAN[((year * 365 + Math.floor(year / 4) + day) % 10 + 10) % 10]
  const dChi = CHI[((year * 365 + Math.floor(year / 4) + day) % 12 + 12) % 12]

  const scores: Record<string, number> = { Mộc: 0, Hỏa: 0, Thổ: 0, Kim: 0, Thủy: 0 }
  const add = (hanh: string | undefined, w: number) => {
    if (hanh && scores[hanh] !== undefined) scores[hanh] += w
  }

  add(HANH_CAN[yCan], 2); add(HANH_CHI[yChi], 2)
  add(HANH_CAN[mCan], 2); add(HANH_CHI[mChi], 2)
  add(HANH_CAN[dCan], 3); add(HANH_CHI[dChi], 3)
  if (hourChi) add(HANH_CHI[hourChi], 2)

  const total = Object.values(scores).reduce((a, b) => a + b, 0)
  const pct: Record<string, number> = {}
  for (const k in scores) pct[k] = Math.round((scores[k] / total) * 100)

  const sorted = Object.entries(pct).sort((a, b) => b[1] - a[1])

  return {
    yCan, yChi, mCan, mChi, dCan, dChi, hourChi,
    menh: MENH_MAP[yCan] || HANH_CAN[yCan] || yCan,
    nhutChu: dCan,
    pct,
    dominant: sorted[0][0],
    weak: sorted[sorted.length - 1][0],
  }
}

export const HOUR_OPTIONS = [
  { value: 'Tý',  label: 'Tý · 23:00 – 01:00' },
  { value: 'Sửu', label: 'Sửu · 01:00 – 03:00' },
  { value: 'Dần', label: 'Dần · 03:00 – 05:00' },
  { value: 'Mão', label: 'Mão · 05:00 – 07:00' },
  { value: 'Thìn',label: 'Thìn · 07:00 – 09:00' },
  { value: 'Tỵ',  label: 'Tỵ · 09:00 – 11:00' },
  { value: 'Ngọ', label: 'Ngọ · 11:00 – 13:00' },
  { value: 'Mùi', label: 'Mùi · 13:00 – 15:00' },
  { value: 'Thân',label: 'Thân · 15:00 – 17:00' },
  { value: 'Dậu', label: 'Dậu · 17:00 – 19:00' },
  { value: 'Tuất',label: 'Tuất · 19:00 – 21:00' },
  { value: 'Hợi', label: 'Hợi · 21:00 – 23:00' },
]
