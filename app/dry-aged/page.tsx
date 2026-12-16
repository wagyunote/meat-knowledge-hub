import type { Metadata } from 'next'
import Link from 'next/link'
import Header from '../../components/Header'
import Footer from '../../components/Footer'

export const metadata: Metadata = {
  title: '乾式熟成是什麼？澳洲、美國、日本乾熟牛肉完整對照',
  description:
    '乾式熟成（dry-aged beef）不是放越久越好。澳洲 MLA 研究最佳點約 35 天，美國 Prime 與 American Wagyu 做 30／45／60 天階梯，日本黑毛和牛約 30 天且「熟成肉」無法規統一定義。溫度、濕度、損耗成本與三國制度一次看懂。',
  keywords: [
    '乾式熟成',
    '乾熟牛肉',
    'dry aged beef',
    '熟成肉',
    '澳洲乾熟',
    '美國乾熟牛排',
    '日本熟成和牛',
    'AgingBeef',
    '乾熟天數',
  ],
  alternates: { canonical: '/dry-aged/' },
  openGraph: {
    title: '乾式熟成是什麼？澳洲、美國、日本乾熟牛肉完整對照',
    description: '28–35 天是三國共同甜蜜點。天數、損耗與制度差異，買之前先看懂。',
    url: 'https://wagyunote.github.io/meat-knowledge-hub/dry-aged/',
    type: 'article',
  },
}

const faqJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: '乾式熟成幾天最好吃？',
      acceptedAnswer: {
        '@type': 'Answer',
        text: '多數商業產品與研究的甜蜜點約 28–35 天。澳洲 MLA 研究中，乾熟 35 天的感官總分最佳；45 天以上風味更強、更具發酵感，但失重、修清損耗與價格同步上升，未必更合多數人的口味。',
      },
    },
    {
      '@type': 'Question',
      name: '乾式熟成和濕式熟成差在哪？',
      acceptedAnswer: {
        '@type': 'Answer',
        text: '乾熟是把帶骨大部位不包裝、放在控溫控濕且有氣流的熟成室中，水分蒸發並形成乾殼，風味濃縮、帶堅果與奶油香；濕熟是真空包裝冷藏，幾乎不失重，嫩度改善但風味較接近新鮮肉，可能帶真空袋酸味。',
      },
    },
    {
      '@type': 'Question',
      name: '為什麼乾熟牛排比較貴？',
      acceptedAnswer: {
        '@type': 'Answer',
        text: '主要是損耗與時間成本。水分蒸發加上修清乾殼，總損耗 20% 時每公斤可售成本約為原塊的 1.25 倍，損耗 30% 約 1.43 倍，還未計人工、熟成室租金與資金成本。',
      },
    },
    {
      '@type': 'Question',
      name: '日本的「熟成肉」都是乾式熟成嗎？',
      acceptedAnswer: {
        '@type': 'Answer',
        text: '不一定。日本「熟成肉」沒有全國統一的法律定義，濕式熟成、二段式熟成與乾式熟成都可能被稱為熟成。購買時要問清楚：是不是乾熟、熟成幾天、在什麼條件的熟成庫管理。',
      },
    },
    {
      '@type': 'Question',
      name: '乾熟室的鹽牆有用嗎？',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'MLA 指引認為鹽牆主要是行銷用途。鹽能吸濕、可能降低濕度，但無法維持或控制濕度，不能單獨用來做濕度控制，鹽磚也會隨時間劣化需要更換。',
      },
    },
    {
      '@type': 'Question',
      name: '乾熟肉表面有黴菌還能吃嗎？',
      acceptedAnswer: {
        '@type': 'Answer',
        text: '要看範圍與製程紀錄。MLA 指引：在 -0.5～3°C、濕度 75–85% 下，肉上常見黴菌無法產生黴菌毒素；小範圍黴斑可修清去除，大範圍發黴應整塊丟棄並重新驗證製程。溫度達 4°C 以上，黴菌就可能產生毒素。家庭環境無法判斷，應直接丟棄。',
      },
    },
    {
      '@type': 'Question',
      name: 'A5 和牛適合乾式熟成嗎？',
      acceptedAnswer: {
        '@type': 'Answer',
        text: '可以，但未必是最佳原料。脂肪比例太高時赤身比例低、修清損耗與脂肪氧化管理更困難；日本專門店常使用赤身質 A3–A4 黑毛和牛，追求脂肪香與胺基酸鮮味的平衡，而不是油花最大值。',
      },
    },
  ],
}

const paramRows = [
  { item: '溫度', value: '-0.5～3°C', note: '肉表面不超過 3°C 是食品安全關鍵' },
  { item: '相對濕度', value: '75–85%', note: '日本業者有用到 60–80%；太低損耗大、太高不易形成乾殼' },
  { item: '風速', value: '0.2–0.5 m/s', note: '讓表面均勻乾燥、形成保護性乾殼' },
  { item: '原料', value: '帶骨大部位、脂肪覆蓋足夠', note: '肋眼、紐約客、丁骨最常見；菲力通常不適合久熟' },
  { item: '天數', value: '14～90 天以上', note: '商業主流 21–35 天，45 天以上屬風味型產品' },
]

const dayRows = [
  { days: '14–21 天', taste: '嫩度明顯改善，風味接近新鮮肉、帶一點堅果感', who: '第一次吃乾熟的人' },
  { days: '28–35 天', taste: '經典乾熟風味：堅果、奶油、蘑菇、濃縮肉香', who: '多數牛排愛好者，研究中的最佳點' },
  { days: '45–60 天', taste: '風味更強、更土、更具發酵感', who: '喜歡重口味與藍紋乳酪調性的人' },
  { days: '65–90 天以上', taste: '收藏型風味，損耗與價格都很高', who: '特定品牌與主廚的限量產品' },
]

const countryRows = [
  {
    country: '澳洲',
    system: '制度化程度最高：MLA 乾熟安全生產指引＋各州技術指引',
    material: '穀飼 Angus、澳洲和牛、草飼牛',
    days: '28–45 天（研究最佳 35 天）',
    point: '產地品牌＋研究背書，精品肉舖玻璃熟成室',
  },
  {
    country: '美國',
    system: 'FSIS 衛生框架＋業者天數標示，無全國統一乾熟天數標準',
    material: 'USDA Prime、Black Angus、American Wagyu',
    days: '30／45／60 天階梯，極端 90 天以上',
    point: '等級＋部位＋天數階梯，牛排館傳統',
  },
  {
    country: '日本',
    system: '「熟成肉」無全國統一法律定義，濕熟與乾熟容易混用',
    material: '黑毛和牛（A3–A5）、進口牛',
    days: '約 30 天前後',
    point: '和牛脂肪香與鮮味平衡，燒肉薄切與牛排並行',
  },
]

const sources = [
  {
    label: 'MLA《Guidelines for the safe production of dry aged meat》（2019）',
    href: 'http://mla.com.au/globalassets/mla-corporate/research-and-development/program-areas/food-safety/brochures/guidelines-for-the-safe-production-of-dry-aged-meat.pdf',
  },
  {
    label: 'Safe Food Victoria 牛肉熟成技術指引',
    href: 'https://www.safefood.vic.gov.au/ageing-beef-technical-guideline',
  },
  {
    label: 'MLA／墨爾本大學乾熟品質與售出率研究（2017）',
    href: 'https://www.mla.com.au/contentassets/605aa87994db47a590e739f71704d49b/v.rmh.0035_-_final_report.pdf',
  },
  {
    label: 'EFSA 熟成肉微生物安全評估（2023）',
    href: 'https://efsa.onlinelibrary.wiley.com/doi/10.2903/j.efsa.2023.7745',
  },
  {
    label: '厚生勞動省審議會資料：熟成肉無統一定義（2016）',
    href: 'https://www.mhlw.go.jp/stf/shingi2/0000112584.html',
  },
  {
    label: 'AgingBeef（新和）熟成黑毛和牛品牌資料',
    href: 'https://prtimes.jp/main/html/rd/p/000000006.000020789.html',
  },
  {
    label: 'DeBragga 乾熟牛肉與 American Wagyu 產品',
    href: 'https://www.debragga.com/dry-aged-beef/',
  },
  {
    label: 'Pat LaFrieda 乾熟 30／45／60 天品評階梯',
    href: 'https://shop.lafrieda.com/blogs/guides/discover-pat-lafrieda-s-dry-aged-beef-tasting-flight-a-premium-culinary-experience',
  },
]

export default function DryAgedPage() {
  return (
    <>
      <Header />
      <main className="pt-36 sm:pt-44 pb-20">
        <article className="max-w-3xl mx-auto px-6 sm:px-10">
          <p className="text-sm text-[#8B2635] font-medium tracking-wider mb-3">乾式熟成</p>
          <h1 className="font-serif-tc text-3xl sm:text-4xl font-bold leading-tight mb-6">
            乾式熟成是什麼？澳洲、美國、日本完整對照
          </h1>
          <p className="text-base sm:text-lg leading-relaxed text-[#2D2D2D]/85 mb-10">
            乾式熟成（dry-aged beef）是把帶骨大部位不包裝，
            放在控溫、控濕、有氣流的熟成室裡數週：肉本身的酵素分解蛋白質、增加鮮味胺基酸，
            水分蒸發讓風味濃縮，表面形成乾殼，食用前修清去除。
            它不是「放越久越好」，也不是把牛排丟進家用冰箱——
            三國的制度、原料與主流天數，其實差很多。
          </p>

          <div className="bg-white rounded-2xl border border-[#E8E4E0] p-6 sm:p-8 mb-10">
            <h2 className="font-serif-tc text-xl font-bold mb-3">先講結論</h2>
            <ul className="list-disc pl-6 space-y-2 leading-relaxed text-[#2D2D2D]/85">
              <li><strong>28–35 天是三國共同甜蜜點。</strong>澳洲研究中 35 天感官分數最佳；45 天以上是風味型產品，不是品質保證。</li>
              <li><strong>澳洲最制度化、美國階梯最成熟、日本最容易混淆。</strong>日本「熟成肉」沒有法律統一定義，濕熟也可能被叫熟成。</li>
              <li><strong>貴的主因是損耗。</strong>總損耗 30%，每公斤可售成本就是原塊的約 1.43 倍，還沒算人工與租金。</li>
              <li><strong>A5 未必是乾熟最佳原料。</strong>日本專門店常選赤身質 A3–A4，追求脂肪香與鮮味平衡。</li>
            </ul>
          </div>

          <h2 className="font-serif-tc text-2xl font-bold mt-12 mb-4">共同技術參數</h2>
          <div className="overflow-x-auto mb-6">
            <table className="w-full border-collapse bg-white rounded-xl overflow-hidden text-left">
              <thead>
                <tr className="bg-[#8B2635] text-white">
                  <th className="px-4 py-3 font-medium">項目</th>
                  <th className="px-4 py-3 font-medium">常見商業範圍</th>
                  <th className="px-4 py-3 font-medium">說明</th>
                </tr>
              </thead>
              <tbody>
                {paramRows.map((row) => (
                  <tr key={row.item} className="border-t border-[#E8E4E0] align-top">
                    <td className="px-4 py-3 font-bold text-[#8B2635] whitespace-nowrap">{row.item}</td>
                    <td className="px-4 py-3 whitespace-nowrap">{row.value}</td>
                    <td className="px-4 py-3">{row.note}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="leading-relaxed text-[#2D2D2D]/85 mb-4">
            歐洲食品安全局（EFSA）2023 年評估：肉表面溫度 -0.5～3.0°C、相對濕度 75–85%、
            風速 0.2–0.5 m/s、熟成至 35 天，微生物風險可與一般生鮮牛肉相當。
            超過 35 天不代表必然不安全，而是需要額外的安全驗證——
            這也是歐盟把 35 天設為標準上限、美國與澳洲業者做到 60–90 天的原因差異。
          </p>

          <h2 className="font-serif-tc text-2xl font-bold mt-12 mb-4">天數階梯：你買的是哪一種風味</h2>
          <div className="overflow-x-auto mb-6">
            <table className="w-full border-collapse bg-white rounded-xl overflow-hidden text-left">
              <thead>
                <tr className="bg-[#8B2635] text-white">
                  <th className="px-4 py-3 font-medium">天數</th>
                  <th className="px-4 py-3 font-medium">風味</th>
                  <th className="px-4 py-3 font-medium">適合誰</th>
                </tr>
              </thead>
              <tbody>
                {dayRows.map((row) => (
                  <tr key={row.days} className="border-t border-[#E8E4E0] align-top">
                    <td className="px-4 py-3 font-bold text-[#8B2635] whitespace-nowrap">{row.days}</td>
                    <td className="px-4 py-3">{row.taste}</td>
                    <td className="px-4 py-3">{row.who}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <h2 className="font-serif-tc text-2xl font-bold mt-12 mb-4">三國對照</h2>
          <div className="overflow-x-auto mb-6">
            <table className="w-full border-collapse bg-white rounded-xl overflow-hidden text-left">
              <thead>
                <tr className="bg-[#8B2635] text-white">
                  <th className="px-4 py-3 font-medium">國家</th>
                  <th className="px-4 py-3 font-medium">制度</th>
                  <th className="px-4 py-3 font-medium">主力原料</th>
                  <th className="px-4 py-3 font-medium">主流天數</th>
                  <th className="px-4 py-3 font-medium">核心賣點</th>
                </tr>
              </thead>
              <tbody>
                {countryRows.map((row) => (
                  <tr key={row.country} className="border-t border-[#E8E4E0] align-top">
                    <td className="px-4 py-3 font-bold text-[#8B2635] whitespace-nowrap">{row.country}</td>
                    <td className="px-4 py-3">{row.system}</td>
                    <td className="px-4 py-3">{row.material}</td>
                    <td className="px-4 py-3">{row.days}</td>
                    <td className="px-4 py-3">{row.point}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <h2 className="font-serif-tc text-2xl font-bold mt-12 mb-4">澳洲：研究與指引最完整</h2>
          <p className="leading-relaxed text-[#2D2D2D]/85 mb-4">
            Meat &amp; Livestock Australia（MLA）有專門的乾熟安全生產指引，
            維多利亞州技術指引明定溫度不超過 3°C、濕度不超過 85%、風速不低於 0.2 m/s，
            溫度須每日記錄，冷凍或解凍肉不可乾熟。
            MLA 與墨爾本大學研究顯示，澳洲牛乾熟 35 天的嫩度、多汁性、風味與整體喜好最佳，
            脂肪覆蓋足夠（約 20 mm 以上）有助於修清後售出率。
          </p>
          <p className="leading-relaxed text-[#2D2D2D]/85 mb-4">
            對進口市場最重要的是 wet-then-dry 模式：真空濕熟 21 天（模擬海運）再乾熟 35 天，
            日本消費者評分與全程乾熟相近、優於全程濕熟。
            這正是澳洲與美國原塊進口台灣後，在地熟成室加工的商業邏輯——
            但標示天數時，應該分清楚運輸濕熟與到岸乾熟各幾天。
          </p>


          <h2 className="font-serif-tc text-2xl font-bold mt-12 mb-4">MLA 乾熟安全指引重點（2019）</h2>
          <p className="leading-relaxed text-[#2D2D2D]/85 mb-4">
            澳洲 Meat &amp; Livestock Australia（MLA）2019 年《乾熟肉安全生產指引》由墨爾本大學、
            各州監管機關與業者共同制定，目的是同時顧到食品安全、食用品質與生產經濟性。
            指引給乾熟的定義很清楚，兩個原則缺一不可：
            一是表面形成乾殼、抑制微生物生長；二是熟成期約 21 天以上，改善嫩度與風味。
            只放幾天、或表面沒有乾燥，都不算這份指引所說的乾熟。
          </p>

          <div className="bg-white rounded-2xl border border-[#E8E4E0] p-6 sm:p-8 mb-6">
            <h3 className="font-serif-tc text-lg font-bold mb-3">合格乾熟製程的四個條件</h3>
            <ul className="list-disc pl-6 space-y-2 leading-relaxed text-[#2D2D2D]/85">
              <li><strong>進料溫度</strong>：枝肉不超過 7°C、部位肉不超過 5°C（AS 4696:2007），且須來自核准設施。</li>
              <li><strong>熟成條件</strong>：-0.5～3°C、濕度 75–85%、風速 0.2–0.5 m/s，溫度與濕度每日監測記錄；溫度計要在接近 0°C 的使用區間校正。</li>
              <li><strong>專用熟成室</strong>：只能存放乾熟肉，設備必須能同時控制溫度、濕度與風速。</li>
              <li><strong>成品冷鏈</strong>：修清後成品儲存與運輸不超過 5°C；修清後的冷藏保存期約 7 天，真空包裝不一定能延長。</li>
            </ul>
          </div>

          <h3 className="font-serif-tc text-lg font-bold mt-8 mb-3">為什麼低溫加乾殼能抑制病原菌</h3>
          <p className="leading-relaxed text-[#2D2D2D]/85 mb-4">
            生肉進場時本來就可能帶有沙門氏菌、病原性大腸桿菌、金黃色葡萄球菌與李斯特菌
            （澳洲調查中，牛肉金黃色葡萄球菌檢出率約 9%、李斯特菌約 0.1%）。
            指引的關鍵結論是：在 -0.5～3°C 加上乾燥表面，這些病原菌都無法生長到致病程度——
            李斯特菌在低溫下能緩慢生長，但乾殼表面讓它停下來。
            羊肉實測也顯示，0–2°C、濕度 70–80% 乾熟 33–39 天後，總菌數下降約 99%（2 個 log），大腸桿菌未檢出。
            但指引也明說：乾熟不會消除危害，HACCP 裡真正的關鍵控制點仍然是食用前加熱。
          </p>
          <p className="leading-relaxed text-[#2D2D2D]/85 mb-4">
            黴菌方面，肉上常見的青黴菌與麴菌在 -0.5～3°C 無法產生黴菌毒素；
            溫度達到 4°C 以上，產毒才成為可能——這就是 3°C 上限不能隨便突破的原因。
            墨爾本大學研究還發現，沒有黴菌生長也能得到乾熟的風味與口感提升，
            所以「有黴才香」在澳洲證據下並不成立；大範圍發黴應整塊丟棄，
            只有氣流沒吹到的小範圍黴斑可以修清去除。
          </p>

          <h3 className="font-serif-tc text-lg font-bold mt-8 mb-3">業者實務：風速、鹽牆與清潔</h3>
          <ul className="list-disc pl-6 space-y-2 leading-relaxed text-[#2D2D2D]/85 mb-6">
            <li><strong>風速不是越強越好</strong>：超過 0.5 m/s 只會降低售出率，不會更安全；濕度低於 75% 失重過大，高於 85% 黴菌風險上升。</li>
            <li><strong>鹽牆主要是行銷</strong>：鹽能吸濕，但無法維持或控制濕度，不能單獨當濕度控制設備，鹽磚也會劣化需更換。</li>
            <li><strong>熟成室清潔以乾式為主</strong>：刮除加拖地、不要用水沖（水會拉高溫濕度並產生氣膠污染產品）；黴菌孢子常累積在冷凍機組再被吹到肉上，風扇、格柵與滴水盤要定期清潔乾燥，UV 燈是輔助選項。</li>
            <li><strong>價格定位</strong>：指引引述澳洲市場，乾熟牛肉售價通常約為同部位濕熟的兩倍；美國乾熟市場 2015 年約 104 億美元。貴不貴，要回到損耗與製程紀錄驗證。</li>
          </ul>

          <h2 className="font-serif-tc text-2xl font-bold mt-12 mb-4">美國：等級與天數階梯</h2>
          <p className="leading-relaxed text-[#2D2D2D]/85 mb-4">
            USDA 的說法是牛肉熟成在商業設施以受控溫度與濕度進行，約 10 天至 6 週，
            不建議在家用冰箱熟成。美國沒有全國統一的「dry aged 至少幾天」消費者標示標準，
            實務靠檢驗設施衛生與業者標示，所以等級、部位、天數要一起看。
          </p>
          <p className="leading-relaxed text-[#2D2D2D]/85 mb-4">
            品牌階梯已經很成熟：Pat LaFrieda 把 Prime 黑安格斯紐約克做成乾熟 30／45／60 天品評組；
            DeBragga 的 American Wagyu 帶骨紐約克熟成 65 天、肋排 90 天以上；
            Snake River Farms 的乾熟產品至少 30 天。台灣高級牛排館常見的美國乾熟，
            多半就是這條供應鏈。
          </p>

          <h2 className="font-serif-tc text-2xl font-bold mt-12 mb-4">日本：黑毛和牛 × 熟成，但定義最模糊</h2>
          <p className="leading-relaxed text-[#2D2D2D]/85 mb-4">
            日本厚生勞動省 2016 年資料明言，「熟成肉」全國沒有統一定義；
            乾熟約半月至 2 個月、濕熟約半月至 1 年半，都可能被稱為熟成。
            買日本熟成肉要問三件事：是不是乾熟、幾天、在什麼條件的熟成庫管理。
          </p>
          <p className="leading-relaxed text-[#2D2D2D]/85 mb-4">
            代表業者 AgingBeef（新和）2010 年創立，黑毛和牛一頭買、骨付き大部位、
            1–3°C、濕度 60–80%、約 30 天，部分門市刻意選赤身質 A3–A4，
            因為和牛脂肪的甘甜香氣不能被熟成味蓋掉。
            格之進「門崎熟成肉」則是枝肉約 4 週加分割後真空追熟約 2 週的二段式，
            風味邏輯與全程乾熟不同，引用時必須分開標示。
          </p>

          <h2 className="font-serif-tc text-2xl font-bold mt-12 mb-4">為什麼貴：損耗先說清楚</h2>
          <ul className="list-disc pl-6 space-y-2 leading-relaxed text-[#2D2D2D]/85 mb-6">
            <li>總損耗 20% → 每公斤可售成本約為原塊成本 × 1.25</li>
            <li>總損耗 30% → × 1.43</li>
            <li>總損耗 40% → × 1.67</li>
          </ul>
          <p className="leading-relaxed text-[#2D2D2D]/85 mb-4">
            以上還未計人工、熟成室租金、資金與報廢風險。
            所以乾熟比同等級濕熟貴 25–50% 以上，多半先是損耗與時間成本；
            但業者若只講天數、不講產地、等級、部位、帶骨與修清前後重量，
            消費者就無從驗證價格是否合理。
          </p>

          <div className="bg-white rounded-2xl border border-[#E8E4E0] p-6 sm:p-8 mb-10">
            <h2 className="font-serif-tc text-xl font-bold mb-3">延伸閱讀</h2>
            <ul className="space-y-2">
              <li>
                <Link href="/bms/" className="text-[#8B2635] underline underline-offset-4">
                  BMS12 一定最好吃嗎？和牛油花分數怎麼選
                </Link>
              </li>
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
            <h2 className="font-serif-tc text-xl font-bold mt-8 mb-3">資料來源</h2>
            <ul className="space-y-2 text-sm leading-relaxed">
              {sources.map((source) => (
                <li key={source.href}>
                  <a
                    href={source.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#8B2635] underline underline-offset-4"
                  >
                    {source.label}
                  </a>
                </li>
              ))}
            </ul>
            <p className="text-sm text-[#2D2D2D]/70 mt-4">本頁整理日期：2026-12-16。業者天數與產品為其公開資料，實際供應以各業者公告為準。</p>
          </div>

          <div className="gradient-meat rounded-2xl p-6 sm:p-8 text-white">
            <h2 className="font-serif-tc text-xl sm:text-2xl font-bold mb-2">
              乾熟天數越長，價格就越合理嗎？
            </h2>
            <p className="text-white/85 leading-relaxed mb-5">
              靠北和牛社團把產地、等級、部位、天數與每公斤價格攤開來比，
              每筆價格都標明來源與日期，不讓「熟成」兩個字變成加價的遮羞布。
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
