import BrandExperience from '@/components/brand-experience'
import { cms } from '@/lib/cms'

export default async function Home() {
  const products = await cms.getEntries('products')
  return <BrandExperience products={products.filter((product) => product.data.status === 'published')} />
}
