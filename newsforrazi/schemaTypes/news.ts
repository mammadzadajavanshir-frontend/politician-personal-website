import { defineType, defineField } from 'sanity'

export const news = defineType({
    name: 'news',
    title: 'News',
    type: 'document',
    fields: [
        defineField({
            name: 'title',
            title: 'Başlıq',
            type: 'string',
            validation: Rule => Rule.required()
        }),
        defineField({
            name: 'slug',
            title: 'Slug',
            type: 'slug',
            options: {
                source: 'title',
                maxLength: 96,
            }
        }),
        defineField({
            name: 'publishedAt',
            title: 'Nəşr tarixi',
            type: 'datetime'
        }),
        defineField({
            name: 'mainImage',
            title: 'Əsas şəkil',
            type: 'image',
            options: { hotspot: true }
        }),
        defineField({
            name: 'content',
            title: 'Mətn',
            type: 'array',
            of: [
                { type: 'block' },
                { type: 'image' },
                { type: 'file', title: 'Video' }
            ]
        }),
        defineField({
            name: 'author',
            title: 'Müəllif',
            type: 'string',
        }),
        defineField({
            name: 'tags',
            title: 'Tag-lər',
            description: 'Xəbərlər üçün etiketlər əlavə edərkən enter ilə ayırın.',
            type: 'array',
            of: [{ type: 'string' }],
            options: { layout: 'tags' },
            initialValue: [],
        })
    ]
})
