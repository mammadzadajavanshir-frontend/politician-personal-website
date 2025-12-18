import { useEffect, useState } from 'react';
import { client } from '../../../lib/sanity';
import imageUrlBuilder from '@sanity/image-url';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ChevronLeft, ChevronRight, Aperture, Layers, Maximize2 } from 'lucide-react';
import { useTranslation } from 'react-i18next'; // Import translation hook

const builder = imageUrlBuilder(client);
const urlFor = (source: any) => builder.image(source);

const query = `
  *[_type == "news"] | order(publishedAt desc) {
    _id, title, slug, publishedAt, mainImage, gallery,
    category->{ title, color }
  }
`;

const GalleryPage = () => {
    const { t } = useTranslation(); // Initialize hook
    const [allImages, setAllImages] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [selectedImage, setSelectedImage] = useState<any>(null);
    const [filter, setFilter] = useState<string>('all');

    useEffect(() => {
        client.fetch(query).then(data => {
            const images: any[] = [];
            data.forEach((article: any) => {
                if (article.mainImage) {
                    images.push({
                        image: article.mainImage,
                        title: article.title,
                        articleSlug: article.slug.current,
                        date: article.publishedAt,
                        category: article.category,
                        type: 'main'
                    });
                }
                if (article.gallery?.length > 0) {
                    article.gallery.forEach((img: any, index: number) => {
                        images.push({
                            image: img,
                            title: img.caption || article.title,
                            articleSlug: article.slug.current,
                            date: article.publishedAt,
                            category: article.category,
                            type: 'gallery',
                            index: index + 1
                        });
                    });
                }
            });
            setAllImages(images);
            setLoading(false);
        });
    }, []);

    // Filter Logic
    const categories = ['all', ...Array.from(new Set(allImages.map(item => item.category?.title).filter(Boolean)))];
    const filteredImages = filter === 'all'
        ? allImages
        : allImages.filter(item => item.category?.title === filter);

    // Keyboard Navigation for Modal
    useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            if (!selectedImage) return;
            if (e.key === 'Escape') setSelectedImage(null);
            if (e.key === 'ArrowRight') {
                // Fix: Ensure we are navigating the filtered list to match UI
                const currentIndex = filteredImages.findIndex(img => img === selectedImage || (img.articleSlug === selectedImage.articleSlug && img.image === selectedImage.image));
                if (currentIndex < filteredImages.length - 1) {
                    setSelectedImage(filteredImages[currentIndex + 1]);
                }
            }
            if (e.key === 'ArrowLeft') {
                const currentIndex = filteredImages.findIndex(img => img === selectedImage || (img.articleSlug === selectedImage.articleSlug && img.image === selectedImage.image));
                if (currentIndex > 0) {
                    setSelectedImage(filteredImages[currentIndex - 1]);
                }
            }
        };
        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [selectedImage, filteredImages]);


    if (loading) {
        return (
            <div className="min-h-screen bg-[#050505] flex items-center justify-center">
                <div className="w-px h-24 bg-gradient-to-b from-transparent via-white to-transparent animate-pulse"></div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-[#050505] text-gray-100 selection:bg-white selection:text-black">

            {/* --- COOL HEADER --- */}
            <header className="sticky top-0 z-40 border-b border-white/10 bg-[#050505]/80 backdrop-blur-xl">
                <div className="max-w-[1400px] mx-auto px-6 py-6">
                    <div className="flex items-end justify-between">
                        <div>
                            <motion.div
                                initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }}
                                className="flex items-center gap-2 text-[10px] font-mono text-emerald-500 tracking-widest uppercase mb-2"
                            >
                                <span className="w-1.5 h-1.5 bg-emerald-500 animate-pulse" />
                                {t('gallery.header.live_archive')}
                            </motion.div>
                            <h1 className="text-4xl md:text-5xl font-serif text-white tracking-tight leading-none">
                                {t('gallery.header.visual')} <span className="italic text-white/40">{t('gallery.header.stories')}</span>
                            </h1>
                        </div>

                        {/* Stats Counter */}
                        <div className="hidden sm:flex items-center gap-6">
                            <div className="text-right">
                                <p className="text-[10px] uppercase tracking-widest text-gray-500 font-mono">
                                    {t('gallery.header.assets')}
                                </p>
                                <p className="text-2xl font-mono font-bold text-white leading-none">
                                    {String(filteredImages.length).padStart(3, '0')}
                                </p>
                            </div>
                            <Aperture className="w-8 h-8 text-white/20" />
                        </div>
                    </div>

                    {/* Filter Bar */}
                    <div className="mt-8 flex gap-6 overflow-x-auto pb-2 scrollbar-hide">
                        {categories.map((cat: any) => (
                            <button
                                key={cat}
                                onClick={() => setFilter(cat)}
                                className={`text-xs uppercase tracking-[0.2em] font-mono transition-all duration-300 relative
                                    ${filter === cat ? 'text-white' : 'text-gray-600 hover:text-gray-400'}
                                `}
                            >
                                {cat === 'all' ? t('gallery.filter.all') : cat}
                                {filter === cat && (
                                    <motion.div layoutId="activeTab" className="absolute -bottom-2 left-0 right-0 h-px bg-white" />
                                )}
                            </button>
                        ))}
                    </div>
                </div>
            </header>

            {/* --- CONTACT SHEET GRID --- */}
            <main className="max-w-[1400px] mx-auto px-6 py-12">
                <motion.div
                    layout
                    className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-px bg-white/5 border border-white/5"
                >
                    <AnimatePresence>
                        {filteredImages.map((item, index) => (
                            <motion.div
                                layout
                                initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                                transition={{ duration: 0.5 }}
                                key={`${item.articleSlug}-${index}`}
                                className="group relative aspect-square overflow-hidden bg-[#0a0a0a] cursor-zoom-in"
                                onClick={() => setSelectedImage({ ...item, index })}
                            >
                                <img
                                    src={urlFor(item.image).width(600).height(600).url()}
                                    alt={item.title}
                                    loading="lazy"
                                    className="w-full h-full object-cover grayscale-[20%] group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700 ease-[cubic-bezier(0.25,0.4,0.25,1)]"
                                />

                                {/* Sharp Overlay */}
                                <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                                    <div className="transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                                        <div className="flex items-center justify-between mb-2">
                                            {item.category && (
                                                <span className="text-[10px] font-mono text-emerald-400 uppercase tracking-widest">
                                                    [{item.category.title}]
                                                </span>
                                            )}
                                            <Maximize2 className="w-4 h-4 text-white/50" />
                                        </div>
                                        <h3 className="text-white font-serif text-lg leading-tight mb-1">{item.title}</h3>
                                        <p className="text-white/40 text-xs font-mono">
                                            {new Date(item.date).toLocaleDateString(undefined, { year: 'numeric', month: '2-digit', day: '2-digit' })}
                                        </p>
                                    </div>
                                </div>

                                {/* Border Effect */}
                                <div className="absolute inset-0 border border-white/0 group-hover:border-white/20 transition-colors duration-300 pointer-events-none" />
                            </motion.div>
                        ))}
                    </AnimatePresence>
                </motion.div>

                {filteredImages.length === 0 && (
                    <div className="py-32 text-center border border-white/10 mt-10">
                        <Layers className="w-12 h-12 text-gray-800 mx-auto mb-4" />
                        <h3 className="text-xl font-serif text-gray-500">{t('gallery.empty.title')}</h3>
                        <button onClick={() => setFilter('all')} className="mt-4 text-xs font-mono text-emerald-500 uppercase tracking-widest underline">
                            {t('gallery.empty.reset')}
                        </button>
                    </div>
                )}
            </main>

            {/* --- SHARP LIGHTBOX MODAL --- */}
            <AnimatePresence>
                {selectedImage && (
                    <motion.div
                        initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                        className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center"
                        onClick={() => setSelectedImage(null)}
                    >
                        {/* Close Button */}
                        <button className="absolute top-6 right-6 z-50 p-2 hover:bg-white/10 transition-colors">
                            <X className="w-8 h-8 text-white stroke-1" />
                        </button>

                        {/* Navigation */}
                        {filteredImages.indexOf(selectedImage) > 0 && (
                            <button
                                className="absolute left-6 z-50 p-4 hover:bg-white/5 transition-colors group hidden md:block"
                                onClick={(e) => {
                                    e.stopPropagation();
                                    const currentIndex = filteredImages.indexOf(selectedImage);
                                    if (currentIndex > 0) {
                                        setSelectedImage(filteredImages[currentIndex - 1]);
                                    }
                                }}
                            >
                                <ChevronLeft className="w-10 h-10 text-white/30 group-hover:text-white stroke-1 transition-colors" />
                            </button>
                        )}
                        {filteredImages.indexOf(selectedImage) < filteredImages.length - 1 && (
                            <button
                                className="absolute right-6 z-50 p-4 hover:bg-white/5 transition-colors group hidden md:block"
                                onClick={(e) => {
                                    e.stopPropagation();
                                    const currentIndex = filteredImages.indexOf(selectedImage);
                                    if (currentIndex < filteredImages.length - 1) {
                                        setSelectedImage(filteredImages[currentIndex + 1]);
                                    }
                                }}
                            >
                                <ChevronRight className="w-10 h-10 text-white/30 group-hover:text-white stroke-1 transition-colors" />
                            </button>
                        )}

                        {/* Image Container */}
                        <div className="w-full h-full p-4 md:p-12 flex flex-col justify-center items-center" onClick={(e) => e.stopPropagation()}>
                            <motion.img
                                key={selectedImage.image.asset._ref}
                                initial={{ opacity: 0, scale: 0.95 }}
                                animate={{ opacity: 1, scale: 1 }}
                                transition={{ duration: 0.4, ease: "circOut" }}
                                src={urlFor(selectedImage.image).width(1920).url()}
                                alt={selectedImage.title}
                                className="h-130 max-w-full object-contain shadow-2xl shadow-black"
                            />

                            {/* Minimal Caption Info */}
                            <div className="mt-8 text-center max-w-2xl">
                                <div className="flex items-center justify-center gap-3 mb-3">
                                    <span className="text-[10px] font-mono text-emerald-500 uppercase tracking-widest bg-emerald-500/10 px-2 py-1">
                                        {selectedImage.category?.title || t('gallery.modal.uncategorized')}
                                    </span>
                                    <span className="text-[10px] font-mono text-gray-500">
                                        {new Date(selectedImage.date).toLocaleDateString()}
                                    </span>
                                </div>
                                <h2 className="text-2xl md:text-3xl font-serif text-white mb-4">{selectedImage.title}</h2>
                                <a
                                    href={`/news/${selectedImage.articleSlug}`}
                                    className="inline-flex items-center gap-2 text-xs font-mono text-gray-400 hover:text-white border-b border-gray-800 hover:border-white transition-all pb-1"
                                >
                                    {t('gallery.modal.read_more')} <span className="text-lg leading-none">&rarr;</span>
                                </a>
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default GalleryPage;