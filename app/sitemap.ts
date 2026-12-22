import type { MetadataRoute } from 'next'

export const dynamic = 'force-static'

const base = 'https://wagyunote.github.io/meat-knowledge-hub'

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${base}/`, changeFrequency: 'weekly', priority: 1 },
    { url: `${base}/a5-grading/`, changeFrequency: 'monthly', priority: 0.9 },
    { url: `${base}/bms/`, changeFrequency: 'monthly', priority: 0.9 },
    { url: `${base}/wagyu-label/`, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${base}/facilities/`, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${base}/auction/`, changeFrequency: 'daily', priority: 0.9 },
    { url: `${base}/calf/`, changeFrequency: 'weekly', priority: 0.9 },
    { url: `${base}/us-beef/`, changeFrequency: 'weekly', priority: 0.9 },
    { url: `${base}/au-beef/`, changeFrequency: 'weekly', priority: 0.9 },
  ]
}
