import Link from 'next/link'

export default function NotFound() {
  return (
    <main className="min-h-screen flex items-center justify-center px-6 bg-[#FDF8F3]">
      <div className="text-center max-w-md">
        <p className="text-6xl mb-4">🥩</p>
        <h1 className="font-serif-tc text-3xl font-bold text-charcoal mb-3">找不到這個頁面</h1>
        <p className="text-warm-gray text-sm leading-relaxed mb-8">
          你要找的內容可能已經搬家，或連結有誤。回首頁可以查日本和牛分級、合格設施名單與常見問題。
        </p>
        <Link
          href="/"
          className="inline-block px-8 py-3 rounded-full gradient-meat text-white font-medium shadow-lg hover:shadow-xl transition-shadow"
        >
          回和牛肉品知識庫首頁
        </Link>
      </div>
    </main>
  )
}
