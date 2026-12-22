'use client'

import { useState, useEffect } from 'react'
import { Menu, X, Search } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [lastUpdate, setLastUpdate] = useState('載入中')
  const [isSearchOpen, setIsSearchOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll)
    
    // 載入最後更新時間
    fetch(`${process.env.NODE_ENV === 'production' ? '/meat-knowledge-hub' : ''}/data/news.json`)
      .then(res => res.json())
      .then(data => {
        const ts = data.lastUpdate || data.updatedAt
        if (ts) {
          const d = new Date(ts)
          setLastUpdate(`${d.getFullYear()}/${String(d.getMonth()+1).padStart(2,'0')}/${String(d.getDate()).padStart(2,'0')} ${String(d.getHours()).padStart(2,'0')}:${String(d.getMinutes()).padStart(2,'0')}`)
        }
      })
      .catch(() => setLastUpdate('暫無資料'))
    
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const navItems = [
    { label: '拍賣價格', href: '/auction/' },
    { label: '子牛價格', href: '/calf/' },
    { label: '美牛價格', href: '/us-beef/' },
    { label: '澳洲價格', href: '/au-beef/' },
    { label: '屠宰手冊', href: '#handbooks' },
    { label: '分級標準', href: '#standards' },
    { label: '合格設施', href: '#facility-pdfs' },
    { label: '常見問題', href: '#faq' },
    { label: '資料來源', href: '#data-sources' },
  ]

  const searchIndex = [
    { label: '屠宰手冊下載', keywords: '手冊 pdf 分切 拆解 澳洲 美國', href: '#handbooks' },
    { label: '日本和牛子牛價格', keywords: '子牛 素牛 家畜市場 alic 宮崎 鹿兒島 北海道 價格', href: '/calf/' },
    { label: '美國牛肉價格 USDA', keywords: '美牛 美國牛肉 usda choice select prime cutout 價格', href: '/us-beef/' },
    { label: '澳洲牛肉價格 MLA', keywords: '澳洲牛肉 澳洲和牛 mla eyci feeder 價格', href: '/au-beef/' },
    { label: '日本和牛拍賣價格', keywords: '拍賣 枝肉 行情 東京 大阪 神戶 福岡 a5 a4 價格', href: '/auction/' },
    { label: 'A5 到底在評什麼', keywords: 'a5 jmga 步留 肉質等級 分級 神戶 松阪 近江', href: '/a5-grading/' },
    { label: 'BMS12 一定最好吃嗎', keywords: 'bms bms12 bms8 油花分數 怎麼選', href: '/bms/' },
    { label: '買和牛先看標籤', keywords: '標籤 個體識別番號 每公斤 價格 冷藏 冷凍 檢查', href: '/wagyu-label/' },
    { label: '合格輸入設施查詢', keywords: '合格設施 核准 工廠 名單 日本 美國 澳洲', href: '/facilities/' },
    { label: '日本和牛分級 A5 BMS', keywords: 'a5 bms jmga 步留 肉質等級 油花 神戶 松阪 近江', href: '#standards' },
    { label: '美國牛肉分級 USDA Prime', keywords: 'usda prime choice select 安格斯', href: '#standards' },
    { label: '澳洲和牛分級 M9 M12', keywords: 'aus-meat m9 m12 澳洲和牛', href: '#standards' },
    { label: '日本牛肉核准輸入設施', keywords: '日本 工廠 設施 核准 輸入 名單', href: '#facility-pdfs' },
    { label: '美國牛肉屠宰設施', keywords: '美國 usda 屠宰 設施 ev program 名單', href: '#facility-pdfs' },
    { label: '澳洲肉品工廠名單', keywords: '澳洲 工廠 核准 名單', href: '#facility-pdfs' },
    { label: '常見問題 Q&A', keywords: 'faq 血統 f1 f4 cab cl 熟度 穀飼 草飼 真空包裝', href: '#faq' },
    { label: '官方資料來源', keywords: '食肉市場 jmga 食肉通信社 家畜改良中心', href: '#data-sources' },
  ]
  const searchResults = searchQuery.trim()
    ? searchIndex.filter((item) =>
        `${item.label} ${item.keywords}`.toLowerCase().includes(searchQuery.trim().toLowerCase())
      )
    : searchIndex

  const basePath = process.env.NODE_ENV === 'production' ? '/meat-knowledge-hub' : ''

  const scrollToSection = (href: string) => {
    setIsMobileMenuOpen(false)
    setIsSearchOpen(false)
    if (href.startsWith('/')) {
      window.location.href = `${basePath}${href}`
      return
    }
    const element = document.querySelector(href)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    } else {
      window.location.href = `${basePath}/${href}`
    }
  }

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      isScrolled ? 'shadow-header' : ''
    }`}>
      {/* Top Bar */}
      <div className="bg-black/15 backdrop-blur-sm">
        <div className="max-w-[1600px] mx-auto px-6 sm:px-10 py-2 flex justify-between items-center text-xs text-white/85">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse-dot"></span>
            <span>資料最後更新：{lastUpdate}</span>
          </div>
          <div className="hidden sm:block">
            資料來源：日本食肉市場卸売協會 · 食肉通信社 · JMGA · 日本家畜改良中心
          </div>
        </div>
      </div>

      {/* Main Header */}
      <div className="gradient-meat">
        <div className="max-w-[1600px] mx-auto px-6 sm:px-10 py-4 sm:py-5">
          <div className="flex justify-between items-center">
            {/* Logo */}
            <a href={`${basePath}/`} className="flex items-center gap-3 sm:gap-4 shrink-0" aria-label="和牛肉品知識庫首頁">
              <div className="w-10 h-10 sm:w-12 sm:h-12 gradient-gold rounded-xl flex items-center justify-center text-xl sm:text-2xl shadow-lg">
                🥩
              </div>
              <div className="text-white">
                <span className="block font-serif-tc text-lg sm:text-2xl font-bold tracking-wider">和牛肉品知識庫</span>
                <span className="text-[10px] sm:text-xs opacity-80 tracking-[3px] hidden sm:block">MEAT KNOWLEDGE HUB</span>
              </div>
            </a>

            {/* Desktop Nav */}
            <nav className="hidden lg:block">
              <ul className="flex gap-5 xl:gap-7">
                {navItems.map((item) => (
                  <li key={item.href}>
                    <button
                      onClick={() => scrollToSection(item.href)}
                      className="text-white text-sm font-medium relative py-1 whitespace-nowrap hover:text-secondary transition-colors group"
                    >
                      {item.label}
                      <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-secondary transition-all group-hover:w-full"></span>
                    </button>
                  </li>
                ))}
              </ul>
            </nav>

            {/* Actions */}
            <div className="flex items-center gap-2 sm:gap-3">
              <button
                type="button"
                onClick={() => setIsSearchOpen((open) => !open)}
                aria-expanded={isSearchOpen}
                className="hidden sm:flex items-center gap-2 px-4 sm:px-6 py-2 sm:py-2.5 rounded-full border border-white/40 text-white text-sm font-medium hover:bg-white/10 transition-all"
              >
                <Search size={16} />
                <span className="hidden md:inline">搜尋</span>
              </button>
              <a
                href="https://www.facebook.com/groups/damnitwagyu"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-4 sm:px-6 py-2 sm:py-2.5 rounded-full gradient-gold text-charcoal text-sm font-medium hover:shadow-lg hover:-translate-y-0.5 transition-all"
              >
                加入靠北和牛
              </a>
              
              {/* Mobile Menu Button */}
              <button
                type="button"
                aria-label="開啟或關閉選單"
                aria-expanded={isMobileMenuOpen}
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="lg:hidden p-2 text-white"
              >
                {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Search Panel */}
      <AnimatePresence>
        {isSearchOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="gradient-meat border-t border-white/20"
          >
            <div className="max-w-[1600px] mx-auto px-6 sm:px-10 py-4">
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="搜尋：A5、BMS、日本設施、澳洲工廠、常見問題…"
                aria-label="站內搜尋"
                autoFocus
                className="w-full rounded-full px-5 py-3 text-sm text-charcoal outline-none focus:ring-2 focus:ring-secondary"
              />
              <ul className="mt-3 flex flex-wrap gap-2">
                {searchResults.length > 0 ? (
                  searchResults.map((item) => (
                    <li key={item.label}>
                      <button
                        type="button"
                        onClick={() => scrollToSection(item.href)}
                        className="px-4 py-2 rounded-full bg-white/10 border border-white/25 text-white text-sm hover:bg-white/20 transition-colors"
                      >
                        {item.label}
                      </button>
                    </li>
                  ))
                ) : (
                  <li className="text-white/80 text-sm py-2">找不到相關內容，換個關鍵字試試。</li>
                )}
              </ul>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden gradient-meat border-t border-white/20"
          >
            <nav className="max-w-[1600px] mx-auto px-6 py-4">
              <ul className="space-y-3">
                {navItems.map((item) => (
                  <li key={item.href}>
                    <button
                      onClick={() => scrollToSection(item.href)}
                      className="text-white text-base font-medium py-2 block w-full text-left"
                    >
                      {item.label}
                    </button>
                  </li>
                ))}
              </ul>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
