'use client'

import { useEffect, useState } from 'react'

type Row = {
  market: string
  heads: number
  high: number
  low: number
  average: number
}

type AuctionData = {
  date: string
  updatedAt: string
  source: string
  sourceUrl: string
  unit: string
  grades: { A5: Row[]; A4: Row[] }
}

// 同期データが読めない場合の初期表示（2026-12-15 協会公表値）
const FALLBACK: AuctionData = {
  date: '2026-12-15',
  updatedAt: '2026-12-15T14:05:00.000Z',
  source: '公益社団法人 日本食肉市場卸売協会 食肉市況速報',
  sourceUrl: 'https://mmb.jmma.or.jp/report/beef_price_list/',
  unit: '円/kg（消費税込み）',
  grades: {
    A5: [
      { market: '仙台', heads: 96, high: 3488, low: 2808, average: 3071 },
      { market: '東京', heads: 145, high: 3919, low: 2650, average: 3059 },
      { market: '横浜', heads: 15, high: 3045, low: 2538, average: 2827 },
      { market: '東三河', heads: 11, high: 3190, low: 2920, average: 3038 },
      { market: '京都', heads: 5, high: 2975, low: 2975, average: 2975 },
      { market: '大阪', heads: 18, high: 3347, low: 2970, average: 3171 },
      { market: '岡山', heads: 3, high: 3326, low: 3218, average: 3276 },
      { market: '広島', heads: 7, high: 3758, low: 3143, average: 3434 },
      { market: '福岡', heads: 21, high: 3268, low: 2799, average: 3078 },
    ],
    A4: [
      { market: '仙台', heads: 11, high: 2899, low: 2586, average: 2799 },
      { market: '東京', heads: 42, high: 3033, low: 2591, average: 2766 },
      { market: '横浜', heads: 4, high: 2555, low: 2484, average: 2512 },
      { market: '京都', heads: 9, high: 2755, low: 2700, average: 2728 },
      { market: '大阪', heads: 6, high: 2889, low: 2809, average: 2852 },
      { market: '岡山', heads: 2, high: 2970, low: 2970, average: 2970 },
      { market: '広島', heads: 2, high: 3100, low: 2959, average: 3024 },
      { market: '福岡', heads: 12, high: 3074, low: 2733, average: 2912 },
    ],
  },
}

const MARKET_ZH: Record<string, string> = {
  仙台: '仙台', 栃木: '栃木', 群馬: '群馬', さいたま: '埼玉', 川口: '川口',
  東京: '東京', 横浜: '橫濱', 山梨: '山梨', 浜松: '濱松', 岐阜: '岐阜',
  名古屋: '名古屋', 東三河: '東三河', 四日市: '四日市', 京都: '京都',
  大阪: '大阪', 神戸: '神戶', 姫路: '姬路', 加古川: '加古川', 岡山: '岡山',
  広島: '廣島', 福岡: '福岡', 佐世保: '佐世保', 飛騨: '飛驒',
}

export default function AuctionPrices() {
  const [data, setData] = useState<AuctionData>(FALLBACK)

  useEffect(() => {
    const base = process.env.NODE_ENV === 'production' ? '/meat-knowledge-hub' : ''
    fetch(`${base}/data/auction.json`)
      .then((res) => (res.ok ? res.json() : Promise.reject(new Error('no data'))))
      .then((json: AuctionData) => {
        if (json?.grades?.A5?.length) setData(json)
      })
      .catch(() => {
        /* 初期表示のまま */
      })
  }, [])

  const a4ByMarket = new Map(data.grades.A4.map((r) => [r.market, r]))
  const markets = [...data.grades.A5]
  for (const row of data.grades.A4) {
    if (!markets.some((r) => r.market === row.market)) markets.push(row)
  }

  return (
    <div>
      <p className="text-sm text-[#6B6B6B] mb-4">
        取引日：{data.date}｜和牛・去勢｜單位：{data.unit}｜
        資料來源：
        <a
          href={data.sourceUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="text-[#8B2635] underline underline-offset-4"
        >
          {data.source}
        </a>
      </p>
      <div className="overflow-x-auto">
        <table className="w-full border-collapse bg-white rounded-xl overflow-hidden text-left">
          <thead>
            <tr className="bg-[#8B2635] text-white">
              <th className="px-4 py-3 font-medium">市場</th>
              <th className="px-4 py-3 font-medium text-right">A5 頭數</th>
              <th className="px-4 py-3 font-medium text-right">A5 加重平均</th>
              <th className="px-4 py-3 font-medium text-right">A5 高–低</th>
              <th className="px-4 py-3 font-medium text-right">A4 加重平均</th>
            </tr>
          </thead>
          <tbody>
            {markets.map((row) => {
              const a5 = data.grades.A5.find((r) => r.market === row.market)
              const a4 = a4ByMarket.get(row.market)
              return (
                <tr key={row.market} className="border-t border-[#E8E4E0]">
                  <td className="px-4 py-3 font-bold text-[#8B2635]">
                    {MARKET_ZH[row.market] || row.market}
                  </td>
                  <td className="px-4 py-3 text-right">{a5 ? a5.heads : '—'}</td>
                  <td className="px-4 py-3 text-right font-bold">
                    {a5 ? a5.average.toLocaleString() : '—'}
                  </td>
                  <td className="px-4 py-3 text-right text-[#2D2D2D]/70">
                    {a5 ? `${a5.high.toLocaleString()}–${a5.low.toLocaleString()}` : '—'}
                  </td>
                  <td className="px-4 py-3 text-right">
                    {a4 ? a4.average.toLocaleString() : '—'}
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>
      <p className="text-sm text-[#6B6B6B] leading-relaxed mt-4">
        這是日本批發市場的枝肉（屠體）拍賣價，不是台灣零售部位價。
        從枝肉到你買到的牛排，還有分切損耗、運費、關稅、冷鏈與通路成本。
        當日無交易的市場不會出現在表中；網站價格與報紙等公布價格可能因彙整方法不同而有差異，
        詳情請向該市場確認。
      </p>
    </div>
  )
}
