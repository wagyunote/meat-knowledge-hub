import type { Metadata } from 'next'
import Link from 'next/link'
import Header from '../../components/Header'
import Footer from '../../components/Footer'
import UsBeefPrices from '../../components/UsBeefPrices'

export const metadata: Metadata = {
  title: '美國牛肉價格：USDA Choice／Select 盒裝牛肉行情',
  description:
    'USDA AMS 每日盒裝牛肉報告（LM_XB403）：Choice 與 Select cutout 批發價、價差與七大部位 primal 價格，美元/100磅，標明來源與報告日期。',
  keywords: ['美國牛肉價格', '美牛價格', 'USDA', 'Choice', 'Select', 'boxed beef', 'cutout'],
  alternates: { canonical: '/us-beef/' },
  openGraph: {
    title: '美國牛肉價格：USDA Choice／Select 盒裝牛肉行情',
    description: 'USDA 每日 Choice/Select cutout 與部位批發價，美元/100磅。',
    url: 'https://wagyunote.github.io/meat-knowledge-hub/us-beef/',
    type: 'article',
  },
}

export default function UsBeefPage() {
  return (
    <>
      <Header />
      <main className="pt-36 sm:pt-44 pb-20">
        <article className="max-w-3xl mx-auto px-6 sm:px-10">
          <p className="text-sm text-[#8B2635] font-medium tracking-wider mb-3">市場行情</p>
          <h1 className="font-serif-tc text-3xl sm:text-4xl font-bold leading-tight mb-6">美國牛肉價格</h1>
          <p className="text-base sm:text-lg leading-relaxed text-[#2D2D2D]/85 mb-10">
            台灣進口美牛的成本源頭，就是 USDA 每天公布的盒裝牛肉 cutout。
            本頁連接 USDA AMS 每日下午報告，顯示 Choice 與 Select 的整體批發價值與七大部位價格。
          </p>
          <UsBeefPrices />
          <h2 className="font-serif-tc text-2xl font-bold mt-14 mb-4">怎麼看這張表</h2>
          <ul className="list-disc pl-6 space-y-2 leading-relaxed text-[#2D2D2D]/85 mb-10">
            <li><strong>Choice／Select 是分級</strong>，不是品牌；Prime 量少不在這份每日 cutout 裡。</li>
            <li><strong>Choice/Select 價差</strong>拉大，代表市場願意為油花多付錢；縮小則是低價需求主導。</li>
            <li><strong>部位價差極大</strong>：肋排（Rib）可以是側腹（Flank）的四倍以上，買「美牛」先問部位與等級。</li>
            <li>與<Link href="/auction/" className="text-[#8B2635] underline underline-offset-4">日本枝肉拍賣價</Link>、<Link href="/au-beef/" className="text-[#8B2635] underline underline-offset-4">澳洲牛價指標</Link>對照，就是三大進口來源的成本地圖。</li>
          </ul>
        </article>
      </main>
      <Footer />
    </>
  )
}
