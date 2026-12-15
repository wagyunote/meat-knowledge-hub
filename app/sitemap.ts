import type { MetadataRoute } from 'next'

export const dynamic = 'force-static'

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: 'https://wagyunote.github.io/meat-knowledge-hub/',
      changeFrequency: 'weekly',
      priority: 1,
    },
  ]
}
