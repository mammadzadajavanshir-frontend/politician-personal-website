import { useState, useEffect, useMemo } from 'react';
import { Briefcase, Users, GraduationCap, TrendingUp, Globe, Calendar, ChevronRight, Facebook, Instagram, Mail } from 'lucide-react';
import { client, urlFor } from '../../../lib/sanity'; // Adjust path as needed
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { ExternalLink } from 'lucide-react';

import EmailPopup from '../../../Components/EmailPopup';
import LoadingIntro from '../../../Components/LoadingIntro';




interface NewsItem {
  _id: string;
  title: string;
  slug: {
    current: string;
  };
  publishedAt: string;
  excerpt?: string;
  mainImage?: any;
  tags?: string[];
}

export default function PoliticianHomepage() {
  const { t, i18n } = useTranslation();
  const [isVisible, setIsVisible] = useState(false);
  const [news, setNews] = useState<NewsItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [showIntro, setShowIntro] = useState(false);
  const [showEmailPopup, setShowEmailPopup] = useState(false);


  useEffect(() => {
    const hasSeenIntro = localStorage.getItem("introSeen");
    const hasSeenEmail = localStorage.getItem("emailPopupSeen");

    if (!hasSeenIntro) {
      setShowIntro(true);
    } else if (!hasSeenEmail) {
      setShowEmailPopup(true);
    }

    setIsVisible(true);

    const fetchNews = async () => {
      try {
        const query = `*[_type == "news"] | order(publishedAt desc)[0...3] {
        _id, title, slug, publishedAt, excerpt, mainImage, tags
      }`;
        const data = await client.fetch(query);
        setNews(data);
        setLoading(false);
      } catch (error) {
        console.error('Error loading news:', error);
        setLoading(false);
      }
    };

    fetchNews();
  }, []);




  const focusAreas = useMemo(() => [
    { icon: GraduationCap, title: t('home_page.focus_areas.education.title'), desc: t('home_page.focus_areas.education.desc') },
    { icon: Users, title: t('home_page.focus_areas.social.title'), desc: t('home_page.focus_areas.social.desc') },
    { icon: TrendingUp, title: t('home_page.focus_areas.economy.title'), desc: t('home_page.focus_areas.economy.desc') },
    { icon: Globe, title: t('home_page.focus_areas.international.title'), desc: t('home_page.focus_areas.international.desc') }
  ], [t]);


  const getImageUrl = (image: any): string | null => {
    if (!image) return null;
    return urlFor(image).width(800).height(600).url();
  };


  const formatDate = (dateString: string): string => {
    const date = new Date(dateString);
    return date.toLocaleDateString(i18n.language, { // Dynamic locale
      day: 'numeric',
      month: 'long',
      year: 'numeric'
    });
  };

  const handleIntroComplete = () => {
    localStorage.setItem("introSeen", "true");
    setShowIntro(false);

    const hasSeenEmail = localStorage.getItem("emailPopupSeen");
    if (!hasSeenEmail) {
      setShowEmailPopup(true);
    }
  };


  const handleEmailClose = () => {
    localStorage.setItem("emailPopupSeen", "true");
    setShowEmailPopup(false);
  };



  if (showIntro) {
    return <LoadingIntro onComplete={handleIntroComplete} />;
  }

  return (

    <div className="bg-white">

      <EmailPopup isOpen={showEmailPopup} onClose={handleEmailClose} />

      <section className="relative bg-gradient-to-br from-slate-800 via-blue-900 to-slate-900 text-white py-20 px-6 overflow-hidden">

        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 left-10 w-96 h-96 bg-blue-500 rounded-full blur-3xl"></div>
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-slate-600 rounded-full blur-3xl"></div>
        </div>

        <div className={`max-w-6xl mx-auto relative z-10 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <div className="flex flex-col md:flex-row items-center gap-12">

            <div className="shrink-0">
              <div className="relative">
                <div className="absolute -inset-1 bg-gradient-to-r from-blue-400 via-blue-500 to-slate-500 rounded-3xl blur opacity-75"></div>
                <div className="relative bg-gradient-to-br from-slate-700 to-slate-800 p-2 rounded-3xl">
                  <img
                    src="https://meclis.gov.az//photos/MM/6/Razi_Nurullayev.jpg"
                    alt={t('home_page.hero.name')}
                    className="w-72 h-96 object-cover rounded-2xl shadow-2xl"
                  />
                </div>
              </div>
            </div>


            <div className="flex-1 text-center md:text-left">
              <div className="inline-flex items-center gap-4 px-3 py-1 bg-[#2c3d61] backdrop-blur-md rounded-2xl text-base font-bold mb-6 border border-white/30 shadow-2xl transition-all duration-300 group">
                <div className="relative shrink-0">
                  <div className="absolute inset-0 rounded-xl blur-md opacity-60 group-hover:opacity-80 transition-opacity"></div>
                  <div className="relative bg-none rounded-xl shadow-lg">
                    <img className='h-12 w-12 ' src="https://upload.wikimedia.org/wikipedia/commons/thumb/1/1b/Logo_of_the_National_Assembly_of_Azerbaijan.svg/1024px-Logo_of_the_National_Assembly_of_Azerbaijan.svg.png?20220522222652" alt="" />

                  </div>
                </div>
                <span className="text-white tracking-wide drop-shadow-lg">{t('home_page.hero.role')}</span>
              </div>
              <h1 className="text-5xl md:text-6xl font-bold pb-4 bg-gradient-to-r from-white via-blue-100 to-slate-200 bg-clip-text text-transparent">
                {t('home_page.hero.name')}
              </h1>
              <p className="text-xl text-blue-200 mb-6 font-medium">
                {t('home_page.hero.title')}
              </p>
              <div className="w-20 h-1 bg-gradient-to-r from-blue-400 to-transparent mb-6 mx-auto md:mx-0"></div>
              <p className="text-lg max-w-2xl mb-8 leading-relaxed text-slate-200">
                {t('home_page.hero.description')}
              </p>
              <div className="flex gap-4 justify-center md:justify-start flex-wrap">
                <a href="/biography" className="bg-white text-blue-900 px-8 py-3 rounded-lg font-semibold hover:bg-blue-50 transition-all shadow-lg hover:shadow-xl hover:scale-105">
                  {t('home_page.hero.btn_bio')}
                </a >
                <a href="/news" className="border-2 border-white/80 text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-blue-900 transition-all backdrop-blur-sm">
                  {t('home_page.hero.btn_news')}
                </a >
              </div>
            </div>
          </div>
        </div>



        <div className="absolute bottom-0 left-0 right-0 h-8 flex">
          <div className="flex-1 relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-[#00B5E2] via-[#0099CC] to-[#0077AA]"></div>
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent transform -skew-x-12 translate-x-full animate-shine"></div>
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(255,255,255,0.3),transparent_50%)]"></div>
            <div className="absolute bottom-0 w-full h-px bg-gradient-to-r from-transparent via-cyan-300 to-transparent shadow-[0_0_10px_rgba(6,182,212,0.5)]"></div>
          </div>

          <div className="flex-1 relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-[#EF3340] via-[#E02030] to-[#C01020]"></div>
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent transform -skew-x-12 translate-x-full animate-shine" style={{ animationDelay: '0.3s' }}></div>
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(255,255,255,0.3),transparent_50%)]"></div>
            <div className="absolute bottom-0 w-full h-px bg-gradient-to-r from-transparent via-red-300 to-transparent shadow-[0_0_10px_rgba(239,51,64,0.5)]"></div>
          </div>

          <div className="flex-1 relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-[#509E2F] via-[#449127] to-[#2D7A1F]"></div>
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent transform -skew-x-12 translate-x-full animate-shine" style={{ animationDelay: '0.6s' }}></div>
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(255,255,255,0.3),transparent_50%)]"></div>
            <div className="absolute bottom-0 w-full h-px bg-gradient-to-r from-transparent via-green-300 to-transparent shadow-[0_0_10px_rgba(80,158,47,0.5)]"></div>
          </div>
        </div>
      </section>



      <section className="py-16 px-6 bg-gray-50">
        <div className="max-w-5xl mx-auto">
          <p className="text-lg text-gray-700 mb-8 leading-relaxed text-center max-w-3xl mx-auto">
            {t('home_page.intro.text')}
          </p>
          <div className="grid md:grid-cols-3 gap-6 mb-8">
            <div className="bg-white p-6 rounded-xl shadow-sm text-center">
              <Briefcase className="w-12 h-12 text-blue-900 mx-auto mb-3" />
              <h3 className="font-semibold text-gray-900 mb-1">{t('home_page.intro.stats.years')}</h3>
              <p className="text-gray-600 text-sm">{t('home_page.intro.stats.years_desc')}</p>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-sm text-center">
              <Users className="w-12 h-12 text-blue-900 mx-auto mb-3" />
              <h3 className="font-semibold text-gray-900 mb-1">{t('home_page.intro.stats.service')}</h3>
              <p className="text-gray-600 text-sm">{t('home_page.intro.stats.service_desc')}</p>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-sm text-center">
              <Globe className="w-12 h-12 text-blue-900 mx-auto mb-3" />
              <h3 className="font-semibold text-gray-900 mb-1">{t('home_page.intro.stats.global')}</h3>
              <p className="text-gray-600 text-sm">{t('home_page.intro.stats.global_desc')}</p>
            </div>
          </div>
          <div className="text-center">
            <a href="/biography" className="text-blue-900 font-semibold hover:text-blue-700 transition-colors inline-flex items-center gap-2">
              {t('home_page.intro.full_bio')} <ChevronRight size={20} />
            </a >
          </div>
        </div>
      </section>




      <section className="py-20 px-6 bg-gradient-to-b from-slate-200 via-slate-100 to-gray-100 relative overflow-hidden">

        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <motion.div
            className="absolute top-20 left-10 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl"
            animate={{
              scale: [1, 1.2, 1],
              opacity: [0.3, 0.5, 0.3]
            }}
            transition={{
              duration: 8,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          />
          <motion.div
            className="absolute bottom-20 right-10 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl"
            animate={{
              scale: [1.2, 1, 1.2],
              opacity: [0.5, 0.3, 0.5]
            }}
            transition={{
              duration: 8,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          />
        </div>

        <div className="max-w-7xl mx-auto relative z-10">
          {/* Header */}
          <motion.div
            className="text-center mb-12 md:mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >


            <h2 className="text-4xl  font-bold  mb-3 md:mb-4 bg-gradient-to-r from-black via-purple-900 to-blue-900 bg-clip-text text-transparent px-4">
              {t('home_page.social.title')}
            </h2>
            <p className="text-slate-900 text-base md:text-lg max-w-2xl mx-auto px-4">
              {t('home_page.social.subtitle')}
            </p>
          </motion.div>


          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-8">

            <motion.div
              className="group"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              <div className="bg-slate-800/50 backdrop-blur-xl rounded-2xl md:rounded-3xl overflow-hidden border border-slate-700/50 shadow-2xl hover:shadow-purple-500/20 transition-all duration-500 h-full">

                <div className="bg-gradient-to-br from-purple-600 via-pink-600 to-orange-500 p-4 sm:p-6 md:p-8 relative overflow-hidden">
                  <motion.div
                    className="absolute inset-0 bg-black/10"
                    animate={{
                      backgroundPosition: ['0% 0%', '100% 100%'],
                    }}
                    transition={{
                      duration: 10,
                      repeat: Infinity,
                      repeatType: "reverse"
                    }}
                  />

                  <div className="relative z-10 flex items-center justify-between gap-3 md:gap-4">
                    <div className="flex items-center gap-3 md:gap-4 flex-1 min-w-0">
                      <motion.div
                        className="w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 bg-white rounded-xl md:rounded-2xl p-1 shadow-2xl flex-shrink-0"
                        transition={{ type: "spring", stiffness: 400 }}
                      >
                        <img
                          src="https://meclis.gov.az//photos/MM/6/Razi_Nurullayev.jpg"
                          alt={t('home_page.hero.name')}
                          className="w-full h-full rounded-lg md:rounded-xl object-cover"
                        />
                      </motion.div>

                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-1">
                          <Instagram className="w-4 h-4 md:w-5 md:h-5 text-white flex-shrink-0" />
                          <h3 className="text-base sm:text-lg md:text-xl font-bold text-white truncate">@razinurullayev</h3>
                        </div>
                        <p className="text-white/90 text-xs md:text-sm font-medium">Instagram</p>
                      </div>
                    </div>

                    <motion.a
                      href="https://www.instagram.com/razinurullayev"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="bg-white text-purple-600 px-3 sm:px-4 md:px-6 py-2 md:py-3 rounded-lg md:rounded-xl text-sm md:text-base font-bold hover:bg-gray-50 transition-all shadow-xl flex items-center gap-1.5 md:gap-2 group/btn flex-shrink-0"
                      whileHover={{ scale: 1.05, y: -2 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      <span className="hidden sm:inline">{t('home_page.social.follow')}</span>
                      <ExternalLink className="w-4 h-4 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-transform" />
                    </motion.a>
                  </div>
                </div>


                <div className="bg-slate-900/50 p-3 sm:p-4 md:p-6">
                  <motion.div
                    className="w-full h-[400px] sm:h-[550px] md:h-[600px] bg-slate-800/50 rounded-xl md:rounded-2xl overflow-hidden border border-slate-700/50 shadow-inner"
                    transition={{ duration: 0.3 }}
                  >
                    <iframe
                      src="https://www.instagram.com/razinurullayev/embed"
                      width="110%"
                      height="100%"
                      style={{ border: 'none' }}
                      title="Instagram Feed"
                      loading="lazy"
                      className="rounded-lg md:rounded-xl"
                    />
                  </motion.div>
                </div>
              </div>
            </motion.div>


            <motion.div
              className="group"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <div className="bg-slate-800/50 backdrop-blur-xl rounded-2xl md:rounded-3xl overflow-hidden border border-slate-700/50 shadow-2xl hover:shadow-blue-500/20 transition-all duration-500 h-full">

                <div className="bg-gradient-to-br from-blue-600 to-blue-500 p-4 sm:p-6 md:p-8 relative overflow-hidden">
                  <motion.div
                    className="absolute inset-0 bg-black/10"
                    animate={{
                      backgroundPosition: ['0% 0%', '100% 100%'],
                    }}
                    transition={{
                      duration: 10,
                      repeat: Infinity,
                      repeatType: "reverse"
                    }}
                  />

                  <div className="relative z-10 flex items-center justify-between gap-3 md:gap-4">
                    <div className="flex items-center gap-3 md:gap-4 flex-1 min-w-0">
                      <motion.div
                        className="w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 bg-white rounded-xl md:rounded-2xl p-1 shadow-2xl flex-shrink-0"
                        transition={{ type: "spring", stiffness: 400 }}
                      >
                        <img
                          src="https://meclis.gov.az//photos/MM/6/Razi_Nurullayev.jpg"
                          alt={t('home_page.hero.name')}
                          className="w-full h-full rounded-lg md:rounded-xl object-cover"
                        />
                      </motion.div>

                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-1">
                          <Facebook className="w-4 h-4 md:w-5 md:h-5 text-white flex-shrink-0" />
                          <h3 className="text-base sm:text-lg md:text-xl font-bold text-white truncate">{t('home_page.hero.name')}</h3>
                        </div>
                        <p className="text-white/90 text-xs md:text-sm font-medium">Facebook</p>
                      </div>
                    </div>

                    <motion.a
                      href="https://www.facebook.com/razi.nur/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="bg-white text-blue-600 px-3 sm:px-4 md:px-6 py-2 md:py-3 rounded-lg md:rounded-xl text-sm md:text-base font-bold hover:bg-gray-50 transition-all shadow-xl flex items-center gap-1.5 md:gap-2 group/btn flex-shrink-0"
                      whileHover={{ scale: 1.05, y: -2 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      <span className="hidden sm:inline">{t('home_page.social.follow')}</span>
                      <ExternalLink className="w-4 h-4 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-transform" />
                    </motion.a>
                  </div>
                </div>


                <div className="bg-slate-900/50 p-3 sm:p-4 md:p-6">
                  <motion.div
                    className="w-full h-[400px] sm:h-[550px] md:h-[600px] bg-slate-800/50 rounded-xl md:rounded-2xl overflow-hidden border border-slate-700/50 shadow-inner flex items-center justify-center"
                    transition={{ duration: 0.3 }}
                  >
                    <iframe
                      src="https://www.facebook.com/plugins/page.php?href=https%3A%2F%2Fwww.facebook.com%2Frazi.nur%2F&tabs=timeline&width=500&height=600&small_header=false&adapt_container_width=true&hide_cover=false&show_facepile=true&appId"
                      width="100%"
                      height="100%"
                      style={{ border: 'none', overflow: 'hidden', maxWidth: '500px' }}
                      title="Facebook Page"
                      className="rounded-lg md:rounded-xl"
                    />
                  </motion.div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>


      <section className="py-16 px-6 bg-gradient-to-b from-white to-gray-50">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-3">{t('home_page.focus_areas.title')}</h2>
            <p className="text-gray-600">{t('home_page.focus_areas.subtitle')}</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {focusAreas.map((area, idx) => (
              <div
                key={idx}
                className="group relative bg-white p-6 rounded-2xl shadow-sm hover:shadow-xl transition-all duration-500 overflow-hidden border border-gray-100 hover:border-blue-200"
              >

                <div className="absolute inset-0 bg-gradient-to-br from-blue-50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>


                <div className="relative z-10">
                  <div className="w-16 h-16 bg-blue-50 rounded-xl flex items-center justify-center mb-4 group-hover:bg-blue-100 group-hover:scale-110 transition-all duration-300">
                    <area.icon className="w-8 h-8 text-blue-900" strokeWidth={2.5} />
                  </div>
                  <h3 className="text-lg font-bold text-gray-900 mb-2 group-hover:text-blue-900 transition-colors">
                    {area.title}
                  </h3>
                  <p className="text-gray-600 text-sm leading-relaxed">{area.desc}</p>
                </div>


                <div className="absolute -right-8 -bottom-8 w-24 h-24 bg-blue-900/5 rounded-full group-hover:scale-150 transition-transform duration-500"></div>
              </div>
            ))}
          </div>
        </div>
      </section>



      <section className="py-16 px-6 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">{t('home_page.activity.title')}</h2>

          <div className="grid md:grid-cols-2 gap-6">

            <a
              href="https://meclis.gov.az/news-dep.php?id=727&lang=az"
              className="group relative overflow-hidden rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 h-72"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-blue-800 via-blue-500 to-blue-950">
                <img
                  src="https://www.meclis.gov.az/main/mm-bina.jpg"
                  alt="Milli Məclis"
                  className="w-full h-full object-cover opacity-20 group-hover:opacity-30 transition-opacity duration-500"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-blue-950/90 via-blue-900/50 to-transparent"></div>

              <div className="relative h-full flex flex-col justify-between p-8">
                <div className="flex items-center gap-3">
                  <div className="w-14 h-14 bg-white/10 backdrop-blur-sm rounded-xl flex items-center justify-center ">
                    <img className='rounded-xl' src="https://upload.wikimedia.org/wikipedia/commons/thumb/1/1b/Logo_of_the_National_Assembly_of_Azerbaijan.svg/1024px-Logo_of_the_National_Assembly_of_Azerbaijan.svg.png" alt="" />
                  </div>
                </div>

                <div>
                  <h3 className="text-3xl font-bold text-white mb-2 group-hover:translate-x-2 transition-transform duration-300">
                    {t('home_page.activity.parliament.title')}
                  </h3>
                  <p className="text-blue-100 text-sm mb-4">{t('home_page.activity.parliament.desc')}</p>
                  <div className="inline-flex items-center gap-2 text-white font-semibold group-hover:gap-4 transition-all">
                    {t('home_page.activity.more')} <ChevronRight className="w-5 h-5" />
                  </div>
                </div>
              </div>
            </a>


            <a
              href="https://sosdem.az/"
              className="group relative overflow-hidden rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 h-72"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-blue-800 via-blue-300 to-slate-400">
                <img
                  src="https://cebheinfo.az/uploads/images/2024/01/720x400/1704203477580240074659414d5b3838.jpg"
                  alt="Qanunvericilik"
                  className="w-full h-full object-cover opacity-15 group-hover:opacity-25 transition-opacity duration-500"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-800/50 to-transparent"></div>

              <div className="relative h-full flex flex-col justify-between p-8">
                <div className="flex items-center gap-3">
                  <div className="w-14 h-14 bg-white/10 backdrop-blur-sm rounded-xl flex items-center justify-center ">
                    <img className='rounded-xl  ' src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQWQ2frV5XCAXpI6mbv_3H2W9eRewBKp40Fiw&s" alt="" />
                  </div>
                </div>

                <div>
                  <h3 className="text-3xl font-bold text-white mb-2 group-hover:translate-x-2 transition-transform duration-300">
                    {t('home_page.activity.party.title')}
                  </h3>
                  <p className="text-slate-100 text-sm mb-4">{t('home_page.activity.party.desc')}</p>
                  <div className="inline-flex items-center gap-2 text-white font-semibold group-hover:gap-4 transition-all">
                    {t('home_page.activity.more')} <ChevronRight className="w-5 h-5" />
                  </div>
                </div>
              </div>
            </a>


            <a
              href="/media"
              className="group relative overflow-hidden rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 h-72"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-blue-600 via-blue-500 to-cyan-100">
                <img
                  src="https://scontent.fgyd20-1.fna.fbcdn.net/v/t39.30808-6/559741502_1362735205248479_6404057634400425253_n.jpg?stp=cp6_dst-jpg_tt6&_nc_cat=106&ccb=1-7&_nc_sid=833d8c&_nc_ohc=dDG5SJEZte8Q7kNvwEOwvBq&_nc_oc=AdkLTmSY6Eu82lg2KafXTfa-a46lR0RB3vuy4rmUwcOdNiy6KoHog3qjSQFaevbY1yw&_nc_zt=23&_nc_ht=scontent.fgyd20-1.fna&_nc_gid=awazibIiXj2IO2ZC0aPj9Q&oh=00_AfmwGa3kt4HRoTJjOW3p3K4Let8IDJAa6L0FEmH8fyoq0w&oe=694EE7F7"
                  alt="Vətəndaşlarla görüşlər"
                  className="w-full h-full object-cover opacity-20 group-hover:opacity-30 transition-opacity duration-500"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-blue-950/90 via-blue-800/50 to-transparent"></div>

              <div className="relative h-full flex flex-col justify-between p-8">
                <div className="flex items-center gap-3">
                  <div className="w-14 h-14 bg-white/10 backdrop-blur-sm rounded-xl flex items-center justify-center border border-white/20">
                    <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                    </svg>
                  </div>
                </div>

                <div>
                  <h3 className="text-3xl font-bold text-white mb-2 group-hover:translate-x-2 transition-transform duration-300">
                    {t('home_page.activity.citizens.title')}
                  </h3>
                  <p className="text-blue-50 text-sm mb-4">{t('home_page.activity.citizens.desc')}</p>
                  <div className="inline-flex items-center gap-2 text-white font-semibold group-hover:gap-4 transition-all">
                    {t('home_page.activity.more')} <ChevronRight className="w-5 h-5" />
                  </div>
                </div>
              </div>
            </a>


            <a
              href="/media"
              className="group relative overflow-hidden rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 h-72"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-teal-800 via-teal-700 to-cyan-900">
                <img
                  src="https://scontent.fgyd20-2.fna.fbcdn.net/v/t39.30808-6/505407246_1266602851528382_9021768316967183277_n.jpg?stp=cp6_dst-jpg_tt6&_nc_cat=108&ccb=1-7&_nc_sid=833d8c&_nc_ohc=Q4QEx_d6YzQQ7kNvwEojCnD&_nc_oc=AdnvjL-2yGYWtVBPU8V7tn7vEI_yVcAiJqe3l9EbzR81VMcxflMf8Gna0DfXmuFCaP0&_nc_zt=23&_nc_ht=scontent.fgyd20-2.fna&_nc_gid=cYDADqDJcCgxDkSRkmLAwQ&oh=00_AfkL0dL-tVnpx1sMGR3l6dtM1J6DjUQtD06CJ3hBu4gk0Q&oe=694F0877"
                  alt="Beynəlxalq fəaliyyət"
                  className="w-full h-full object-cover opacity-20 group-hover:opacity-30 transition-opacity duration-500"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-teal-950/90 via-teal-800/50 to-transparent"></div>

              <div className="relative h-full flex flex-col justify-between p-8">
                <div className="flex items-center gap-3">
                  <div className="w-14 h-14 bg-white/10 backdrop-blur-sm rounded-xl flex items-center justify-center border border-white/20">
                    <Globe className="w-8 h-8 text-white" strokeWidth={2} />
                  </div>

                </div>

                <div>
                  <h3 className="text-3xl font-bold text-white mb-2 group-hover:translate-x-2 transition-transform duration-300">
                    {t('home_page.activity.international.title')}
                  </h3>
                  <p className="text-teal-50 text-sm mb-4">{t('home_page.activity.international.desc')}</p>
                  <div className="inline-flex items-center gap-2 text-white font-semibold group-hover:gap-4 transition-all">
                    {t('home_page.activity.more')} <ChevronRight className="w-5 h-5" />
                  </div>
                </div>
              </div>
            </a>
          </div>
        </div>
      </section>



      <section className="py-16 px-6 bg-white">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">{t('home_page.news.title')}</h2>

          {loading ? (
            <div className="grid md:grid-cols-3 gap-6 mb-8">
              {Array.from({ length: 3 }).map((_, i) => (
                <div key={i} className="bg-white rounded-xl overflow-hidden shadow-sm animate-pulse">
                  <div className="w-full h-48 bg-gray-200"></div>
                  <div className="p-5">
                    <div className="h-4 bg-gray-200 rounded w-1/3 mb-2"></div>
                    <div className="h-6 bg-gray-200 rounded w-3/4"></div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <>
              <div className="grid md:grid-cols-3 gap-6 mb-8">
                {news.map((item) => {
                  const imageUrl = getImageUrl(item.mainImage);

                  return (
                    <a
                      key={item._id}
                      href={`/news/${item.slug.current}`}
                      className="bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-md transition-all duration-300 group"
                    >
                      {imageUrl ? (
                        <img
                          src={imageUrl}
                          alt={item.title}
                          className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                      ) : (
                        <div className="w-full h-48 bg-gradient-to-br from-blue-100 to-slate-100 flex items-center justify-center">
                          <Calendar size={48} className="text-blue-300" />
                        </div>
                      )}
                      <div className="p-5">
                        <div className="flex items-center gap-2 text-sm text-gray-500 mb-2">
                          <Calendar size={16} />
                          {formatDate(item.publishedAt)}
                        </div>
                        <h3 className="font-semibold text-gray-900 group-hover:text-blue-900 transition-colors mb-2">
                          {item.title}
                        </h3>
                        {item.excerpt && (
                          <p className="text-sm text-gray-600 line-clamp-2">
                            {item.excerpt}
                          </p>
                        )}
                        {item.tags && item.tags.length > 0 && (
                          <div className="mt-3 flex flex-wrap gap-2">
                            {item.tags.slice(0, 2).map((tag: string) => (
                              <span
                                key={tag}
                                className="text-xs px-2 py-1 bg-blue-50 text-blue-700 rounded-full"
                              >
                                #{tag}
                              </span>
                            ))}
                          </div>
                        )}
                      </div>
                    </a>
                  );
                })}
              </div>

              {news.length > 0 && (
                <div className="text-center">
                  <a
                    href="/news"
                    className="inline-block bg-blue-900 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-800 transition-all"
                  >
                    {t('home_page.news.read_all')}
                  </a>
                </div>
              )}
            </>
          )}
        </div>
      </section>




      <section className="py-20 px-6 bg-gradient-to-r from-slate-900 to-blue-900 text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-4">{t('home_page.cta.title')}</h2>
          <p className="text-lg text-blue-200 mb-8">{t('home_page.cta.subtitle')}</p>
          <div className="flex gap-4 justify-center flex-wrap">
            <button
              onClick={() => { window.location.href = '/contact'; }}
              className="bg-white text-blue-900 px-8 py-3 rounded-lg font-semibold hover:bg-blue-50 transition-all inline-flex items-center gap-2"
            >
              <Mail size={20} />
              {t('home_page.cta.contact')}
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}