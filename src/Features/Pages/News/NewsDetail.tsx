import { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router'
import { client } from '../../../lib/sanity'
import { PortableText } from '@portabletext/react'
import imageUrlBuilder from '@sanity/image-url'

const builder = imageUrlBuilder(client)
const urlFor = (source: any) => builder.image(source)

const query = `
  *[_type == "news" && slug.current == $slug][0] {
    title,
    publishedAt,
    mainImage,
    videoUrl,
    excerpt,
    tags,
    author,
    category,
    content,
    "relatedNews": *[_type == "news" && category == ^.category && slug.current != $slug] | order(publishedAt desc)[0...3] {
      title,
      slug,
      mainImage,
      publishedAt
    }
  }
`

const NewsDetail = () => {
    const { slug } = useParams()
    const [news, setNews] = useState<any>(null)
    const [scrollProgress, setScrollProgress] = useState(0)

    useEffect(() => {
        client.fetch(query, { slug }).then(setNews)
    }, [slug])

    useEffect(() => {
        const handleScroll = () => {
            const totalHeight = document.documentElement.scrollHeight - window.innerHeight
            const progress = (window.scrollY / totalHeight) * 100
            setScrollProgress(progress)
        }

        window.addEventListener('scroll', handleScroll)
        return () => window.removeEventListener('scroll', handleScroll)
    }, [])

    const portableTextComponents = {
        block: {
            normal: ({ children }: any) => (
                <p className="text-[19px] leading-[1.8] text-gray-800 mb-6 font-light">
                    {children}
                </p>
            ),
            h1: ({ children }: any) => (
                <h1 className="text-4xl font-serif text-gray-900 mb-6 mt-12 font-bold">
                    {children}
                </h1>
            ),
            h2: ({ children }: any) => (
                <h2 className="text-3xl font-serif text-gray-900 mb-5 mt-10 font-semibold">
                    {children}
                </h2>
            ),
            h3: ({ children }: any) => (
                <h3 className="text-2xl font-serif text-gray-900 mb-4 mt-8 font-medium">
                    {children}
                </h3>
            ),
            blockquote: ({ children }: any) => (
                <blockquote className="border-l-4 border-blue-600 pl-8 my-10 py-4 bg-gray-50 italic text-gray-700 text-xl">
                    {children}
                </blockquote>
            ),
        },
        marks: {
            strong: ({ children }: any) => (
                <strong className="font-semibold text-gray-900">{children}</strong>
            ),
            em: ({ children }: any) => (
                <em className="italic">{children}</em>
            ),
            link: ({ children, value }: any) => (
                <a
                    href={value.href}
                    className="text-blue-600 hover:text-blue-800 underline underline-offset-2 transition-colors"
                    target="_blank"
                    rel="noopener noreferrer"
                >
                    {children}
                </a>
            ),
        },
        list: {
            bullet: ({ children }: any) => (
                <ul className="space-y-3 mb-6 ml-6">
                    {children}
                </ul>
            ),
            number: ({ children }: any) => (
                <ol className="space-y-3 mb-6 ml-6">
                    {children}
                </ol>
            ),
        },
        listItem: {
            bullet: ({ children }: any) => (
                <li className="text-[19px] leading-[1.8] text-gray-800 font-light relative pl-6 before:content-['•'] before:absolute before:left-0 before:text-blue-600 before:font-bold">
                    {children}
                </li>
            ),
            number: ({ children }: any) => (
                <li className="text-[19px] leading-[1.8] text-gray-800 font-light">
                    {children}
                </li>
            ),
        },
        types: {
            image: ({ value }: any) => (
                <figure className="my-12">
                    <img
                        src={urlFor(value).width(1200).url()}
                        alt={value.alt || ''}
                        className="w-full rounded-sm"
                    />
                    {value.caption && (
                        <figcaption className="text-sm text-gray-500 mt-3 text-center italic">
                            {value.caption}
                        </figcaption>
                    )}
                </figure>
            ),
        },
    }
    console.log('NEWS:', news)


    if (!news) {
        return (
            <div className="min-h-screen bg-white flex items-center justify-center">
                <div className="relative">
                    <div className="w-12 h-12 border-3 border-gray-200 border-t-gray-800 rounded-full animate-spin"></div>
                </div>
            </div>
        )
    }

    return (
        <div className="min-h-screen bg-white" >
            {/* Reading Progress Bar */}
            <div className="fixed top-0 left-0 right-0 h-1 bg-gray-100 z-50">
                <div
                    className="h-full bg-blue-600 transition-all duration-150"
                    style={{ width: `${scrollProgress}%` }}
                ></div>
            </div>

            {/* Navigation */}
            <nav className="sticky top-0 bg-white/95 backdrop-blur-sm border-b border-gray-200 z-40">
                <div className="max-w-7xl mx-auto px-6 lg:px-8 py-4 flex items-center justify-between">
                    <Link
                        to="/news"
                        className="inline-flex items-center gap-2 text-gray-600 hover:text-gray-900 transition-colors group"
                    >
                        <svg className="w-4 h-4 group-hover:-translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                        </svg>
                        <span className="text-sm font-medium">Geri</span>
                    </Link>

                    <div className="flex items-center gap-4">
                        <h1>
                            You Read {Math.round(scrollProgress)}% of this article
                        </h1>
                    </div>
                </div>
            </nav>

            {/* Hero Section */}
            <article className="max-w-4xl mx-auto px-6 lg:px-8">
                {/* Meta Info */}
                <div className="pt-12 pb-8 flex flex-wrap items-center gap-4 text-sm">
                    {news.category && (
                        <span className="px-3 py-1 bg-blue-600 text-white font-medium rounded-full">
                            {news.category}
                        </span>
                    )}
                    <time className="text-gray-500" dateTime={news.publishedAt}>
                        {new Date(news.publishedAt).toLocaleDateString('az-AZ', {
                            year: 'numeric',
                            month: 'numeric',
                            day: 'numeric'
                        })}
                    </time>
                    <span className="text-gray-400">•</span>
                </div>

                {/* Title */}
                <h1 className="text-5xl lg:text-6xl font-serif font-bold text-gray-900 leading-tight mb-8">
                    {news.title}
                </h1>

                {/* Excerpt */}
                {news.excerpt && (
                    <p className="text-xl text-gray-600 leading-relaxed mb-8 font-light">
                        {news.excerpt}
                    </p>
                )}



                {/* Media Section */}
                {(news.mainImage || news.videoUrl) && (
                    <div className="mb-12 -mx-6 lg:-mx-8">
                        {news.videoUrl ? (
                            <div className="relative w-full" style={{ paddingBottom: '56.25%' }}>
                                <iframe
                                    src={news.videoUrl}
                                    className="absolute top-0 left-0 w-full h-full"
                                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                                    allowFullScreen
                                ></iframe>
                            </div>
                        ) : news.mainImage ? (
                            <img
                                src={urlFor(news.mainImage).width(1400).url()}
                                alt={news.title}
                                className="w-full"
                            />
                        ) : null}
                    </div>
                )}

                {/* Content */}
                <div className="prose prose-lg max-w-none mb-16">
                    <PortableText
                        value={news.content}
                        components={portableTextComponents}
                    />
                </div>

                {/* Tags/Share Section */}
                <div className="py-6 border-y border-gray-200 flex flex-wrap items-center justify-between gap-6">
                    <div className="flex items-center flex-wrap gap-2 ">
                        <span className="text-sm text-gray-500 mr-2">Etiketlər:</span>

                        {Array.isArray(news?.tags) && news.tags.length > 0 ? (
                            news.tags.map((tag: string) => (
                                <span
                                    key={tag}
                                    className="px-3 py-1 bg-gray-100 text-gray-700 text-sm rounded-full"
                                >
                                    #{tag}
                                </span>
                            ))
                        ) : (
                            <span className="text-sm text-gray-400">
                                Heç bir etiket yoxdur
                            </span>
                        )}
                    </div>



                    {/* Author */}
                    {news.author && (
                        <div className="flex items-center gap-4 ">
                            <div className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-400 to-blue-600 flex items-center justify-center text-white font-semibold">
                                {news.author.charAt(0).toUpperCase()}
                            </div>
                            <div>
                                <div className="font-medium text-gray-900">{news.author}</div>
                                <div className="text-sm text-gray-500">Müəllif</div>
                            </div>
                        </div>
                    )}
                </div>

                {/* Related News */}
                {news.relatedNews && news.relatedNews.length > 0 && (
                    <div className="py-16">
                        <h2 className="text-3xl font-serif font-bold text-gray-900 mb-8">
                            Əlaqəli xəbərlər
                        </h2>
                        <div className="grid md:grid-cols-2 gap-8">
                            {news.relatedNews.slice(0, 2).map((item: any) => (
                                <Link
                                    key={item.slug.current}
                                    to={`/news/${item.slug.current}`}
                                    className="group"
                                >
                                    {item.mainImage && (
                                        <div className="aspect-[16/10] overflow-hidden mb-4 bg-gray-100">
                                            <img
                                                src={urlFor(item.mainImage).width(600).url()}
                                                alt={item.title}
                                                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                                            />
                                        </div>
                                    )}
                                    <time className="text-sm text-gray-500 mb-2 block">
                                        {new Date(item.publishedAt).toLocaleDateString('az-AZ', {
                                            year: 'numeric',
                                            month: 'numeric',
                                            day: 'numeric'
                                        })}
                                    </time>
                                    <h3 className="text-xl font-serif font-semibold text-gray-900 group-hover:text-blue-600 transition-colors">
                                        {item.title}
                                    </h3>

                                </Link>
                            ))}
                        </div>
                    </div>
                )}

                {/* Back to News */}
                <div className="py-12 border-t border-gray-200">
                    <Link
                        to="/news"
                        className="inline-flex items-center gap-2 text-blue-600 hover:text-blue-800 font-medium transition-colors group"
                    >
                        <svg className="w-5 h-5 group-hover:-translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                        </svg>
                        <span>Bütün xəbərlərə qayıt</span>
                    </Link>
                </div>
            </article>
        </div>
    )
}

export default NewsDetail