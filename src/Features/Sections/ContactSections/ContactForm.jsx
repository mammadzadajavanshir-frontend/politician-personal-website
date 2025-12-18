import { useState, useRef } from 'react';
import emailjs from '@emailjs/browser';
import { useTranslation } from 'react-i18next';
import { FaRegUser } from "react-icons/fa";
import { MdEmail } from "react-icons/md";
import { TbMessageCircleFilled } from "react-icons/tb";


import mapImage from '../../../assets/imislimap.png'; // --- FIX 1: Correct the import path ---

const SERVICE_ID = 'service_gl96cg6';
const TEMPLATE_ID = 'template_2y7qdii';
const PUBLIC_KEY = '_i0W0jBjvRHh2NKqo';

export default function ContactForm() {
  const { t } = useTranslation();
  const form = useRef(null);
  const [statusMessage, setStatusMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const sendEmail = (e) => {
    e.preventDefault();
    setStatusMessage('');
    setIsLoading(true);

    if (form.current) {
      emailjs.sendForm(SERVICE_ID, TEMPLATE_ID, form.current, PUBLIC_KEY)
        .then((result) => {
          console.log(result.text, 'Message Sent');
          setStatusMessage(t('contact.form.success'));
          if (form.current) form.current.reset();
        })
        .catch((error) => {
          console.error('Error:', error.text);
          setStatusMessage(t('contact.form.error', { message: error.text }));
        })
        .finally(() => {
          setIsLoading(false);
        });
    }
  };

  return (
    <div className="bg-white py-20 px-4">
      <div className="max-w-7xl mx-auto">

        <div className="text-center mb-16">
          <h2 className="text-4xl font-light text-gray-900 mb-3 opacity-0 animate-fadeInUp">
            {t('contact.title')}
          </h2>
          <div className="w-16 h-0.5 bg-gray-800 mx-auto opacity-0 animate-fadeInUp animation-delay-200"></div>
        </div>

        <div className="grid lg:grid-cols-2 gap-16 items-start">

          <div className="space-y-8 opacity-0 animate-fadeInUp animation-delay-300">
            <div className="bg-gray-100 rounded-sm overflow-hidden border border-gray-200">
              <div className="w-full h-96">
                {/* --- FIX 2: Use the imported variable here --- */}
                <img
                  className='w-full h-full object-cover'
                  src={mapImage}
                  alt="Location map"
                />
              </div>
            </div>

            <div className="space-y-4">
              {/* Phone */}
              <div className="flex items-start gap-4 py-3 border-b border-gray-200">
                <div className="text-gray-700 mt-0.5">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"></path>
                  </svg>
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-gray-900 mb-1 uppercase tracking-wide">
                    {t('contact.info.phone')}
                  </h4>
                  <p className="text-gray-600 text-sm">+99450 247-87-77</p>
                </div>
              </div>

              {/* Email */}
              <div className="flex items-start gap-4 py-3 border-b border-gray-200">
                <div className="text-gray-700 mt-0.5">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path>
                  </svg>
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-gray-900 mb-1 uppercase tracking-wide">
                    {t('contact.info.email')}
                  </h4>
                  <p className="text-gray-600 text-sm">81sayli_sd@meclis.gov.az</p>
                </div>
              </div>

              {/* Office Address */}
              <div className="flex items-start gap-4 py-3 border-b border-gray-200">
                <div className="text-gray-700 mt-0.5">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path>
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path>
                  </svg>
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-gray-900 mb-1 uppercase tracking-wide">
                    {t('contact.info.office')}
                  </h4>
                  <p className="text-gray-600 text-sm">
                    {t('contact.info.office_address')}
                  </p>
                </div>
              </div>

              {/* Business Hours */}
              <div className="flex items-start gap-4 py-3 border-b border-gray-200">
                <div className="text-gray-700 mt-0.5">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                  </svg>
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-gray-900 mb-1 uppercase tracking-wide">
                    {t('contact.info.hours')}
                  </h4>
                  <p
                    className="text-gray-600 text-sm"
                    dangerouslySetInnerHTML={{ __html: t('contact.info.hours_value') }}
                  ></p>
                </div>
              </div>
            </div>
          </div>

          <div className="opacity-0 animate-fadeInUp animation-delay-400">
            <div className="bg-gray-50 border border-gray-200 p-8 relative">
              <h3 className="text-2xl font-light text-gray-900 mb-8">
                {t('contact.form.title')}
              </h3>

              <form ref={form} onSubmit={sendEmail} className="space-y-6">
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
                    <i className="text-gray-500"><FaRegUser /></i>
                  </div>
                  <input
                    type="text"
                    name="name"
                    placeholder={t('contact.form.name_placeholder')}
                    className="w-full pl-10 pr-4 py-3 bg-white border border-gray-300 text-gray-900 placeholder-gray-400 focus:outline-none focus:border-gray-900 transition-colors"
                    required
                  />
                </div>

                <div className="relative">
                  <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
                    <i className="text-gray-500"><MdEmail /></i>
                  </div>
                  <input
                    type="email"
                    name="email"
                    placeholder={t('contact.form.email_placeholder')}
                    className="w-full pl-10 pr-4 py-3 bg-white border border-gray-300 text-gray-900 placeholder-gray-400 focus:outline-none focus:border-gray-900 transition-colors"
                    required
                  />
                </div>

                <div className="relative">
                  <div className="absolute top-4 left-3 pointer-events-none">
                    <i className="text-gray-500"><TbMessageCircleFilled /></i>
                  </div>
                  <textarea
                    rows="6"
                    name="message"
                    placeholder={t('contact.form.message_placeholder')}
                    className="w-full pl-10 pr-4 py-3 bg-white border border-gray-300 text-gray-900 placeholder-gray-400 focus:outline-none focus:border-gray-900 transition-colors resize-none"
                    required
                  ></textarea>
                </div>

                <button
                  type="submit"
                  disabled={isLoading}
                  className="w-full bg-gray-900 text-white font-normal py-3 px-6 hover:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-gray-900 focus:ring-offset-2 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isLoading ? t('contact.form.sending') : t('contact.form.submit')}
                </button>
              </form>

              <span className="absolute -bottom-8 -right-8 z-[-1] opacity-30 pointer-events-none">
                <svg width="107" height="134" viewBox="0 0 107 134" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <circle cx="104.999" cy="132" r="1.66667" transform="rotate(180 104.999 132)" fill="#4338ca"></circle>
                  <circle cx="104.999" cy="117.333" r="1.66667" transform="rotate(180 104.999 117.333)" fill="#4338ca"></circle>
                  <circle cx="104.999" cy="102.667" r="1.66667" transform="rotate(180 104.999 102.667)" fill="#4338ca"></circle>
                  <circle cx="90.3333" cy="132" r="1.66667" transform="rotate(180 90.3333 132)" fill="#4338ca"></circle>
                  <circle cx="90.3333" cy="117.333" r="1.66667" transform="rotate(180 90.3333 117.333)" fill="#4338ca"></circle>
                  <circle cx="75.6654" cy="132" r="1.66667" transform="rotate(180 75.6654 132)" fill="#4338ca"></circle>
                  <circle cx="60.9993" cy="132" r="1.66667" transform="rotate(180 60.9993 132)" fill="#4338ca"></circle>
                  <circle cx="46.3333" cy="132" r="1.66667" transform="rotate(180 46.3333 132)" fill="#4338ca"></circle>
                </svg>
              </span>
            </div>

            {statusMessage && (
              <div className={`mt-4 p-4 text-sm border ${statusMessage.startsWith('✅')
                ? 'bg-green-50 text-green-800 border-green-200'
                : 'bg-red-50 text-red-800 border-red-200'
                }`}>
                {statusMessage}
              </div>
            )}
          </div>
        </div>
      </div>

      <style>{`
                @keyframes fadeInUp { from { opacity: 0; transform: translateY(30px); } to { opacity: 1; transform: translateY(0); } }
                .animate-fadeInUp { animation: fadeInUp 0.8s ease-out forwards; }
                .animation-delay-200 { animation-delay: 0.2s; }
                .animation-delay-300 { animation-delay: 0.3s; }
                .animation-delay-400 { animation-delay: 0.4s; }
            `}</style>
    </div>
  );
}