import type { Metadata } from 'next'
import { Noto_Sans_TC, Noto_Serif_TC } from 'next/font/google'
import './globals.css'

const notoSansTC = Noto_Sans_TC({
  subsets: ['latin'],
  weight: ['300', '400', '500', '700'],
  variable: '--font-sans-tc',
  display: 'swap',
})

const notoSerifTC = Noto_Serif_TC({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-serif-tc',
  display: 'swap',
})

const siteUrl = 'https://wagyunote.github.io/meat-knowledge-hub/'
const siteTitle = '和牛肉品知識庫｜日本和牛分級、A5 BMS 與合格設施查詢'
const siteDescription =
  '和牛肉品知識庫整理日本和牛 A5 分級與 BMS 油花標準、美國 USDA 與澳洲 AUS-MEAT 分級對照、日本／美國／澳洲合格輸入設施名單、屠宰分切手冊與和牛常見問題，資料標明來源與更新日期。'

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: siteTitle,
    template: '%s｜和牛肉品知識庫 Meat Knowledge Hub',
  },
  description: siteDescription,
  keywords: [
    '日本和牛', 'A5和牛', 'BMS', '和牛分級', 'JMGA', '神戶牛', '松阪牛', '近江牛',
    '美國牛肉分級', 'USDA Prime', '澳洲和牛', 'AUS-MEAT', '合格輸入設施',
    '和牛標籤', '和牛肉品知識庫', '靠北和牛', '我的和牛筆記',
  ],
  authors: [{ name: '和牛肉品知識庫 Meat Knowledge Hub' }],
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    locale: 'zh_TW',
    url: siteUrl,
    siteName: '和牛肉品知識庫 Meat Knowledge Hub',
    title: siteTitle,
    description: siteDescription,
    images: [
      {
        url: `${siteUrl}premium-meat-cuts.png`,
        alt: '和牛肉品知識庫 Meat Knowledge Hub',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: siteTitle,
    description: siteDescription,
    images: [`${siteUrl}premium-meat-cuts.png`],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true },
  },
}

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  name: '和牛肉品知識庫 Meat Knowledge Hub',
  alternateName: 'Meat Knowledge Hub',
  url: siteUrl,
  inLanguage: 'zh-TW',
  description: siteDescription,
  publisher: {
    '@type': 'Organization',
    name: '和牛肉品知識庫 Meat Knowledge Hub',
    url: siteUrl,
    sameAs: [
      'https://www.facebook.com/groups/damnitwagyu',
      'https://www.facebook.com/groups/mywagyunotes',
      'https://github.com/wagyunote/meat-knowledge-hub',
    ],
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="zh-TW" className={`${notoSansTC.variable} ${notoSerifTC.variable}`}>
      <body className="font-sans-tc antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
      </body>
    </html>
  )
}
