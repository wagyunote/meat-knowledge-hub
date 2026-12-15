import type { Metadata } from 'next'
import Link from 'next/link'
import Header from '../../components/Header'
import Footer from '../../components/Footer'

export const metadata: Metadata = {
  title: 'A5 到底在評什麼？日本和牛分級完整說明',
  description:
    '日本和牛 A5 的 A 是步留等級、5 是肉質等級。一次看懂 JMGA 分級制度：油花交雜（BMS）、肉色、脂肪色澤、結實度四項評分，以及 A5、A4、A3 的差別。',
  keywords: ['A5和牛', '日本和牛分級', 'JMGA', '步留等級', '肉質等級', 'BMS', 'A5是什麼意思'],
  alternates: { canonical: '/a5-grading/' },
  openGraph: {
    title: 'A5 到底在評什麼？日本和牛分級完整說明',
    description: 'A 是步留等級、5 是肉質等級。看懂 JMGA 四項評分與 A5、A4、A3 的差別。',
    url: 'https://wagyunote.github.io/meat-knowledge-hub/a5-grading/',
    type: 'article',
  },
}

const faqJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: 'A5 的 A 和 5 分別是什麼意思？',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'A 是步留等級（A、B、C），代表一頭牛能取出的肉量比例，A 最高；5 是肉質等級（1–5），由油花交雜、肉色、脂肪色澤與結實度四項評定，5 最高。A5 就是兩項都拿最高。',
      },
    },
    {
      '@type': 'Question',
      name: 'A5 一定比 A4 好吃嗎？',
      acceptedAnswer: {
        '@type': 'Answer',
        text: '不一定。等級評的是油花量與外觀條件，不是風味本身。A4 油花較少、肉味較明顯，連吃多塊比較不膩；A5 適合少量品嚐油脂香氣。部位與烹調方式的影響往往比一級之差更大。',
      },
    },
    {
      '@type': 'Question',
      name: 'BMS 和 A5 是什麼關係？',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'BMS 是油花交雜分數（1–12），是肉質等級的評分項目之一。肉質等級 5 對應 BMS 8–12，所以同樣是 A5，BMS 8 和 BMS 12 的油花密度差很多，價格也差很多。',
      },
    },
  ],
}

export default function A5GradingPage() {
  return (
    <>
      <Header />
      <main className="pt-36 sm:pt-44 pb-20">
        <article className="max-w-3xl mx-auto px-6 sm:px-10">
          <p className="text-sm text-[#8B2635] font-medium tracking-wider mb-3">日本和牛分級</p>
          <h1 className="font-serif-tc text-3xl sm:text-4xl font-bold leading-tight mb-6">
            A5 到底在評什麼？
          </h1>
          <p className="text-base sm:text-lg leading-relaxed text-[#2D2D2D]/85 mb-10">
            買日本和牛時最常看到的「A5」，其實是兩個分數拼起來的：
            <strong>A 是步留等級</strong>，<strong>5 是肉質等級</strong>。
            這套制度由日本食肉格付協會（JMGA）制定，在屠宰場由專業格付員逐頭評定。
            看懂這兩個字元，你就知道自己多付的錢買到了什麼。
          </p>

          <h2 className="font-serif-tc text-2xl font-bold mt-12 mb-4">A：步留等級，看的是「能出多少肉」</h2>
          <p className="leading-relaxed text-[#2D2D2D]/85 mb-4">
            步留等級分 A、B、C 三級，依枝肉重量與各部位面積估算可食肉的比例，
            A 最高、C 最低。它反映的是生產效率，跟好不好吃沒有直接關係——
            同樣一塊菲力，A5 和 B5 的肉質等級相同，差別只在整頭牛的出肉率。
          </p>

          <h2 className="font-serif-tc text-2xl font-bold mt-12 mb-4">5：肉質等級，四項一起評</h2>
          <p className="leading-relaxed text-[#2D2D2D]/85 mb-4">
            肉質等級 1–5 由四個項目共同決定，取其中最低的一項為最終等級：
          </p>
          <ul className="space-y-3 mb-6">
            <li className="bg-white rounded-xl border border-[#E8E4E0] px-5 py-4">
              <strong>油花交雜（BMS 1–12）</strong>
              <span className="block text-sm text-[#2D2D2D]/75 mt-1">
                肋眼斷面的脂肪紋路密度。肉質等級 5 對應 BMS 8–12，4 對應 5–7，3 對應 3–4。
              </span>
            </li>
            <li className="bg-white rounded-xl border border-[#E8E4E0] px-5 py-4">
              <strong>肉色（BCS 1–7）</strong>
              <span className="block text-sm text-[#2D2D2D]/75 mt-1">
                肉的鮮紅程度，太深或太淡都會扣分。
              </span>
            </li>
            <li className="bg-white rounded-xl border border-[#E8E4E0] px-5 py-4">
              <strong>脂肪色澤（BFS 1–7）</strong>
              <span className="block text-sm text-[#2D2D2D]/75 mt-1">
                脂肪以潔白有光澤為佳，偏黃會扣分。
              </span>
            </li>
            <li className="bg-white rounded-xl border border-[#E8E4E0] px-5 py-4">
              <strong>結實度與紋理</strong>
              <span className="block text-sm text-[#2D2D2D]/75 mt-1">
                肉質緊實、紋理細緻者得分較高。
              </span>
            </li>
          </ul>
          <p className="leading-relaxed text-[#2D2D2D]/85 mb-4">
            所以「A5」只保證四項都在最高區間，不保證油花最密。
            BMS 8 和 BMS 12 都可以是 A5，但價格可能差一倍以上。
            只看 A5 不問 BMS，是買和牛最常見的資訊落差。
          </p>

          <h2 className="font-serif-tc text-2xl font-bold mt-12 mb-4">15 種等級怎麼看</h2>
          <div className="overflow-x-auto mb-6">
            <table className="w-full text-center border-collapse bg-white rounded-xl overflow-hidden">
              <thead>
                <tr className="bg-[#8B2635] text-white">
                  <th className="px-4 py-3 font-medium">步留＼肉質</th>
                  <th className="px-4 py-3 font-medium">5</th>
                  <th className="px-4 py-3 font-medium">4</th>
                  <th className="px-4 py-3 font-medium">3</th>
                  <th className="px-4 py-3 font-medium">2</th>
                  <th className="px-4 py-3 font-medium">1</th>
                </tr>
              </thead>
              <tbody>
                {['A', 'B', 'C'].map((row) => (
                  <tr key={row} className="border-t border-[#E8E4E0]">
                    <th className="px-4 py-3 font-medium bg-[#FDF8F3]">{row}</th>
                    {[5, 4, 3, 2, 1].map((col) => (
                      <td
                        key={col}
                        className={`px-4 py-3 ${row === 'A' && col === 5 ? 'font-bold text-[#8B2635]' : ''}`}
                      >
                        {row}
                        {col}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="leading-relaxed text-[#2D2D2D]/85 mb-4">
            實務上市場流通以 A5、A4、A3 為主。A3 油花適中、肉味清楚，
            其實是很多日本人日常吃壽喜燒和燒肉的選擇；A5 更適合少量、慢吃的場合。
          </p>

          <h2 className="font-serif-tc text-2xl font-bold mt-12 mb-4">買之前，先問這三件事</h2>
          <ol className="list-decimal pl-6 space-y-2 leading-relaxed text-[#2D2D2D]/85 mb-10">
            <li>BMS 是多少？同樣 A5，BMS 8 與 12 不是同一個價格帶。</li>
            <li>哪個部位？菲力、肋眼、紐約客的油花分布與口感完全不同。</li>
            <li>產地與品牌？神戶牛、松阪牛、近江牛都有各自的認定條件，不等於 A5 就自動成立。</li>
          </ol>

          <div className="bg-white rounded-2xl border border-[#E8E4E0] p-6 sm:p-8 mb-10">
            <h2 className="font-serif-tc text-xl font-bold mb-3">延伸閱讀</h2>
            <ul className="space-y-2">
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
              <li>
                <a
                  href="https://www.jmga.or.jp/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#8B2635] underline underline-offset-4"
                >
                  JMGA 日本食肉格付協會（官方分級標準）
                </a>
              </li>
            </ul>
          </div>

          <div className="gradient-meat rounded-2xl p-6 sm:p-8 text-white">
            <h2 className="font-serif-tc text-xl sm:text-2xl font-bold mb-2">
              想看真實價格，再決定買哪一級？
            </h2>
            <p className="text-white/85 leading-relaxed mb-5">
              靠北和牛社團定期整理日本和牛拍賣價格與台灣售價對照，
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
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
    </>
  )
}
