'use client'

import { useEffect, useState } from 'react'

type Primal = { primal: string; choice: number; select: number }
type Data = {
  date: string; source: string; sourceUrl: string; unit: string
  choice: number; select: number; choiceChange: number | null; selectChange: number | null
  spread: number; totalLoads: number; primals: Primal[]
}

const PRIMAL_ZH: Record<string, string> = {
  Rib: '肋排 Rib', Chuck: '肩胛 Chuck', Round: '後腿 Round', Loin: '腰肉 Loin',
  Brisket: '牛腩 Brisket', 'Short Plate': '牛腹 Short Plate', Flank: '側腹 Flank',
}

export default function UsBeefPrices() {
  const [data, setData] = useState<Data | null>(null)
  const [failed, setFailed] = useState(false)
  useEffect(() => {
    const base = process.env.NODE_ENV === 'production' ? '/meat-knowledge-hub' : ''
    fetch(`${base}/data/us-beef.json`)
      .then((r) => (r.ok ? r.json() : Promise.reject(new Error('no data'))))
      .then((j: Data) => (j?.primals?.length ? setData(j) : setFailed(true)))
      .catch(() => setFailed(true))
  }, [])
  if (!data) return <p className="text-sm text-[#6B6B6B]">{failed ? '美牛價格資料暫時讀不到，請稍後再試。' : '美牛價格載入中…'}</p>
  const chg = (v: number | null) => (v == null ? '' : `（${v > 0 ? '+' : ''}${v.toFixed(2)}）`)
  return (
    <div>
      <p className="text-sm text-[#6B6B6B] mb-4">
        報告日：{data.date}（下午盤）｜單位：{data.unit}｜資料來源：
        <a href={data.sourceUrl} target="_blank" rel="noopener noreferrer" className="text-[#8B2635] underline underline-offset-4">
          USDA AMS 盒裝牛肉每日報告 LM_XB403
        </a>
      </p>
      <p className="mb-6 text-base leading-relaxed">
        Choice cutout <strong className="text-[#8B2635]">{data.choice.toFixed(2)}</strong>{chg(data.choiceChange)}、
        Select <strong className="text-[#8B2635]">{data.select.toFixed(2)}</strong>{chg(data.selectChange)}，
        Choice/Select 價差 <strong>{data.spread.toFixed(2)}</strong> 美元/100磅，當日成交 {data.totalLoads} 車。
      </p>
      <div className="overflow-x-auto">
        <table className="w-full border-collapse bg-white rounded-xl overflow-hidden text-left">
          <thead>
            <tr className="bg-[#8B2635] text-white">
              <th className="px-4 py-3 font-medium">部位 Primal</th>
              <th className="px-4 py-3 font-medium text-right">Choice</th>
              <th className="px-4 py-3 font-medium text-right">Select</th>
            </tr>
          </thead>
          <tbody>
            {data.primals.map((p) => (
              <tr key={p.primal} className="border-t border-[#E8E4E0]">
                <td className="px-4 py-3 font-bold text-[#8B2635]">{PRIMAL_ZH[p.primal] || p.primal}</td>
                <td className="px-4 py-3 text-right font-bold">{p.choice.toFixed(2)}</td>
                <td className="px-4 py-3 text-right">{p.select.toFixed(2)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="text-sm text-[#6B6B6B] mt-4 leading-relaxed">
        註：cutout 是 USDA 依當日盒裝分切肉成交價與平均出肉率推算的整體批發價值（600–900 磅級距），
        不是單一部位售價；換算每公斤約除以 0.4536 再除以 100。
      </p>
    </div>
  )
}
