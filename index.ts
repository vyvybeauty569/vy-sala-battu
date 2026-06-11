export type Gender = 'nu' | 'nam'
export type Screen = 'landing' | 'form' | 'loading' | 'results'
export type FormStep = 1 | 2 | 3

export interface BatTuResult {
  yCan: string
  yChi: string
  mCan: string
  mChi: string
  dCan: string
  dChi: string
  hourChi: string | null
  menh: string
  nhutChu: string
  pct: Record<string, number>
  dominant: string
  weak: string
}

export interface PttmItem {
  vung: string
  icon: string
  ly_do: string
  can_thiep: string
}

export interface AnalysisResult {
  menh_tong_quan: string
  tu_tru_note: string
  tuong_khuon_mat: string
  pttm_goi_y: PttmItem[]
  loi_khuyen_vy: string
}

export interface FormData {
  day: string
  month: string
  year: string
  hourChi: string
  gender: Gender
  name: string
  phone: string
  interests: string[]
  photoBase64: string | null
  photoMediaType: string
  photoDataUrl: string | null
}
