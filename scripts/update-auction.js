/**
 * 日本食肉市場卸売協会「食肉市況速報」から
 * 和牛去勢 A5 / A4 の市場別枝肉価格（最新取引日）を取得し、
 * data/auction.json と public/data/auction.json に書き出す。
 *
 * フォームのフィールド名はページHTMLから動的に解析する
 * （協会側の仕様変更に追随しやすくするため）。
 * 価格は円/kg・消費税込み。出典表示はサイト側で行う。
 */
const fs = require('fs')
const path = require('path')

const FORM_URL = 'https://mmb.jmma.or.jp/report/beef_price_list/'
const UA =
  'Mozilla/5.0 (compatible; MeatKnowledgeHub/1.0; +https://wagyunote.github.io/meat-knowledge-hub/)'

const MARKETS = [
  '仙台', '栃木', '群馬', 'さいたま', '川口', '東京', '横浜', '山梨', '浜松',
  '岐阜', '名古屋', '東三河', '四日市', '京都', '大阪', '神戸', '姫路',
  '加古川', '岡山', '広島', '福岡', '佐世保', '飛騨',
]

function stripTags(html) {
  return html.replace(/<[^>]*>/g, '').replace(/&nbsp;/g, ' ').trim()
}

function parseAttrs(tag) {
  const attrs = {}
  const re = /([a-zA-Z-]+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+)))?/g
  let m
  const body = tag.replace(/^<\/?[a-zA-Z0-9]+/, '')
  while ((m = re.exec(body))) {
    attrs[m[1].toLowerCase()] = m[2] ?? m[3] ?? m[4] ?? ''
  }
  return attrs
}

/** フォーム内の select / radio / hidden を解析する */
function parseForm(html) {
  const formMatch = html.match(/<form[^>]*>[\s\S]*?<\/form>/i)
  if (!formMatch) throw new Error('form not found')
  const formHtml = formMatch[0]
  const formAttrs = parseAttrs(formHtml.match(/<form[^>]*>/i)[0])

  const selects = []
  for (const m of formHtml.matchAll(/<select[^>]*>([\s\S]*?)<\/select>/gi)) {
    const attrs = parseAttrs(m[0].match(/<select[^>]*>/i)[0])
    const options = []
    for (const om of m[1].matchAll(/<option([^>]*)>([\s\S]*?)<\/option>/gi)) {
      const oattrs = parseAttrs(`<option${om[1]}>`)
      options.push({
        value: oattrs.value ?? stripTags(om[2]),
        label: stripTags(om[2]),
        selected: 'selected' in oattrs,
      })
    }
    selects.push({ name: attrs.name, options })
  }

  const radios = []
  const hidden = []
  for (const m of formHtml.matchAll(/<input[^>]*>/gi)) {
    const attrs = parseAttrs(m[0])
    const type = (attrs.type || 'text').toLowerCase()
    if (type === 'hidden' && attrs.name) {
      hidden.push({ name: attrs.name, value: attrs.value ?? '' })
    } else if (type === 'radio' && attrs.name) {
      // input 直後のテキストをラベル候補にする
      const after = formHtml.slice(m.index + m[0].length, m.index + m[0].length + 120)
      const label = stripTags(after.split(/<input|<\/label>|<br/i)[0])
      radios.push({
        name: attrs.name,
        value: attrs.value ?? '',
        label,
        checked: 'checked' in attrs,
      })
    }
  }
  return { action: formAttrs.action || FORM_URL, selects, radios, hidden }
}

/** ラベルまたは value が候補に一致する radio を選ぶ */
function pickRadio(radios, candidates, usedNames) {
  const hit = radios.find(
    (r) =>
      !usedNames.has(r.name) &&
      candidates.some((c) => r.label === c || r.value === c || r.label.startsWith(c))
  )
  if (!hit) throw new Error(`radio not found: ${candidates.join('/')}`)
  usedNames.add(hit.name)
  return hit
}

function buildParams(form, gradeNumber, dayOverride) {
  const params = new URLSearchParams()
  for (const h of form.hidden) params.set(h.name, h.value)

  // 日付 select: 年(2026等を含む) / 月(1-12) / 日 の順。既定値=最新取引日
  const dateSelects = form.selects.filter((s) => s.name && s.options.length > 0)
  if (dateSelects.length < 3) throw new Error('date selects not found')
  const [yearSel, monthSel, daySel] = dateSelects
  const pick = (sel) => (sel.options.find((o) => o.selected) || sel.options[0]).value
  const year = pick(yearSel)
  const month = pick(monthSel)
  const day = dayOverride != null ? String(dayOverride) : pick(daySel)
  params.set(yearSel.name, year)
  params.set(monthSel.name, month)
  params.set(daySel.name, day)

  const used = new Set()
  const gradeLetter = pickRadio(form.radios, ['A'], used)
  const gradeNum = pickRadio(form.radios, [String(gradeNumber)], used)
  const breed = pickRadio(form.radios, ['和牛'], used)
  const sex = pickRadio(form.radios, ['去勢'], used)
  params.set(gradeLetter.name, gradeLetter.value)
  params.set(gradeNum.name, gradeNum.value)
  params.set(breed.name, breed.value)
  params.set(sex.name, sex.value)
  // 出力種別（表）があれば選ぶ。無くても致命的ではない
  try {
    const output = pickRadio(form.radios, ['表'], used)
    params.set(output.name, output.value)
  } catch (_) {
    /* ignore */
  }

  const date = `${year}-${String(month).padStart(2, '0')}-${String(day).padStart(2, '0')}`
  return { params, date }
}

/** 結果HTMLの表から市場別データを抜く */
function parseResult(html) {
  const rows = []
  for (const m of html.matchAll(/<tr[^>]*>([\s\S]*?)<\/tr>/gi)) {
    const cells = [...m[1].matchAll(/<t[dh][^>]*>([\s\S]*?)<\/t[dh]>/gi)].map((c) =>
      stripTags(c[1])
    )
    if (cells.length < 5) continue
    const market = cells[0]
    if (!MARKETS.includes(market)) continue
    const nums = cells.slice(1, 5).map((c) => {
      const n = Number(c.replace(/[^0-9]/g, ''))
      return Number.isFinite(n) && n > 0 ? n : null
    })
    if (nums.some((n) => n === null)) continue
    rows.push({
      market,
      heads: nums[0],
      high: nums[1],
      low: nums[2],
      average: nums[3],
    })
  }
  return rows
}

async function fetchText(url, options = {}, cookieJar) {
  const res = await fetch(url, {
    ...options,
    headers: {
      'User-Agent': UA,
      ...(cookieJar.value ? { Cookie: cookieJar.value } : {}),
      ...(options.headers || {}),
    },
    redirect: 'follow',
  })
  const setCookie = res.headers.get('set-cookie')
  if (setCookie) {
    cookieJar.value = setCookie
      .split(/,(?=[^;]+?=)/)
      .map((c) => c.split(';')[0].trim())
      .join('; ')
  }
  if (!res.ok) throw new Error(`${url} -> HTTP ${res.status}`)
  const buf = Buffer.from(await res.arrayBuffer())
  // 協会サイトは UTF-8 前提。化けていれば Shift_JIS を試す
  let text = buf.toString('utf-8')
  if (text.includes('\uFFFD')) {
    try {
      text = new TextDecoder('shift_jis').decode(buf)
    } catch (_) {
      /* keep utf-8 */
    }
  }
  return text
}

async function main() {
  const cookieJar = { value: '' }
  const formHtml = await fetchText(FORM_URL, {}, cookieJar)
  const form = parseForm(formHtml)
  const actionUrl = new URL(form.action, FORM_URL).toString()

  let grades = {}
  let date = null
  // 休市日は既定日でもデータが無いため、最大7日前まで遡って直近取引日を探す。
  // 年末等で当日が薄量（少市場・少頭数）の場合は、直近の「完整交易日」
  // （A5 が4市場以上かつ50頭以上）を優先し、薄量日は備援として保持する。
  const baseDay = Number(buildParams(form, 5).date.split('-')[2])
  let foundDay = null
  let fallback = null
  for (let back = 0; back <= 7 && foundDay == null; back++) {
    const tryDay = baseDay - back
    if (tryDay < 1) break
    const trial = {}
    let ok = true
    for (const gradeNumber of [5, 4]) {
      const { params, date: d } = buildParams(form, gradeNumber, tryDay)
      const html = await fetchText(
        actionUrl,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/x-www-form-urlencoded',
            Referer: FORM_URL,
          },
          body: params.toString(),
        },
        cookieJar
      )
      const rows = parseResult(html)
      if (rows.length === 0) { ok = false; break }
      trial[`A${gradeNumber}`] = rows
      date = d
    }
    if (ok) {
      const a5Heads = trial.A5.reduce((s, r) => s + r.heads, 0)
      console.log(`A5 ${date}: ${trial.A5.length} markets, ${a5Heads} heads`)
      console.log(`A4 ${date}: ${trial.A4.length} markets`)
      if (!fallback) fallback = { date, grades: trial }
      if (trial.A5.length >= 4 && a5Heads >= 50) {
        foundDay = tryDay
        grades = trial
      } else {
        console.log(`  -> thin day, keep scanning for a complete trading day`)
      }
    } else {
      console.log(`no rows for day ${tryDay}, keep scanning`)
    }
  }
  if (foundDay == null) {
    if (!fallback) throw new Error('no market rows in last 7 days')
    // 完整日が見つからなければ直近の薄量日を使う（日付・市場数を明示する前提）
    date = fallback.date
    grades = fallback.grades
    console.log(`no complete day in range; falling back to latest thin day ${date}`)
  }

  const payload = {
    date,
    updatedAt: new Date().toISOString(),
    source: '公益社団法人 日本食肉市場卸売協会 食肉市況速報',
    sourceUrl: FORM_URL,
    unit: '円/kg（消費税込み）',
    breed: '和牛',
    sex: '去勢',
    grades,
  }

  for (const dir of ['data', path.join('public', 'data')]) {
    fs.mkdirSync(dir, { recursive: true })
    fs.writeFileSync(path.join(dir, 'auction.json'), JSON.stringify(payload, null, 2) + '\n')
  }
  console.log(`auction.json written for ${date}`)
}

main().catch((err) => {
  console.error('update-auction failed:', err.message)
  process.exit(1)
})
