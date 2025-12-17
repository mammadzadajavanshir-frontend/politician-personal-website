import { createClient } from '@sanity/client'
import imageUrlBuilder from '@sanity/image-url'


export const client = createClient({
    projectId: 'vdk51sqs',
    dataset: 'production',
    apiVersion: '2023-10-01',
    useCdn: false,
    token: import.meta.env.VITE_SANITY_TOKEN,
})

const builder = imageUrlBuilder(client)
export const urlFor = (source: any) => builder.image(source)
