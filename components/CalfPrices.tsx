'use client'

import { useEffect, useState } from 'react'

type Row = {
  prefecture: string
  market: string
  date: string
  price: number
  changePct: number | null
  listed: number
  traded: number
  successRate: number | null
  prevDate: string | null
}

type CalfData = {
  publishedAt: string
  month: string
  source: string
  sourceUrl: string
  unit: string
  weightedAverage: number | null
  totalTraded: number
  rows: Row[]
}

const ZH: Record<string, string> = {
  県: '縣', 児: '兒', 渋: '澀', 広: '廣', 壱: '壹', 帰: '歸', 徳: '德', 崎: '崎',
}
const zh = (s: string) => s.replace(/[県児渋広壱帰徳]/g, (c) => ZH[c] || c)

export default function CalfPrices() {
  const [data, setData] = useState<CalfData | null>(null)
  const [failed, setFailed] = useState(false)

  useEffect(() => {
    const base = process.env.NODE_ENV === 'production' ? '/meat-knowledge-hub' : ''
    fetch(`${base}/data/calf.json`)
      .then((res) => (res.ok ? res.json() : Promise.reject(new Error('no data'))))
      .then((json: CalfData) => {
        if (json?.rows?.length) setData(json)
        else setFailed(true)
      })
      .catch(() => setFailed(true))
  }, [])

  if (!data) {
    return (
      <p className="text-sm text-[#6B6B6B]">
        {failed ? '子牛價格資料暫時讀不到，請稍後再試，或直接看 ALIC 原始速報。' : '子牛價格載入中…'}
      </p>
    )
  }

  const rows = [...data.rows].sort((a, b) => b.price - a.price)

  return (
    <div>
      <p className="text-sm text-[#6B6B6B] mb-4">
        {data.month}｜ALIC 公表日：{data.publishedAt}｜黑毛和種子牛｜單位：{data.unit}｜
        資料來源：
        <a
          href={data.sourceUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="text-[#8B2635] underline underline-offset-4"
        >
          農畜産業振興機構（ALIC）速報
        </a>
      </p>
      {data.weightedAverage != null && (
        <p className="mb-6 text-base leading-relaxed">
          本月已開催 <strong>{rows.length} 個市場</strong>、成交{' '}
          <strong>{data.totalTraded.toLocaleString()} 頭</strong>，依成交頭數加權的平均子牛價約{' '}
          <strong className="text-[#8B2635]">{data.weightedAverage} 千円／頭</strong>
          （本站依 ALIC 公表值計算）。
        </p>
      )}
      <div className="overflow-x-auto">
        <table className="w-full border-collapse bg-white rounded-xl overflow-hidden text-left">
          <thead>
            <tr className="bg-[#8B2635] text-white">
              <th className="px-4 py-3 font-medium">市場</th>
              <th className="px-4 py-3 font-medium">開催日</th>
              <th className="px-4 py-3 font-medium text-right">平均價（千円／頭）</th>
              <th className="px-4 py-3 font-medium text-right">前回比</th>
              <th className="px-4 py-3 font-medium text-right">成交頭數</th>
              <th className="px-4 py-3 font-medium text-right">成立率</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={`${row.prefecture}-${row.market}`} className="border-t border-[#E8E4E0]">
                <td className="px-4 py-3">
                  <span className="font-bold text-[#8B2635]">{zh(row.market.replace('家畜市場', ''))}</span>
                  <span className="text-sm text-[#6B6B6B]">（{zh(row.prefecture)}）</span>
                </td>
                <td className="px-4 py-3">{row.date}</td>
                <td className="px-4 py-3 text-right font-bold">{row.price.toLocaleString()}</td>
                <td
                  className={`px-4 py-3 text-right ${
                    row.changePct != null && row.changePct < 0 ? 'text-[#2E7D32]' : 'text-[#8B2635]'
                  }`}
                >
                  {row.changePct == null
                    ? '—'
                    : `${row.changePct > 0 ? '+' : ''}${row.changePct.toFixed(1)}%`}
                </td>
                <td className="px-4 py-3 text-right">{row.traded.toLocaleString()}</td>
                <td className="px-4 py-3 text-right">
                  {row.successRate == null ? '—' : `${row.successRate.toFixed(1)}%`}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="text-sm text-[#6B6B6B] mt-4 leading-relaxed">
        註：平均價為含消費稅的速報值，經各都道府縣肉用子牛價格安定基金協會提供；
        前回比為與該市場前一次開催的增減率。尚未開催的市場不在表中，ALIC 每週更新速報後本站同步。
      </p>
    </div>
  )
}
