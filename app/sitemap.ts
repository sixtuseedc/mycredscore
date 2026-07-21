import type { MetadataRoute } from 'next'

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: 'https://mycredscore.com',
      lastModified: new Date(),
    },
    {
      url: 'https://mycredscore.com/about',
      lastModified: new Date(),
    },
    {
      url: 'https://mycredscore.com/waitlist',
      lastModified: new Date(),
    },
  ]
}