import type { Metadata } from 'next'
import Link from 'next/link'
import Header from '../../components/Header'
import Footer from '../../components/Footer'
import AuctionPrices from '../../components/AuctionPrices'

export const metadata: Metadata = {
  title: '日本和牛拍賣價格：各市場 A5／A4 枝肉行情',
  description:
    '日本食肉市場卸売協会會員市場最新和牛去勢 A5、A4 枝肉拍賣價：東京、大阪、神戶、福岡、仙台等市場頭數與加重平均，含稅日圓／公斤，每日同步更新，標明來源與日期。',
  keywords: ['和牛拍賣價格', '枝肉價格', 'A5價格', '東京食肉市場', '日本食肉市場卸売協会', '和牛行情'],
  alternates: { canonical: '/auction/' },
  openGraph: {
    title: '日本和牛拍賣價格：各市場 A5／A4 枝肉行情',
    description: '協會會員市場最新 A5／A4 枝肉加重平均，含稅日圓／公斤，每日同步。',
    url: 'https://wagyunote.github.io/meat-knowledge-hub/auction/',
    type: 'article',
  },
}

export default function AuctionPage() {
  return (
    <>
      <Header />
      <main className="pt-36 sm:pt-44 pb-20">
        <article className="max-w-3xl mx-auto px-6 sm:px-10">
          <p className="text-sm text-[#8B2635] font-medium tracking-wider mb-3">市場行情</p>
          <h1 className="font-serif-tc text-3xl sm:text-4xl font-bold leading-tight mb-6">
            日本和牛拍賣價格
          </h1>
          <p className="text-base sm:text-lg leading-relaxed text-[#2D2D2D]/85 mb-10">
            連接公益社團法人日本食肉市場卸賣協會「食肉市況速報」，
            顯示會員市場最新交易日的和牛去勢 A5、A4 枝肉拍賣結果。
            這是所有和牛價格的源頭：台灣零售價再怎麼變，起點都在這張表。
          </p>

          <AuctionPrices />

          <h2 className="font-serif-tc text-2xl font-bold mt-14 mb-4">怎麼看這張表</h2>
          <ul className="list-disc pl-6 space-y-2 leading-relaxed text-[#2D2D2D]/85 mb-10">
            <li>
              <strong>加重平均</strong>是依頭數加權的平均成交價，比高價、低價更能代表當日行情。
            </li>
            <li>
              <strong>頭數太少的市場</strong>（例如個位數）價格波動大，單日數字僅供參考，
              看趨勢要拉長到週平均。
            </li>
            <li>
              <strong>A5 與 A4 的價差</strong>反映市場對油花的出價；
              價差拉大時，台灣端 A5 的零售價通常跟著走。
            </li>
            <li>
              想查其他日期、等級、品種或雌牛，直接用協會的
              <a
                href="https://mmb.jmma.or.jp/report/beef_price_list/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#8B2635] underline underline-offset-4"
              >
                原始查詢系統
              </a>
              。
            </li>
          </ul>

          <div className="bg-white rounded-2xl border border-[#E8E4E0] p-6 sm:p-8 mb-10">
            <h2 className="font-serif-tc text-xl font-bold mb-3">延伸閱讀</h2>
            <ul className="space-y-2">
              <li>
                <Link href="/a5-grading/" className="text-[#8B2635] underline underline-offset-4">
                  A5 到底在評什麼？日本和牛分級完整說明
                </Link>
              </li>
              <li>
                <Link href="/bms/" className="text-[#8B2635] underline underline-offset-4">
                  BMS12 一定最好吃嗎？油花分數怎麼選
                </Link>
              </li>
              <li>
                <Link href="/wagyu-label/" className="text-[#8B2635] underline underline-offset-4">
                  買和牛先看標籤：下單前檢查清單
                </Link>
              </li>
            </ul>
          </div>

          <div className="gradient-meat rounded-2xl p-6 sm:p-8 text-white">
            <h2 className="font-serif-tc text-xl sm:text-2xl font-bold mb-2">
              拍賣價到台灣零售價，中間差多少？
            </h2>
            <p className="text-white/85 leading-relaxed mb-5">
              靠北和牛社團定期整理日本和牛雙周報，把拍賣價、部位價與台灣售價攤開對照，
              每筆價格都標明來源、日期、部位與每公斤單價。
            </p>
            <a
              href="https://www.facebook.com/groups/damnitwagyu"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block rounded-full gradient-gold text-[#2D2D2D] font-medium px-6 py-2.5 hover:shadow-lg transition-all"
            >
              加入靠北和牛
            </a>
          </div>
        </article>
      </main>
      <Footer />
    </>
  )
}
