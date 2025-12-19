import React, { useEffect } from 'react';
import { useTranslation } from 'react-i18next';

const PrivacyPolicy = () => {
    const { t } = useTranslation();

    // Scroll to top when page opens
    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    return (
        <div className="min-h-screen bg-[#f8f9fa] py-12 px-4 sm:px-6 lg:px-8 font-sans animate-fadeIn">
            <div className="max-w-3xl mx-auto bg-white shadow-xl rounded-2xl overflow-hidden">

                {/* Header */}
                <div className="bg-gray-900 px-8 py-10 text-center">
                    <h1 className="text-3xl md:text-4xl font-bold text-white tracking-wide ">
                        {t('privacy.title')}
                    </h1>
                    <p className="text-gray-400 mt-2 text-sm uppercase tracking-widest">
                        {t('privacy.last_updated')}
                    </p>
                </div>

                {/* Content */}
                <div className="px-8 py-10 space-y-8 text-gray-700 leading-relaxed">

                    {/* Introduction */}
                    <section>
                        <h2 className="text-xl font-bold text-gray-900 mb-3 border-b pb-2">{t('privacy.intro.title')}</h2>
                        {/* Using HTML from JSON */}
                        <p className="mb-4" dangerouslySetInnerHTML={{ __html: t('privacy.intro.p1') }} />
                        <p>{t('privacy.intro.p2')}</p>
                    </section>

                    {/* Information We Collect */}
                    <section>
                        <h2 className="text-xl font-bold text-gray-900 mb-3 border-b pb-2">{t('privacy.collect.title')}</h2>
                        <p className="mb-4">
                            {t('privacy.collect.desc')}
                        </p>
                        <ul className="list-disc pl-5 space-y-2">
                            <li dangerouslySetInnerHTML={{ __html: t('privacy.collect.email') }} />
                            <li dangerouslySetInnerHTML={{ __html: t('privacy.collect.usage') }} />
                            <li dangerouslySetInnerHTML={{ __html: t('privacy.collect.storage') }} />
                        </ul>
                    </section>

                    {/* How We Use Information */}
                    <section>
                        <h2 className="text-xl font-bold text-gray-900 mb-3 border-b pb-2">{t('privacy.use.title')}</h2>
                        <p className="mb-4">{t('privacy.use.desc')}</p>
                        <ul className="list-disc pl-5 space-y-2">
                            <li>{t('privacy.use.li1')}</li>
                            <li>{t('privacy.use.li2')}</li>
                            <li>{t('privacy.use.li3')}</li>
                        </ul>
                    </section>

                    {/* Third Party Services */}
                    <section>
                        <h2 className="text-xl font-bold text-gray-900 mb-3 border-b pb-2">{t('privacy.third_party.title')}</h2>
                        <p className="mb-4" dangerouslySetInnerHTML={{ __html: t('privacy.third_party.desc') }} />
                    </section>

                    {/* User Rights */}
                    <section>
                        <h2 className="text-xl font-bold text-gray-900 mb-3 border-b pb-2">{t('privacy.rights.title')}</h2>
                        <p className="mb-4">
                            {t('privacy.rights.desc')}
                        </p>
                        <ul className="list-disc pl-5 space-y-2">
                            <li>{t('privacy.rights.li1')}</li>
                            <li>{t('privacy.rights.li2')}</li>
                            <li>{t('privacy.rights.li3')}</li>
                        </ul>
                        <p
                            className="mt-4 text-sm bg-gray-50 p-4 rounded-lg border border-gray-200"
                            dangerouslySetInnerHTML={{ __html: t('privacy.rights.unsubscribe') }}
                        />
                    </section>

                    {/* Contact */}
                    <section>
                        <h2 className="text-xl font-bold text-gray-900 mb-3 border-b pb-2">{t('privacy.contact.title')}</h2>
                        <p>
                            {t('privacy.contact.desc')}
                        </p>
                        <a href="mailto:info@mcp.az" className="inline-block mt-2 text-blue-600 hover:text-blue-800 font-medium transition-colors">
                            info@mcp.az
                        </a>
                    </section>

                </div>

                {/* Footer of the card */}
                <div className="bg-gray-50 px-8 py-6 border-t border-gray-200 text-center">
                    <a href="/" className="text-sm text-gray-500 hover:text-gray-900 font-medium transition-colors">
                        {t('privacy.return_home')}
                    </a>
                </div>
            </div>
        </div>
    );
};

export default PrivacyPolicy;