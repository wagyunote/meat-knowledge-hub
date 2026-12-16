import type { Metadata } from 'next'
import Link from 'next/link'
import Header from '../../components/Header'
import Footer from '../../components/Footer'
import CalfPrices from '../../components/CalfPrices'

export const metadata: Metadata = {
  title: '日本和牛子牛價格：全國主要家畜市場行情',
  description:
    '日本農畜産業振興機構（ALIC）每週速報：黑毛和種子牛（素牛）全國主要家畜市場平均成交價、前回比、成交頭數與成立率，含稅千円／頭，標明來源與公表日期。',
  keywords: ['子牛價格', '和牛子牛', '素牛價格', '家畜市場', 'ALIC', '和牛行情'],
  alternates: { canonical: '/calf/' },
  openGraph: {
    title: '日本和牛子牛價格：全國主要家畜市場行情',
    description: 'ALIC 每週速報：全國主要市場黑毛和種子牛平均價與前回比，含稅千円／頭。',
    url: 'https://wagyunote.github.io/meat-knowledge-hub/calf/',
    type: 'article',
  },
}

export default function CalfPage() {
  return (
    <>
      <Header />
      <main className="pt-36 sm:pt-44 pb-20">
        <article className="max-w-3xl mx-auto px-6 sm:px-10">
          <p className="text-sm text-[#8B2635] font-medium tracking-wider mb-3">市場行情</p>
          <h1 className="font-serif-tc text-3xl sm:text-4xl font-bold leading-tight mb-6">
            日本和牛子牛價格
          </h1>
          <p className="text-base sm:text-lg leading-relaxed text-[#2D2D2D]/85 mb-10">
            子牛是育肥的起點：一頭子牛買進的價格，決定了兩年後枝肉的成本底線。
            本頁連接日本農畜産業振興機構（ALIC）每週速報，
            顯示當月已開催的主要家畜市場黑毛和種子牛平均成交價。
          </p>

          <CalfPrices />

          <h2 className="font-serif-tc text-2xl font-bold mt-14 mb-4">怎麼看這張表</h2>
          <ul className="list-disc pl-6 space-y-2 leading-relaxed text-[#2D2D2D]/85 mb-10">
            <li>
              <strong>平均價是每頭價格</strong>（千円／頭，含稅），不是每公斤；
              各市場子牛的日齡與體重不同，跨市場比較要留意。
            </li>
            <li>
              <strong>前回比</strong>是與該市場前一次開催（多為上個月）的增減率，
              連續幾個月同方向，比單月數字更能看出趨勢。
            </li>
            <li>
              <strong>成立率</strong>低於九成，通常代表賣方開價與買方出價差距大；
              成立率接近 100% 且價格上漲，是需求強的訊號。
            </li>
            <li>
              子牛價上漲的影響有時間差：現在買進的子牛約兩年後才出欄，
              所以子牛行情看的是<strong>未來的供給成本</strong>，不是今天的零售價。
            </li>
          </ul>

          <h2 className="font-serif-tc text-2xl font-bold mt-14 mb-4">價格鏈：子牛 → 枝肉 → 台灣零售</h2>
          <p className="leading-relaxed text-[#2D2D2D]/85 mb-10">
            和牛價格有三個源頭數字：子牛價（本頁）決定育肥成本，
            <Link href="/auction/" className="text-[#8B2635] underline underline-offset-4">
              枝肉拍賣價
            </Link>
            決定進口成本，台灣零售價則再加上運輸、關稅、損耗與通路毛利。
            三個數字一起看，才能判斷台灣端的價格是跟著源頭走，還是中間被加了不合理的價。
          </p>
        </article>
      </main>
      <Footer />
    </>
  )
}
