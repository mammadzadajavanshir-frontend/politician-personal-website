import React, { useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';

const BPage: React.FC = () => {
  const { t } = useTranslation();
  const [visibleSections, setVisibleSections] = useState<Set<number>>(new Set());
  const sectionRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const index = sectionRefs.current.indexOf(entry.target as HTMLDivElement);
            if (index !== -1) {
              setVisibleSections((prev) => new Set(prev).add(index));
            }
          }
        });
      },
      { threshold: 0.1 }
    );

    sectionRefs.current.forEach((ref) => {
      if (ref) observer.observe(ref);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8 sm:py-12">

        {/* Top Stats Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 -mt-12 sm:-mt-16 mb-8 sm:mb-12 relative z-10">
          <div className="bg-white rounded-xl shadow-lg p-4 sm:p-6 border-t-4 border-[#0f1d3d] hover:shadow-xl transition-shadow">
            <div className="text-2xl sm:text-3xl font-bold text-gray-900">{t('b_page.stats.birth_year.value')}</div>
            <div className="text-sm sm:text-base text-gray-600">{t('b_page.stats.birth_year.label')}</div>
          </div>
          <div className="bg-white rounded-xl shadow-lg p-4 sm:p-6 border-t-4 border-[#0f1d3d] hover:shadow-xl transition-shadow">
            <div className="text-2xl sm:text-3xl font-bold text-gray-900">{t('b_page.stats.languages.value')}</div>
            <div className="text-sm sm:text-base text-gray-600">{t('b_page.stats.languages.label')}</div>
          </div>
          <div className="bg-white rounded-xl shadow-lg p-4 sm:p-6 border-t-4 border-[#0f1d3d] hover:shadow-xl transition-shadow sm:col-span-2 lg:col-span-1">
            <div className="text-2xl sm:text-3xl font-bold text-gray-900">{t('b_page.stats.election_year.value')}</div>
            <div className="text-sm sm:text-base text-gray-600">{t('b_page.stats.election_year.label')}</div>
          </div>
        </div>


        {/* Section 0: Early Life */}
        <div
          ref={(el) => { sectionRefs.current[0] = el; }}
          className={`bg-white rounded-2xl shadow-xl p-6 sm:p-8 lg:p-12 mb-6 sm:mb-8 border border-gray-100 transition-all duration-700 ${visibleSections.has(0) ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
        >
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-6 sm:mb-8 pb-3 border-b-2 border-[#0f1d3d]">
            {t('b_page.early_life.title')}
          </h2>

          <div className="prose max-w-none">
            {/* Modified to handle HTML from JSON directly */}
            <p
              className="text-base sm:text-lg text-gray-700 leading-relaxed mb-6"
              dangerouslySetInnerHTML={{ __html: t('b_page.early_life.intro') }}
            />

            <div className="my-6 sm:my-8 rounded-2xl overflow-hidden shadow-2xl">
              <img
                className='w-full h-64 sm:h-80 lg:h-96 object-cover'
                src="https://scontent.fgyd20-2.fna.fbcdn.net/v/t39.30808-6/480299955_1183110076544327_7830141918939167180_n.jpg?_nc_cat=104&ccb=1-7&_nc_sid=833d8c&_nc_ohc=liN8AC2jkj0Q7kNvwHdkInN&_nc_oc=AdnPRGer0BsLyjEgtnqAqOrjy4NsAEDcMU7EHtpDjgL8FO4lImuiTgpk8dBwMMJcgos&_nc_zt=23&_nc_ht=scontent.fgyd20-2.fna&_nc_gid=3mywx-kFsTH9c3ALVbHpag&oh=00_AfkJ0hxcW5f0R9mFJ73Xmbn6jjswvUgcsp2DaDQJz_AJ5w&oe=694766C4"
                alt="Razi Nurullayev"
              />
            </div>

            <div className="bg-gradient-to-r from-blue-50 to-gray-50 rounded-xl p-4 sm:p-6 my-6 sm:my-8">
              <h3 className="text-lg sm:text-xl font-bold text-gray-900 mb-4 sm:mb-6 flex items-center gap-2">
                <div className="w-1 h-5 sm:h-6 bg-[#0f1d3d] rounded"></div>
                {t('b_page.early_life.education_title')}
              </h3>

              <div className="space-y-3 sm:space-y-4">
                {['edu_1', 'edu_2', 'edu_3', 'edu_4', 'edu_5'].map((eduKey) => (
                  <div key={eduKey} className="flex flex-col sm:flex-row gap-2 sm:gap-4">
                    <div className="shrink-0 sm:w-24 font-bold text-[#0f1d3d]">
                      {t(`b_page.early_life.${eduKey}.year`)}
                    </div>
                    <div className="flex-1 text-sm sm:text-base text-gray-700">
                      {t(`b_page.early_life.${eduKey}.desc`)}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-blue-50 border-l-4 border-[#0f1d3d] p-4 sm:p-6 rounded-r-lg">
              <p
                className="text-sm sm:text-base text-gray-800 font-medium"
                dangerouslySetInnerHTML={{ __html: t('b_page.early_life.languages_note') }}
              />
            </div>
          </div>
        </div>

        {/* Section 1: Career */}
        <div
          ref={(el) => { sectionRefs.current[1] = el; }}
          className={`bg-white rounded-2xl shadow-xl p-6 sm:p-8 lg:p-12 mb-6 sm:mb-8 border border-gray-100 transition-all duration-700 delay-200 ${visibleSections.has(1) ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
        >
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-6 sm:mb-8 pb-3 border-b-2 border-[#0f1d3d]">
            {t('b_page.career.title')}
          </h2>

          <div className="space-y-4 sm:space-y-6 text-sm sm:text-base text-gray-700 leading-relaxed">
            <div className="bg-gray-50 p-4 sm:p-6 rounded-xl border-l-4 border-[#0f1d3d]">
              <h3 className="font-bold text-base sm:text-lg text-gray-900 mb-2">{t('b_page.career.journalism.title')}</h3>
              <p>{t('b_page.career.journalism.desc')}</p>
            </div>

            <div className="bg-gray-50 p-4 sm:p-6 rounded-xl border-l-4 border-[#0f1d3d]">
              <h3 className="font-bold text-base sm:text-lg text-gray-900 mb-2">{t('b_page.career.management.title')}</h3>
              <p>{t('b_page.career.management.desc')}</p>
            </div>

            <div className="bg-gray-50 p-4 sm:p-6 rounded-xl border-l-4 border-[#0f1d3d]">
              <h3 className="font-bold text-base sm:text-lg text-gray-900 mb-2">{t('b_page.career.academic.title')}</h3>
              <p>{t('b_page.career.academic.desc')}</p>
            </div>
          </div>
        </div>

        {/* Section 2: Public Activity */}
        <div
          ref={(el) => { sectionRefs.current[2] = el; }}
          className={`bg-white rounded-2xl shadow-xl p-6 sm:p-8 lg:p-12 mb-6 sm:mb-8 border border-gray-100 transition-all duration-700 delay-300 ${visibleSections.has(2) ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
        >
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-6 sm:mb-8 pb-3 border-b-2 border-[#0f1d3d]">
            {t('b_page.public_activity.title')}
          </h2>

          <div className="space-y-4 sm:space-y-6 text-sm sm:text-base lg:text-lg text-gray-700 leading-relaxed">
            <p>{t('b_page.public_activity.p1')}</p>
            <p>{t('b_page.public_activity.p2')}</p>
          </div>

          <div className="my-6 sm:my-8 rounded-2xl overflow-hidden shadow-2xl">
            <img
              className='w-full h-64  sm:h-80 lg:h-96 object-cover'
              src="https://scontent.fgyd20-1.fna.fbcdn.net/v/t39.30808-6/483379938_1198915778297090_7434662717959581567_n.jpg?stp=cp6_dst-jpg_tt6&_nc_cat=111&ccb=1-7&_nc_sid=833d8c&_nc_ohc=gD_uybTzW8IQ7kNvwH6F66q&_nc_oc=AdnOCmj4nhqOEJ8oR5Ld-oLYvvp_O1Ocl7IdIOqUwPFXsGC4hyUthQdJVlm16WSolPo&_nc_zt=23&_nc_ht=scontent.fgyd20-1.fna&_nc_gid=6MjKKHFesSKm-d9DmwFmOA&oh=00_Afk_auZgH6ZQIuTJg5MoYlxjdxaLNXxMswYlC-td-nLFsA&oe=694773F4"
              alt="Meeting"
            />
          </div>
        </div>

        {/* Section 3: Political Activity */}
        <div
          ref={(el) => { sectionRefs.current[3] = el; }}
          className={`bg-gradient-to-br from-[#0f1d3d] to-[#1a2c5b] rounded-2xl shadow-2xl p-6 sm:p-8 lg:p-12 mb-6 sm:mb-8 text-white transition-all duration-700 delay-400 ${visibleSections.has(3) ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
        >
          <h2 className="text-2xl sm:text-3xl font-bold mb-6 sm:mb-8 pb-3 border-b-2 border-white/20">
            {t('b_page.political_activity.title')}
          </h2>

          <div className="space-y-4 sm:space-y-6 text-sm sm:text-base lg:text-lg leading-relaxed text-blue-50">
            <p dangerouslySetInnerHTML={{ __html: t('b_page.political_activity.intro') }} />

            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 sm:p-6 border border-white/20">
              <div className="flex flex-col sm:flex-row items-start gap-3 sm:gap-4">
                <div className="bg-blue-500 text-white px-3 sm:px-4 py-2 rounded-lg font-bold text-lg sm:text-xl">
                  {t('b_page.political_activity.event_2015.year')}
                </div>
                <div>
                  <p className="text-white font-semibold mb-1 text-sm sm:text-base">{t('b_page.political_activity.event_2015.title')}</p>
                  <p className="text-blue-100 text-xs sm:text-sm">{t('b_page.political_activity.event_2015.desc')}</p>
                </div>
              </div>
            </div>

            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 sm:p-6 border border-white/20">
              <div className="flex flex-col sm:flex-row items-start gap-3 sm:gap-4">
                <div className="bg-blue-500 text-white px-3 sm:px-4 py-2 rounded-lg font-bold text-lg sm:text-xl">
                  {t('b_page.political_activity.event_2020.year')}
                </div>
                <div>
                  <p className="text-white font-semibold mb-1 text-sm sm:text-base">{t('b_page.political_activity.event_2020.title')}</p>
                  <p className="text-blue-100 text-xs sm:text-sm">{t('b_page.political_activity.event_2020.desc')}</p>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-6 sm:mt-8 rounded-xl overflow-hidden shadow-2xl">
            <img
              className='w-full h-64  sm:h-80 lg:h-96 object-cover'
              src="https://scontent.fgyd20-2.fna.fbcdn.net/v/t39.30808-6/482239102_1197762651745736_6242046070022565497_n.jpg?_nc_cat=107&ccb=1-7&_nc_sid=a5f93a&_nc_ohc=yIqDmiktMXAQ7kNvwFqfNC6&_nc_oc=AdmvtyjhHwzrKA8S7Vby6LLwV8JUtl2hX-eGHzqscqUfspgXkfGqNI1TO3JWZRyV1xs&_nc_zt=23&_nc_ht=scontent.fgyd20-2.fna&_nc_gid=gDJs-UnJFcXLOniEqJt8Qw&oh=00_AfkoCMVmsiXhCGySox2pPMqFsyHmTVTPX_vrccOjEXPAHQ&oe=69477636"
              alt="Parliament"
            />
          </div>
        </div>

        {/* Section 4: Awards */}
        <div
          ref={(el) => { sectionRefs.current[4] = el; }}
          className={`bg-white rounded-2xl shadow-xl p-6 sm:p-8 lg:p-12 mb-6 sm:mb-8 border border-gray-100 transition-all duration-700 delay-500 ${visibleSections.has(4) ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
        >
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-6 sm:mb-8 pb-3 border-b-2 border-[#0f1d3d]">
            {t('b_page.awards.title')}
          </h2>

          <div className="bg-gradient-to-r from-blue-50 to-gray-50 rounded-xl p-4 sm:p-6 lg:p-8 border-l-4 border-[#0f1d3d]">
            <p
              className="text-sm sm:text-base lg:text-lg text-gray-700 leading-relaxed"
              dangerouslySetInnerHTML={{ __html: t('b_page.awards.desc') }}
            />
          </div>

          <div className="mt-6 sm:mt-8 rounded-2xl overflow-hidden shadow-2xl">
            <img
              className='w-full h-64  sm:h-80 lg:h-96 object-cover'
              src="https://scontent.fgyd20-2.fna.fbcdn.net/v/t39.30808-6/482202814_1195408741981127_321571039919032316_n.jpg?_nc_cat=102&ccb=1-7&_nc_sid=833d8c&_nc_ohc=s6es65yN9GcQ7kNvwEt-6Yl&_nc_oc=Admusygw-7bKhrgNWNj-OKZX5fqayLq0mhP0FP7RcpO7bykqS2OJonLN57YxwBY4T7o&_nc_zt=23&_nc_ht=scontent.fgyd20-2.fna&_nc_gid=r4ek0SY64lvKOf0SodDgOQ&oh=00_AfmjHrhqmkaGX-46nmOqllgdvC6P3KitMnV5V5p-kTeegw&oe=694776C5"
              alt="Award"
            />
          </div>
        </div>

        {/* Section 5: Family */}
        <div
          ref={(el) => { sectionRefs.current[5] = el; }}
          className={`bg-white rounded-2xl shadow-xl p-6 sm:p-8 lg:p-12 mb-6 sm:mb-8 border border-gray-100 transition-all duration-700 delay-600 ${visibleSections.has(5) ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
        >
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-6 sm:mb-8 pb-3 border-b-2 border-[#0f1d3d]">
            {t('b_page.family.title')}
          </h2>

          <div className="text-sm sm:text-base lg:text-lg text-gray-700 leading-relaxed">
            <p>{t('b_page.family.desc')}</p>
          </div>
        </div>
      </div>


    </div>
  );
};

export default BPage;