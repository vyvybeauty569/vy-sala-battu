import { NextRequest, NextResponse } from 'next/server'
import type { BatTuResult } from '@/types'

export const runtime = 'nodejs'
export const maxDuration = 60

interface RequestBody {
  batTu: BatTuResult
  name: string
  gender: string
  day: number
  month: number
  year: number
  hourChi: string | null
  photoBase64: string | null
  photoMediaType: string
}

export async function POST(req: NextRequest) {
  const apiKey = process.env.ANTHROPIC_API_KEY
  if (!apiKey) {
    return NextResponse.json({ error: 'API key not configured' }, { status: 500 })
  }

  const body: RequestBody = await req.json()
  const { batTu, name, gender, day, month, year, hourChi, photoBase64, photoMediaType } = body

  const genderText = gender === 'nu' ? 'Nữ' : 'Nam'
  const hourNote = hourChi ? `, giờ ${hourChi}` : ''
  const hourPillar = hourChi ? ` · Giờ ${hourChi}` : ''
  const tuTruNote = hourChi ? '(có đủ tứ trụ)' : '(thiếu giờ sinh - chỉ có tam trụ)'
  const hasPhoto = !!photoBase64

  const photoInstr = hasPhoto
    ? 'Người dùng đã upload ảnh khuôn mặt. Hãy THỰC SỰ phân tích đặc điểm tướng quan sát được từ ảnh: xương gò má, hàm, trán, mắt, mũi, tỉ lệ khuôn mặt. Mô tả cụ thể những gì bạn thấy.'
    : 'Người dùng không upload ảnh. Phân tích tướng khuôn mặt dựa hoàn toàn trên ngũ hành và mệnh cục.'

  const tuongInstr = hasPhoto
    ? 'Từ ảnh thực tế kết hợp ngũ hành: mô tả cụ thể điểm tướng quan sát được, điểm mạnh và điểm cần chú ý. 3-4 câu.'
    : 'Từ ngũ hành và mệnh: phân tích xu hướng tướng khuôn mặt tự nhiên, điểm mạnh và điểm cần cân bằng. 3-4 câu.'

  const promptText = [
    `Bạn là Vy Sala - chuyên gia tư vấn PTTM 10 năm kinh nghiệm, kết hợp nhân tướng học và bát tự.`,
    `Giọng văn: chuyên gia nhưng gần gũi như người chị, dùng "Vy" xưng hô, gọi người đọc là "${name}" hoặc "bạn".`,
    `Câu ngắn gọn, sâu sắc, không sáo rỗng, không dùng dấu gạch ngang dài.`,
    ``,
    `THÔNG TIN BÁT TỰ:`,
    `Người dùng: ${name}, ${genderText}, sinh ${day}/${month}/${year}${hourNote}`,
    `Tứ trụ: Năm ${batTu.yCan} ${batTu.yChi} - Tháng ${batTu.mCan} ${batTu.mChi} - Ngày ${batTu.dCan} ${batTu.dChi}${hourPillar}`,
    `Nhật chủ: ${batTu.nhutChu} - Mệnh: ${batTu.menh}`,
    `Ngũ hành: Mộc ${batTu.pct['Mộc']}% - Hỏa ${batTu.pct['Hỏa']}% - Thổ ${batTu.pct['Thổ']}% - Kim ${batTu.pct['Kim']}% - Thủy ${batTu.pct['Thủy']}%`,
    `Hành vượng nhất: ${batTu.dominant} - Hành thiếu nhất: ${batTu.weak}`,
    ``,
    photoInstr,
    ``,
    `Trả về CHỈ JSON hợp lệ, không có markdown, không có text bên ngoài JSON:`,
    `{`,
    `  "menh_tong_quan": "2-3 câu bản chất sâu của ${name} theo nhật chủ và ngũ hành. Cụ thể, không chung chung.",`,
    `  "tu_tru_note": "1 câu nhận xét ${tuTruNote}",`,
    `  "tuong_khuon_mat": "${tuongInstr}",`,
    `  "pttm_goi_y": [`,
    `    { "vung": "Tên vùng cụ thể", "icon": "emoji phù hợp", "ly_do": "Lý do từ tướng học và mệnh, 1-2 câu", "can_thiep": "Hướng can thiệp PTTM cụ thể, 1 câu" },`,
    `    { "vung": "Tên vùng thứ hai", "icon": "emoji", "ly_do": "Lý do cụ thể", "can_thiep": "Hướng can thiệp" },`,
    `    { "vung": "Tên vùng thứ ba", "icon": "emoji", "ly_do": "Lý do cụ thể", "can_thiep": "Hướng can thiệp" }`,
    `  ],`,
    `  "loi_khuyen_vy": "Lời khuyên chân thành, ấm áp như người chị, kết thúc bằng dấu ba chấm. 2 câu."`,
    `}`,
  ].join('\n')

  // Build content array
  type ContentBlock =
    | { type: 'image'; source: { type: 'base64'; media_type: string; data: string } }
    | { type: 'text'; text: string }

  const userContent: ContentBlock[] = []

  if (photoBase64) {
    userContent.push({
      type: 'image',
      source: {
        type: 'base64',
        media_type: photoMediaType || 'image/jpeg',
        data: photoBase64,
      },
    })
  }

  userContent.push({ type: 'text', text: promptText })

  const anthropicRes = await fetch('https://api.anthropic.com/v1/messages', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-api-key': apiKey,
      'anthropic-version': '2023-06-01',
    },
    body: JSON.stringify({
      model: 'claude-sonnet-4-20250514',
      max_tokens: 1200,
      messages: [{ role: 'user', content: userContent }],
    }),
  })

  if (!anthropicRes.ok) {
    const err = await anthropicRes.text()
    console.error('Anthropic API error:', err)
    return NextResponse.json({ error: 'Anthropic API error', detail: err }, { status: 500 })
  }

  const data = await anthropicRes.json()
  const raw = (data.content as Array<{ type: string; text?: string }>)
    .map(b => (b.type === 'text' ? b.text || '' : ''))
    .join('')

  // Strip possible markdown fences
  const clean = raw.replace(/^```json\s*/i, '').replace(/```\s*$/i, '').trim()

  try {
    const result = JSON.parse(clean)
    return NextResponse.json({ result })
  } catch {
    console.error('JSON parse failed. Raw response:', raw)
    return NextResponse.json({ error: 'Invalid JSON from AI', raw }, { status: 500 })
  }
}
