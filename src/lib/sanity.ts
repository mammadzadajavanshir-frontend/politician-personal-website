import { createClient } from '@sanity/client'

export const client = createClient({
    projectId: 'vdk51sqs',
    dataset: 'production',
    apiVersion: '2023-10-01',
    useCdn: false,
    token: import.meta.env.VITE_SANITY_TOKEN,
})
