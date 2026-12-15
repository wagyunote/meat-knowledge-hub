import type { Metadata } from 'next'
import Link from 'next/link'
import Header from '../../components/Header'
import Footer from '../../components/Footer'

export const metadata: Metadata = {
  title: '買和牛先看標籤：下單前檢查清單',
  description:
    '買日本和牛前先核對標籤：產地品牌、A5 等級與 BMS、部位、重量與每公斤單價、冷藏或冷凍、有效期限、個體識別番號。七項檢查，避免為模糊標示付冤枉錢。',
  keywords: ['和牛標籤', '買和牛', 'A5標籤', '個體識別番號', '和牛價格', '神戶牛標籤'],
  alternates: { canonical: '/wagyu-label/' },
  openGraph: {
    title: '買和牛先看標籤：下單前檢查清單',
    description: '產地、BMS、部位、每公斤單價、冷藏冷凍——七項檢查再下單。',
    url: 'https://wagyunote.github.io/meat-knowledge-hub/wagyu-label/',
    type: 'article',
  },
}

const checks = [
  {
    title: '1. 產地與品牌寫清楚了嗎？',
    body: '「日本和牛」只是產地國。神戶牛、松阪牛、近江牛、米澤牛都有各自的產地與認定條件，標籤應寫明品牌與產縣。只寫「頂級和牛」「嚴選和牛」而無產地資訊的，先打問號。',
  },
  {
    title: '2. 等級之外，BMS 有寫嗎？',
    body: 'A5 涵蓋 BMS 8–12，油花與價格差很多。標籤或商品頁應標示 BMS；沒寫的，結帳前先問賣家，問不到就用 BMS 8 的價格帶評估，不要用 BMS 12 的想像買單。',
  },
  {
    title: '3. 部位是哪一塊？',
    body: '菲力、肋眼、紐約客、板腱、牛小排，價格與口感天差地遠。「A5 牛排」不寫部位，等於沒寫。切法（原塊、牛排、燒肉片、火鍋片）與厚度也應標明。',
  },
  {
    title: '4. 換算成每公斤多少錢？',
    body: '100 克 499 元和 1 公斤 4,990 元是同一件事，但感覺完全不同。所有價格一律換算成每公斤，再和同部位、同 BMS 的其他賣家比。重量是淨重還是含包裝，也要確認。',
  },
  {
    title: '5. 冷藏還是冷凍？',
    body: '日本和牛進口有冷藏與冷凍兩種，口感與保存期不同，價格也不同。標示「冷藏」卻以冷凍出貨、或解凍後再販售未標示，都是常見爭議點，下單前確認出貨狀態。',
  },
  {
    title: '6. 有效期限與保存方式',
    body: '看製造日期、有效期限與保存溫度。冷藏肉保存期短，收到後幾天內要吃完；冷凍肉則看冷凍日期。日期標示模糊或只寫「新鮮直送」的，要求賣家補齊。',
  },
  {
    title: '7. 個體識別番號（耳標號）',
    body: '日本牛肉有個體識別制度，每頭牛都有 10 位數的個體識別番號，可在日本家畜改良中心網站查詢出生地、飼養地與屠宰資訊。能提供號碼的賣家，來源通常經得起查。',
  },
]

export default function WagyuLabelPage() {
  return (
    <>
      <Header />
      <main className="pt-36 sm:pt-44 pb-20">
        <article className="max-w-3xl mx-auto px-6 sm:px-10">
          <p className="text-sm text-[#8B2635] font-medium tracking-wider mb-3">消費檢查</p>
          <h1 className="font-serif-tc text-3xl sm:text-4xl font-bold leading-tight mb-6">
            買和牛先看標籤
          </h1>
          <p className="text-base sm:text-lg leading-relaxed text-[#2D2D2D]/85 mb-10">
            同樣寫著 A5，台灣市場每公斤從兩千多元到七、八千元都有。
            價差本身不一定是坑，資訊不透明才是。下單前用下面七項核對標籤與商品頁，
            缺哪一項，就先問清楚再付錢。
          </p>

          <div className="space-y-4 mb-12">
            {checks.map((check) => (
              <section
                key={check.title}
                className="bg-white rounded-xl border border-[#E8E4E0] px-5 py-4 sm:px-6 sm:py-5"
              >
                <h2 className="font-serif-tc text-lg sm:text-xl font-bold mb-2">{check.title}</h2>
                <p className="leading-relaxed text-[#2D2D2D]/85">{check.body}</p>
              </section>
            ))}
          </div>

          <h2 className="font-serif-tc text-2xl font-bold mt-12 mb-4">一句話版本</h2>
          <p className="leading-relaxed text-[#2D2D2D]/85 mb-10">
            產地品牌、A5 與 BMS、部位、每公斤單價、冷藏或冷凍、效期、個體識別番號——
            七項都寫清楚的賣家，價格通常也經得起比較；
            七項缺一半以上的，再便宜都要先想一想。
          </p>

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
                <a
                  href="https://www.id.nlbc.go.jp/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#8B2635] underline underline-offset-4"
                >
                  日本家畜改良中心（個體識別番號查詢）
                </a>
              </li>
            </ul>
          </div>

          <div className="gradient-meat rounded-2xl p-6 sm:p-8 text-white">
            <h2 className="font-serif-tc text-xl sm:text-2xl font-bold mb-2">
              標籤看不懂？貼出來一起看
            </h2>
            <p className="text-white/85 leading-relaxed mb-5">
              靠北和牛社團專門檢視和牛標籤與價格標示，
              把你看到的標籤貼出來，社團一起核對產地、等級與價格是否合理。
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
