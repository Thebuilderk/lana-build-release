import type { Metadata } from 'next'
import BrandExperience from '@/components/brand-experience'
import { cms } from '@/lib/cms'

export const metadata: Metadata = {
  title: 'Joshua Builds | Stories, STEM & Puzzles',
  description: 'Explore Joshua Builds books for curious minds: stories, science and hands-on puzzles.',
}

export default async function JoshuaPage() {
  const products = await cms.getEntries('products')
  return <BrandExperience focus="joshua" products={products.filter((product) => product.data.status === 'published')} />
}
