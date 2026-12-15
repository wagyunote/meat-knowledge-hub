import type { Metadata } from 'next'
import Link from 'next/link'
import Header from '../../components/Header'
import Footer from '../../components/Footer'

export const metadata: Metadata = {
  title: 'BMS12 一定最好吃嗎？和牛油花分數怎麼選',
  description:
    'BMS 是和牛油花交雜分數（1–12）。BMS 8 也能是 A5，BMS 12 油花最密但不一定最合你的吃法。依燒肉、壽喜燒、牛排不同吃法，選對 BMS 等級。',
  keywords: ['BMS', 'BMS12', 'BMS8', '和牛油花', '油花分數', 'A5 BMS', '和牛怎麼選'],
  alternates: { canonical: '/bms/' },
  openGraph: {
    title: 'BMS12 一定最好吃嗎？和牛油花分數怎麼選',
    description: 'BMS 8 也能是 A5。依吃法選油花等級，別只為數字付錢。',
    url: 'https://wagyunote.github.io/meat-knowledge-hub/bms/',
    type: 'article',
  },
}

const faqJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: 'BMS 是什麼？',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'BMS（Beef Marbling Standard）是日本和牛的油花交雜分數，1 到 12 分，在屠宰分級時依肋眼斷面的脂肪紋路密度評定，分數越高油花越密。',
      },
    },
    {
      '@type': 'Question',
      name: 'BMS 8 是 A5 嗎？',
      acceptedAnswer: {
        '@type': 'Answer',
        text: '可以。肉質等級 5 對應 BMS 8–12，只要肉色、脂肪色澤、結實度也達標，BMS 8 就是 A5。所以同樣標示 A5，油花密度和價格可以差很多，買之前要問 BMS。',
      },
    },
    {
      '@type': 'Question',
      name: 'BMS 12 一定最好吃嗎？',
      acceptedAnswer: {
        '@type': 'Answer',
        text: '不一定。BMS 12 油脂感最強，適合少量品嚐；吃燒肉或壽喜燒份量較大時，BMS 8–10 通常更耐吃、肉味更清楚。好不好吃取決於部位、切法、烹調與個人口味，不只油花分數。',
      },
    },
  ],
}

const rows = [
  { bms: 'BMS 3–4', grade: '肉質等級 3', taste: '油花適中，肉味最清楚', use: '日常燒肉、壽喜燒、火鍋' },
  { bms: 'BMS 5–7', grade: '肉質等級 4', taste: '油香與肉味平衡', use: '燒肉、牛排、壽喜燒' },
  { bms: 'BMS 8–10', grade: '肉質等級 5（A5 區間）', taste: '油脂香濃，仍吃得出肉味', use: '高級燒肉、薄切涮煮、少量牛排' },
  { bms: 'BMS 11–12', grade: '肉質等級 5（A5 頂端）', taste: '入口即化，油脂感最強', use: '少量品嚐、握壽司、炙燒' },
]

export default function BmsPage() {
  return (
    <>
      <Header />
      <main className="pt-36 sm:pt-44 pb-20">
        <article className="max-w-3xl mx-auto px-6 sm:px-10">
          <p className="text-sm text-[#8B2635] font-medium tracking-wider mb-3">油花分數</p>
          <h1 className="font-serif-tc text-3xl sm:text-4xl font-bold leading-tight mb-6">
            BMS12 一定最好吃嗎？
          </h1>
          <p className="text-base sm:text-lg leading-relaxed text-[#2D2D2D]/85 mb-10">
            BMS（Beef Marbling Standard）是日本和牛的油花交雜分數，1 到 12 分，
            在屠宰分級時看肋眼斷面的脂肪紋路密度評定。
            它是全世界最精細的油花量尺，但量尺量的是「油花多少」，不是「好不好吃」。
          </p>

          <h2 className="font-serif-tc text-2xl font-bold mt-12 mb-4">先搞懂：BMS 8 也能是 A5</h2>
          <p className="leading-relaxed text-[#2D2D2D]/85 mb-4">
            肉質等級 5 對應的 BMS 區間是 8–12。換句話說，
            一塊 BMS 8 和一塊 BMS 12，標籤上都可以寫 A5，
            但油花密度、口感與批發價格是兩個世界。
            賣家只寫 A5 不寫 BMS，消費者就無從比較——這正是價格落差最常藏身的地方。
          </p>

          <h2 className="font-serif-tc text-2xl font-bold mt-12 mb-4">依吃法選 BMS，而不是選最大值</h2>
          <div className="overflow-x-auto mb-6">
            <table className="w-full border-collapse bg-white rounded-xl overflow-hidden text-left">
              <thead>
                <tr className="bg-[#8B2635] text-white">
                  <th className="px-4 py-3 font-medium">BMS</th>
                  <th className="px-4 py-3 font-medium">對應等級</th>
                  <th className="px-4 py-3 font-medium">口感</th>
                  <th className="px-4 py-3 font-medium">適合吃法</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((row) => (
                  <tr key={row.bms} className="border-t border-[#E8E4E0] align-top">
                    <td className="px-4 py-3 font-bold text-[#8B2635] whitespace-nowrap">{row.bms}</td>
                    <td className="px-4 py-3">{row.grade}</td>
                    <td className="px-4 py-3">{row.taste}</td>
                    <td className="px-4 py-3">{row.use}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="leading-relaxed text-[#2D2D2D]/85 mb-4">
            經驗法則：份量吃得多，BMS 往下選；只吃幾口，BMS 往上選。
            燒肉一餐吃 150 克以上，BMS 12 很容易膩；
            炙燒握壽司只吃一片，BMS 12 的油脂香反而是主角。
          </p>

          <h2 className="font-serif-tc text-2xl font-bold mt-12 mb-4">油花之外，風味從哪來</h2>
          <ul className="list-disc pl-6 space-y-2 leading-relaxed text-[#2D2D2D]/85 mb-6">
            <li><strong>部位</strong>：同樣 BMS，菲力偏嫩、肋眼油香、紐約客肉味，個性完全不同。</li>
            <li><strong>脂肪品質</strong>：脂肪色澤與融點影響入口感，分級時已納入肉質等級，但標籤通常不寫。</li>
            <li><strong>熟成與保存</strong>：冷藏熟成天數、冷凍與解凍方式，對風味的影響不亞於一級 BMS 之差。</li>
            <li><strong>切法與火候</strong>：厚度、逆紋、表面焦化，決定油花是香還是膩。</li>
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
                <Link href="/wagyu-label/" className="text-[#8B2635] underline underline-offset-4">
                  買和牛先看標籤：下單前檢查清單
                </Link>
              </li>
            </ul>
          </div>

          <div className="gradient-meat rounded-2xl p-6 sm:p-8 text-white">
            <h2 className="font-serif-tc text-xl sm:text-2xl font-bold mb-2">
              A5 每公斤從兩千多到七、八千，差在哪？
            </h2>
            <p className="text-white/85 leading-relaxed mb-5">
              靠北和牛社團定期整理日本拍賣價與台灣售價，
              把 BMS、部位、產地攤開來比，每筆價格都標明來源與日期。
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
