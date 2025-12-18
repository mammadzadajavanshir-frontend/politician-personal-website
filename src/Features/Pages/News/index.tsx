import React, { useEffect, useState } from 'react';
import { client, urlFor } from '../../../lib/sanity'; // Adjust path
import { Link, useSearchParams } from 'react-router';
import { Search, ArrowUpRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import type { Variants } from 'framer-motion';
import { useTranslation } from 'react-i18next'; // Import Hook

// --- Constants & Helpers ---
const query = `
  *[_type == "news"] | order(publishedAt desc) {
    _id, title, slug, publishedAt, excerpt, mainImage, tags
  }
`;

const normalize = (text: string) => text.toLowerCase().replace(/ə/g, 'e').replace(/ı/g, 'i').replace(/ö/g, 'o').replace(/ü/g, 'u').replace(/ğ/g, 'g').replace(/ç/g, 'c').replace(/ş/g, 's');

// --- Animation Variants ---
const cardVariants: Variants = {
    hidden: { opacity: 0, y: 20 },
    show: {
        opacity: 1,
        y: 0,
        transition: {
            duration: 0.6,
            ease: [0.25, 0.4, 0.25, 1] as const
        }
    },
    exit: { opacity: 0, scale: 0.95, transition: { duration: 0.2 } }
};

const NewsPage = () => {
    const { t, i18n } = useTranslation(); // Use translation hook
    const [news, setNews] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [isSearchFocused, setIsSearchFocused] = useState(false);

    // Use URL Search Params instead of local state
    const [searchParams, setSearchParams] = useSearchParams();

    // Get values directly from URL
    const activeTag = searchParams.get('tag');
    const searchValue = searchParams.get('q') || '';

    useEffect(() => {
        client.fetch(query).then(data => {
            setNews(data);
            setLoading(false);
        });
    }, []);

    // Helper to update URL params
    const handleTagClick = (tag: string | null) => {
        setSearchParams(prev => {
            const newParams = new URLSearchParams(prev);
            if (tag) {
                newParams.set('tag', tag);
            } else {
                newParams.delete('tag');
            }
            return newParams;
        });
    };

    const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const value = e.target.value;
        setSearchParams(prev => {
            const newParams = new URLSearchParams(prev);
            if (value) {
                newParams.set('q', value);
            } else {
                newParams.delete('q');
            }
            return newParams;
        });
    };

    const allTags = Array.from(new Set(news.flatMap(item => item.tags || [])));

    const filteredNews = news.filter(item => {
        const text = normalize(searchValue);
        const matchesSearch = normalize(item.title || '').includes(text) || normalize(item.excerpt || '').includes(text);
        const matchesTag = activeTag ? (item.tags || []).includes(activeTag) : true;
        return matchesSearch && matchesTag;
    });

    return (
        <div className="min-h-screen bg-[#F9F8F4] text-[#1A1A1A] selection:bg-[#1A1A1A] selection:text-[#F9F8F4]">

            {/* --- HEADER --- */}
            <header className="relative pt-24 pb-16 px-6 md:px-12 lg:px-24 border-b border-[#E5E2D9]">
                <div className="max-w-[1300px] mx-auto">
                    <motion.div
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, ease: "easeOut" }}
                    >
                        <h5 className="text-[#595959] uppercase tracking-[0.2em] text-xs font-bold mb-4">
                            {t('news_page.header.subtitle')}
                        </h5>
                        <h1 className="text-6xl md:text-8xl font-serif tracking-tighter leading-none mb-12 text-[#1A1A1A]">
                            {t('news_page.header.title')}<span className="text-[#A89F8A]">.</span>
                        </h1>
                    </motion.div>

                    <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-10">
                        {/* Tags */}
                        <div className="flex flex-wrap gap-x-8 gap-y-3">
                            <button
                                onClick={() => handleTagClick(null)}
                                className={`text-sm uppercase tracking-widest transition-all relative ${!activeTag ? 'text-[#1A1A1A] font-bold' : 'text-[#999999] hover:text-[#595959]'}`}
                            >
                                {t('news_page.filter.all')}
                                {!activeTag && <motion.div layoutId="underline" className="absolute -bottom-2 left-0 right-0 h-0.5 bg-[#1A1A1A]" />}
                            </button>
                            {allTags.map(tag => (
                                <button
                                    key={tag}
                                    onClick={() => handleTagClick(tag)}
                                    className={`text-sm uppercase tracking-widest transition-all relative ${activeTag === tag ? 'text-[#1A1A1A] font-bold' : 'text-[#999999] hover:text-[#595959]'}`}
                                >
                                    #{tag}
                                    {activeTag === tag && <motion.div layoutId="underline" className="absolute -bottom-2 left-0 right-0 h-0.5 bg-[#1A1A1A]" />}
                                </button>
                            ))}
                        </div>

                        {/* Search */}
                        <div className={`relative w-full lg:w-[400px] transition-all duration-500 border-b-2 ${isSearchFocused ? 'border-[#1A1A1A]' : 'border-[#E5E2D9]'}`}>
                            <input
                                type="text"
                                placeholder={t('news_page.search.placeholder')}
                                value={searchValue}
                                onFocus={() => setIsSearchFocused(true)}
                                onBlur={() => setIsSearchFocused(false)}
                                onChange={handleSearchChange}
                                className="w-full py-2 pl-1 bg-transparent text-xl font-serif placeholder:text-[#999999] placeholder:font-sans focus:outline-none"
                            />
                            <Search className={`absolute right-0 top-1/2 -translate-y-1/2 w-6 h-6 transition-colors duration-500 ${isSearchFocused ? 'text-[#1A1A1A]' : 'text-[#999999]'}`} />
                        </div>
                    </div>
                </div>
            </header>

            {/* --- GRID --- */}
            <main className="px-6 md:px-12 lg:px-24 py-20">
                <div className="max-w-[1300px] mx-auto">
                    {loading ? (
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-16">
                            {Array.from({ length: 6 }).map((_, i) => (
                                <div key={i} className="animate-pulse">
                                    <div className="bg-[#E5E2D9] aspect-4/3 w-full mb-6"></div>
                                    <div className="h-4 bg-[#E5E2D9] w-1/4 mb-4"></div>
                                    <div className="h-8 bg-[#E5E2D9] w-3/4 mb-2"></div>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <motion.div
                            layout
                            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-20"
                        >
                            <AnimatePresence mode='popLayout'>
                                {filteredNews.map(item => (
                                    <motion.div
                                        layout
                                        key={item._id}
                                        variants={cardVariants}
                                        initial="hidden"
                                        animate="show"
                                        exit="exit"
                                    >
                                        <Link to={`/news/${item.slug.current}`} className="group block h-full">
                                            <div className="relative aspect-4/3 overflow-hidden bg-[#E5E2D9] mb-8 border-b border-[#1A1A1A]/10 group-hover:border-[#1A1A1A] transition-colors duration-500">
                                                {item.mainImage && (
                                                    <img
                                                        src={urlFor(item.mainImage).width(800).height(600).url()}
                                                        alt={item.title}
                                                        className="absolute inset-0 w-full h-full object-cover grayscale-20 group-hover:grayscale-0 group-hover:scale-105 transition-all duration-1000 ease-[cubic-bezier(0.25,0.4,0.25,1)]"
                                                    />
                                                )}
                                                <div className="absolute inset-0 border-2 border-transparent group-hover:border-[#1A1A1A] transition-colors duration-500 z-10 pointer-events-none"></div>
                                            </div>

                                            <div className="flex flex-col">
                                                <div className="flex justify-between items-center mb-4 text-xs uppercase tracking-[0.15em] text-[#595959] font-medium">
                                                    {/* Localized Date using i18n.language */}
                                                    <span>{new Date(item.publishedAt).toLocaleDateString(i18n.language)}</span>
                                                    {item.tags?.[0] && <span className='text-[#A89F8A]'>#{item.tags[0]}</span>}
                                                </div>
                                                <h2 className="text-3xl font-serif leading-snug mb-4 group-hover:underline decoration-2 underline-offset-4 transition-all">
                                                    {item.title}
                                                </h2>
                                                {item.excerpt && (
                                                    <p className="text-[#595959] leading-relaxed line-clamp-3 font-sans mb-6">
                                                        {item.excerpt}
                                                    </p>
                                                )}
                                                <div className="mt-auto flex items-center gap-2 text-sm uppercase tracking-widest font-bold group-hover:gap-4 transition-all duration-300">
                                                    {t('news_page.card.read_more')} <ArrowUpRight className="w-4 h-4" />
                                                </div>
                                            </div>
                                        </Link>
                                    </motion.div>
                                ))}
                            </AnimatePresence>
                        </motion.div>
                    )}

                    {!loading && filteredNews.length === 0 && (
                        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="py-32 text-center border-y border-[#E5E2D9]">
                            <h3 className="text-2xl font-serif text-[#595959]">{t('news_page.empty.title')}</h3>
                            <button onClick={() => setSearchParams({})} className="mt-4 text-[#1A1A1A] underline underline-offset-4 hover:text-[#A89F8A] transition-colors">
                                {t('news_page.empty.reset')}
                            </button>
                        </motion.div>
                    )}
                </div>
            </main>
        </div>
    );
};

export default NewsPage;