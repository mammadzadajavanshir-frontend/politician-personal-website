import { useEffect, useState } from 'react'
import { client } from '../../../lib/sanity'
import { Link } from 'react-router'
import imageUrlBuilder from '@sanity/image-url'

const builder = imageUrlBuilder(client)
const urlFor = (source: any) => builder.image(source)

const query = `
  *[_type == "news"] | order(publishedAt desc) {
    _id,
    title,
    slug,
    publishedAt,
    mainImage,
    author,
    tags
  }
`

const NewsPage = () => {
    const [news, setNews] = useState<any[]>([])
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        client.fetch(query).then(data => {
            setNews(data)
            setLoading(false)
        })
    }, [])

    if (loading) {
        return (
            <div className="min-h-screen bg-white flex items-center justify-center">
                <div className="relative">
                    <div className="w-16 h-16 border-4 border-white/10 border-t-white rounded-full animate-spin"></div>
                </div>
            </div>
        )
    }

    const featuredNews = news[0]
    const regularNews = news.slice(1)

    return (
        <div className="min-h-screen bg-white">
            <style>{`
                @keyframes slideIn {
                    from {
                        opacity: 0;
                        transform: translateY(40px);
                    }
                    to {
                        opacity: 1;
                        transform: translateY(0);
                    }
                }

                @keyframes reveal {
                    from {
                        opacity: 0;
                        clip-path: inset(0 100% 0 0);
                    }
                    to {
                        opacity: 1;
                        clip-path: inset(0 0 0 0);
                    }
                }

                .slide-in {
                    animation: slideIn 0.8s ease-out forwards;
                }

                .reveal {
                    animation: reveal 1s ease-out forwards;
                }

                .news-card {
                    position: relative;
                    overflow: hidden;
                }

                .news-card::before {
                    content: '';
                    position: absolute;
                    top: 0;
                    left: -100%;
                    width: 100%;
                    height: 100%;
                    background: linear-gradient(90deg, transparent, rgba(255,255,255,0.1), transparent);
                    transition: left 0.5s;
                }

                .news-card:hover::before {
                    left: 100%;
                }

                .image-zoom {
                    transition: transform 0.6s cubic-bezier(0.4, 0, 0.2, 1);
                }

                .news-card:hover .image-zoom {
                    transform: scale(1.05);
                }

                .text-shadow-glow {
                    text-shadow: 0 0 40px rgba(255,255,255,0.3);
                }
            `}</style>

            {/* Minimalist Header */}
            <div className="border-b border-white/10">
                <div className="max-w-7xl mx-auto px-6 py-8">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-white/40 text-sm uppercase tracking-[0.3em] mb-2">Aktual</p>
                            <h1 className="text-white text-4xl font-light tracking-tight">Xəbərlər</h1>
                        </div>
                        <div className="hidden md:block text-right">
                            <p className="text-white/60 text-sm">{news.length} xəbər</p>
                        </div>
                    </div>
                </div>
            </div>

            <div className="max-w-7xl mx-auto px-6 py-12">
                {/* Featured Article */}
                {featuredNews && (
                    <Link
                        to={`/news/${featuredNews.slug.current}`}
                        className="block mb-20 group"
                    >
                        <div className="relative h-[70vh] overflow-hidden rounded-none news-card">
                            {featuredNews.mainImage ? (
                                <>
                                    <img
                                        src={urlFor(featuredNews.mainImage).width(1600).height(1000).url()}
                                        alt={featuredNews.title}
                                        className="w-full h-full object-cover image-zoom brightness-75"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent"></div>
                                </>
                            ) : (
                                <div className="w-full h-full bg-gradient-to-br from-zinc-900 to-black"></div>
                            )}

                            <div className="absolute bottom-0 left-0 right-0 p-12">
                                <span className="inline-block px-4 py-1 bg-white text-black text-xs font-medium uppercase tracking-widest mb-6">
                                    Əsas xəbər
                                </span>
                                <h2 className="text-white text-5xl md:text-6xl font-light leading-tight mb-6 text-shadow-glow group-hover:tracking-wide transition-all duration-500">
                                    {featuredNews.title}
                                </h2>
                                <p className="text-white/80 text-lg">
                                    {new Date(featuredNews.publishedAt).toLocaleDateString('az-AZ', {
                                        year: 'numeric',
                                        month: 'long',
                                        day: 'numeric'
                                    })}
                                </p>
                            </div>
                        </div>
                    </Link>
                )}

                {/* News Grid */}
                {regularNews.length > 0 && (
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-1 bg-white/5">
                        {regularNews.map((item, index) => (
                            <Link
                                key={item._id}
                                to={`/news/${item.slug.current}`}
                                className="group news-card bg-black border-r border-b border-white/10 last:border-r-0"
                            >
                                <div className="aspect-[4/5] relative overflow-hidden">
                                    {item.mainImage ? (
                                        <img
                                            src={urlFor(item.mainImage).width(600).height(750).url()}
                                            alt={item.title}
                                            className="w-full h-full object-cover image-zoom brightness-90"
                                        />
                                    ) : (
                                        <div className="w-full h-full bg-gradient-to-br from-zinc-900 to-black"></div>
                                    )}
                                    <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent opacity-80 group-hover:opacity-90 transition-opacity duration-300"></div>

                                    <div className="absolute bottom-0 left-0 right-0 p-6">
                                        <p className="text-white/50 text-xs uppercase tracking-wider mb-3">
                                            {new Date(item.publishedAt).toLocaleDateString('az-AZ', {
                                                day: 'numeric',
                                                month: 'short',
                                                year: 'numeric'
                                            })}
                                        </p>
                                        <h3 className="text-white text-xl font-light leading-snug group-hover:text-white/90 transition-colors duration-300">
                                            {item.title}
                                        </h3>

                                        <div className="mt-4 flex items-center gap-2 text-white/70 text-sm group-hover:gap-3 transition-all duration-300">
                                            <span className="uppercase tracking-widest">Oxu</span>
                                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                                            </svg>
                                        </div>
                                    </div>
                                </div>
                            </Link>
                        ))}
                    </div>
                )}

                {news.length === 0 && (
                    <div className="text-center py-32">
                        <p className="text-white/40 text-sm uppercase tracking-[0.3em]">Xəbər yoxdur</p>
                    </div>
                )}
            </div>
        </div>
    )
}

export default NewsPage