import type { Metadata } from 'next'
import Link from 'next/link'
import Header from '../../components/Header'
import Footer from '../../components/Footer'
import AuBeefPrices from '../../components/AuBeefPrices'

export const metadata: Metadata = {
  title: '澳洲牛肉價格：MLA 牛價指標每週行情',
  description:
    'Meat & Livestock Australia（MLA）每週市場報告：育肥牛、重型閹牛、加工母牛等官方牛價指標與全國進場頭數，澳分/公斤，標明來源與公布日期。',
  keywords: ['澳洲牛肉價格', '澳洲和牛', 'MLA', 'EYCI', 'feeder steer', '牛價指標'],
  alternates: { canonical: '/au-beef/' },
  openGraph: {
    title: '澳洲牛肉價格：MLA 牛價指標每週行情',
    description: 'MLA 每週官方牛價指標，澳分/公斤。',
    url: 'https://wagyunote.github.io/meat-knowledge-hub/au-beef/',
    type: 'article',
  },
}

export default function AuBeefPage() {
  return (
    <>
      <Header />
      <main className="pt-36 sm:pt-44 pb-20">
        <article className="max-w-3xl mx-auto px-6 sm:px-10">
          <p className="text-sm text-[#8B2635] font-medium tracking-wider mb-3">市場行情</p>
          <h1 className="font-serif-tc text-3xl sm:text-4xl font-bold leading-tight mb-6">澳洲牛肉價格</h1>
          <p className="text-base sm:text-lg leading-relaxed text-[#2D2D2D]/85 mb-10">
            澳洲牛價的官方風向球是 MLA 每週公布的拍賣場指標。
            本頁整理育肥牛、補欄牛與加工母牛等指標，反映澳洲牛隻供給與育肥成本。
          </p>
          <AuBeefPrices />
          <h2 className="font-serif-tc text-2xl font-bold mt-14 mb-4">怎麼看這張表</h2>
          <ul className="list-disc pl-6 space-y-2 leading-relaxed text-[#2D2D2D]/85 mb-10">
            <li><strong>這是一般肉牛指標，不是澳洲和牛價</strong>：澳洲和牛多為品牌合約制，沒有公開報價；指標看的是供給大方向。</li>
            <li><strong>Feeder Steer</strong> 是進育肥場的牛價，最接近未來牛肉成本；<strong>補欄牛</strong>漲，代表牧場搶牛回放牧。</li>
            <li><strong>活重（lwt）與屠體重（cwt）不能直接比</strong>：屠體重價格數字會明顯高於活重。</li>
            <li>與<Link href="/us-beef/" className="text-[#8B2635] underline underline-offset-4">美國牛肉價格</Link>、<Link href="/auction/" className="text-[#8B2635] underline underline-offset-4">日本枝肉拍賣價</Link>對照，就是三大進口來源的成本地圖。</li>
          </ul>
        </article>
      </main>
      <Footer />
    </>
  )
}
