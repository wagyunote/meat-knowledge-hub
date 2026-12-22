'use client'

import { useEffect, useState } from 'react'

type Row = { indicator: string; price: number; changePct: number | null; unit: string }
type Data = {
  publishedAt: string; source: string; sourceUrl: string; unit: string
  yardings: number | null; rows: Row[]
}

const ZH: Record<string, string> = {
  'Eastern Young Cattle Indicator': '東部青年牛 EYCI',
  'National Young Cattle Indicator': '全國青年牛 NYCI',
  'Restocker Yearling Steer Indicator': '補欄一歲閹牛',
  'Restocker Yearling Heifer Indicator': '補欄一歲母牛',
  'Feeder Steer Indicator': '育肥閹牛 Feeder Steer',
  'Feeder Heifer Indicator': '育肥母牛 Feeder Heifer',
  'Heavy Steer Indicator': '重型閹牛 Heavy Steer',
  'Processor Cow Indicator': '加工母牛 Processor Cow',
}

export default function AuBeefPrices() {
  const [data, setData] = useState<Data | null>(null)
  const [failed, setFailed] = useState(false)
  useEffect(() => {
    const base = process.env.NODE_ENV === 'production' ? '/meat-knowledge-hub' : ''
    fetch(`${base}/data/au-beef.json`)
      .then((r) => (r.ok ? r.json() : Promise.reject(new Error('no data'))))
      .then((j: Data) => (j?.rows?.length ? setData(j) : setFailed(true)))
      .catch(() => setFailed(true))
  }, [])
  if (!data) return <p className="text-sm text-[#6B6B6B]">{failed ? '澳洲價格資料暫時讀不到，請稍後再試。' : '澳洲價格載入中…'}</p>
  return (
    <div>
      <p className="text-sm text-[#6B6B6B] mb-4">
        MLA 公布日：{data.publishedAt}｜單位：{data.unit}｜資料來源：
        <a href={data.sourceUrl} target="_blank" rel="noopener noreferrer" className="text-[#8B2635] underline underline-offset-4">
          MLA 每週牛羊市場報告
        </a>
      </p>
      {data.yardings != null && (
        <p className="mb-6 text-base leading-relaxed">
          本週全國拍賣場進場 <strong>{data.yardings.toLocaleString()} 頭</strong>。
        </p>
      )}
      <div className="overflow-x-auto">
        <table className="w-full border-collapse bg-white rounded-xl overflow-hidden text-left">
          <thead>
            <tr className="bg-[#8B2635] text-white">
              <th className="px-4 py-3 font-medium">指標</th>
              <th className="px-4 py-3 font-medium text-right">價格</th>
              <th className="px-4 py-3 font-medium text-right">週變化</th>
              <th className="px-4 py-3 font-medium">單位</th>
            </tr>
          </thead>
          <tbody>
            {data.rows.map((r) => (
              <tr key={r.indicator} className="border-t border-[#E8E4E0]">
                <td className="px-4 py-3 font-bold text-[#8B2635]">{ZH[r.indicator] || r.indicator}</td>
                <td className="px-4 py-3 text-right font-bold">{r.price.toLocaleString()}</td>
                <td className={`px-4 py-3 text-right ${r.changePct != null && r.changePct < 0 ? 'text-[#2E7D32]' : 'text-[#8B2635]'}`}>
                  {r.changePct == null ? '—' : `${r.changePct > 0 ? '+' : ''}${r.changePct.toFixed(1)}%`}
                </td>
                <td className="px-4 py-3 text-sm text-[#6B6B6B]">{r.unit}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="text-sm text-[#6B6B6B] mt-4 leading-relaxed">
        註：MLA 指標是澳洲一般肉牛的拍賣場價格（活重 lwt／屠體重 cwt），
        不是澳洲和牛的合約價格；澳洲和牛多為品牌合約制，沒有公開免費報價。
        指標反映的是澳洲牛隻供給與育肥成本的大方向。
      </p>
    </div>
  )
}
