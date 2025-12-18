import React, { useMemo } from 'react';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import BPage from '../Biography/BPage';

// Import the image directly to avoid broken links in production
// Adjust path "../../assets/..." based on your folder structure
import bannerPhoto from '../../../assets/bannerphoto.png';

const BiographyPage: React.FC = () => {
  const { t } = useTranslation();

  // Define stats inside component to access 't'
  const stats = useMemo(() => [
    { number: "15+", label: t('biography_page.stats.experience') },
    { number: "50+", label: t('biography_page.stats.projects') },
    { number: "1M+", label: t('biography_page.stats.impact') }
  ], [t]);

  return (
    <div className="min-h-screen bg-white">
      <style>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-15px); }
        }

        @keyframes pulse-glow {
          0%, 100% { opacity: 0.2; }
          50% { opacity: 0.4; }
        }

        .float-animation {
          animation: float 6s ease-in-out infinite;
        }

        .pulse-glow {
          animation: pulse-glow 4s ease-in-out infinite;
        }
      `}</style>

      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-[#0f1d3d] via-[#1a2c5b] to-[#243a6b] text-white overflow-hidden">
        {/* Subtle pattern */}
        <div className="absolute inset-0 opacity-[0.03]">
          <div className="absolute inset-0" style={{
            backgroundImage: `radial-gradient(circle at 2px 2px, white 1px, transparent 0)`,
            backgroundSize: '40px 40px'
          }} />
        </div>

        {/* Flag color accents */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-[#00B5E2] opacity-10 rounded-full blur-3xl pulse-glow" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#EF3340] opacity-10 rounded-full blur-3xl pulse-glow" style={{ animationDelay: '2s' }} />

        <div className="max-w-[1360px] mx-auto px-6 py-20 lg:py-28 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">

            {/* Text Content */}
            <motion.div
              className="space-y-8"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <div className="space-y-4">
                <motion.div
                  className="inline-flex items-center gap-3 px-4 py-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.2 }}
                >
                  <img
                    className="h-8 w-8"
                    src="https://upload.wikimedia.org/wikipedia/commons/6/6b/Emblem_of_Azerbaijan.svg"
                    alt={t('biography_page.alt_flag')}
                  />
                  <span className="text-sm text-white/90">{t('biography_page.tagline')}</span>
                </motion.div>

                <h1 className="text-5xl lg:text-7xl font-bold text-white">
                  {t('biography_page.name')}
                </h1>
              </div>

              <div className="flex flex-wrap gap-3">
                <div className="px-4 py-2 bg-white/10 backdrop-blur-sm rounded-full text-sm border border-white/20">
                  {t('biography_page.roles.mp')}
                </div>
                <div className="px-4 py-2 bg-white/10 backdrop-blur-sm rounded-full text-sm border border-white/20">
                  {t('biography_page.roles.chairman')}
                </div>
              </div>

              <div className="pl-6 py-4 border-l-4 border-[#EF3340] bg-white/5 backdrop-blur-sm rounded-r-xl">
                <p className="text-lg italic text-white/90 leading-relaxed">
                  {t('biography_page.quote')}
                </p>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-3 gap-4 pt-4">
                {stats.map((stat, index) => (
                  <motion.div
                    key={index}
                    className="text-center p-4 bg-white/5 backdrop-blur-sm rounded-xl border border-white/10"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4 + index * 0.1 }}
                  >
                    <div className="text-3xl font-bold">{stat.number}</div>
                    <div className="text-sm text-white/70 mt-1">{stat.label}</div>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Image */}
            <motion.div
              className="relative"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <div className="relative max-w-md mx-auto lg:max-w-none">
                {/* Glow effect */}
                <div className="absolute inset-0 bg-gradient-to-br from-[#00B5E2]/20 via-[#EF3340]/20 to-[#00A94F]/20 rounded-2xl blur-2xl" />

                <div className="relative overflow-hidden rounded-2xl shadow-2xl border-2 border-white/10">
                  <img
                    src={bannerPhoto} // Using imported image
                    alt={t('biography_page.alt_portrait')}
                    className="w-full h-[500px] object-cover object-center scale-x-[-1]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
                </div>

                {/* Floating decorations */}
                <div className="absolute -bottom-6 -left-6 w-32 h-32 bg-[#EF3340]/30 rounded-full blur-xl float-animation" style={{ animationDelay: '3s' }} />
              </div>
            </motion.div>
          </div>
        </div>

        {/* Bottom tricolor stripe */}
        <div className="absolute bottom-0 left-0 right-0">
          <div className="flex h-1">
            <div className="flex-1 bg-[#00B5E2]" />
            <div className="flex-1 bg-[#EF3340]" />
            <div className="flex-1 bg-[#00A94F]" />
          </div>
          <svg viewBox="0 0 1440 120" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-auto">
            <path d="M0 120L60 110C120 100 240 80 360 70C480 60 600 60 720 65C840 70 960 80 1080 85C1200 90 1320 90 1380 90L1440 90V120H1380C1320 120 1200 120 1080 120C960 120 840 120 720 120C600 120 480 120 360 120C240 120 120 120 60 120H0Z" fill="white" />
          </svg>
        </div>
        <section>
          <BPage />
        </section>
      </section>
    </div>
  );
};

export default BiographyPage;