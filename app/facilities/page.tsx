import type { Metadata } from 'next'
import Header from '../../components/Header'
import Footer from '../../components/Footer'
import FacilityPDFSection from '../../components/FacilityPDFSection'

export const metadata: Metadata = {
  title: '合格輸入設施查詢：日本、美國、澳洲核准工廠名單',
  description:
    '台灣核准輸入的日本牛肉設施 39 間、美國牛肉屠宰設施 114 間、澳洲肉品工廠 241 間，共 394 間。官方名單 PDF 線上看或下載，標明更新日期。',
  keywords: ['合格輸入設施', '日本牛肉核准設施', '美國牛肉屠宰設施', '澳洲肉品工廠', 'EV Program', '輸入查驗'],
  alternates: { canonical: '/facilities/' },
  openGraph: {
    title: '合格輸入設施查詢：日本、美國、澳洲核准工廠名單',
    description: '日本 39 間、美國 114 間、澳洲 241 間，共 394 間核准設施名單。',
    url: 'https://wagyunote.github.io/meat-knowledge-hub/facilities/',
    type: 'article',
  },
}

export default function FacilitiesPage() {
  return (
    <>
      <Header />
      <main className="pt-28 sm:pt-32">
        <div className="max-w-3xl mx-auto px-6 sm:px-10 pt-10">
          <p className="text-sm text-[#8B2635] font-medium tracking-wider mb-3">官方名單</p>
          <h1 className="font-serif-tc text-3xl sm:text-4xl font-bold leading-tight mb-6">
            合格輸入設施查詢
          </h1>
          <p className="text-base sm:text-lg leading-relaxed text-[#2D2D2D]/85">
            進口牛肉要能合法輸入台灣，生產設施必須在核准名單內。
            本頁整理日本、美國、澳洲三國的核准設施名單，共 394 間，
            每份名單標明更新日期；實際核准狀況以各國官方公告與台灣輸入查驗規定為準。
          </p>
        </div>
        <FacilityPDFSection />
      </main>
      <Footer />
    </>
  )
}
