import { z } from 'zod'
import { defineCollection, defineConfig } from 'v0-cms/config'

export default defineConfig({
  collections: {
    products: defineCollection({
      label: 'Products',
      schema: z.object({
        title: z.string().min(1),
        description: z.string().min(1),
        status: z.enum(['draft', 'published']),
        brand: z.enum(['Joshua Builds', 'Solve It', 'Stemfun']),
        category: z.string().min(1),
        image: z.string().min(1),
        gallery: z.array(z.string()).default([]),
        purchaseUs: z.string().url().optional(),
        purchaseUk: z.string().url().optional(),
        website: z.string().url().optional(),
      }),
    }),
  },
})
