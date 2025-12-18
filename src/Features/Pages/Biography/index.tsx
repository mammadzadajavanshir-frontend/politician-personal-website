

import React from 'react';
import BPage from './BPage';

const BiographyPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-white">
     
      <section className="relative bg-linear-to-br from-[#0f1d3d] via-[#1a2c5b] to-[#243a6b] text-white overflow-hidden">
      
        <div className="absolute inset-0 opacity-5">
          <div className="absolute inset-0" style={{
            backgroundImage: `radial-gradient(circle at 2px 2px, white 1px, transparent 0)`,
            backgroundSize: '40px 40px'
          }} />
        </div>

      
        <div className="absolute top-0 right-0 w-48 h-48 sm:w-72 sm:h-72 lg:w-96 lg:h-96 bg-[#00B5E2] opacity-10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-48 h-48 sm:w-72 sm:h-72 lg:w-96 lg:h-96 bg-[#EF3340] opacity-10 rounded-full blur-3xl" />
        <div className="absolute top-1/2 left-1/3 w-48 h-48 sm:w-72 sm:h-72 lg:w-96 lg:h-96 bg-[#00A94F] opacity-10 rounded-full blur-3xl" />
        
        <div className="container mx-auto px-4 sm:px-6 py-12 sm:py-16 lg:py-24 xl:py-32 relative z-10">
          <div className="flex flex-col lg:flex-row gap-8 lg:gap-16 items-center">

     
            <div className="w-full lg:w-3/5 order-2 lg:order-1 space-y-4 sm:space-y-6 text-center lg:text-left">
              <div className="space-y-3 sm:space-y-4">
                <div className="inline-flex items-center gap-2 sm:gap-3 px-4 sm:px-5 py-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full mb-3 sm:mb-4">
                  <img 
                    className="h-8 w-8 sm:h-10 sm:w-10" 
                    src="https://upload.wikimedia.org/wikipedia/commons/6/6b/Emblem_of_Azerbaijan.svg" 
                    alt="Azerbaijan" 
                  />
                  <span className="text-xs sm:text-sm tracking-wide text-white/90">Azərbaycana Şərəflə Xidmət</span>
                </div>
                
                <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold tracking-tight text-white leading-tight">
                  Razi Nurullayev
                </h1>
              </div>
              
              <div className="flex flex-wrap justify-center lg:justify-start gap-3 sm:gap-4 text-sm sm:text-base lg:text-lg">
                <div className="flex items-center gap-2 bg-white/10 backdrop-blur-sm px-3 sm:px-4 py-2 rounded-full">
                  <span>Milli Məclis Deputatı</span>
                </div>
                <div className="flex items-center gap-2 bg-white/10 backdrop-blur-sm px-3 sm:px-4 py-2 rounded-full">
                  <span>Milli Cəbhə Partiyası Sədri</span>
                </div>
              </div>
              
              <div className="relative pl-4 sm:pl-6 lg:pl-8 py-4 sm:py-6 border-l-4 border-[#EF3340] max-w-2xl mx-auto lg:mx-0">
                <div className="absolute left-0 top-0 w-1 h-full bg-linear-to-b from-[#EF3340] to-transparent" />
                <p className="text-sm sm:text-base lg:text-lg xl:text-xl italic text-white/95 leading-relaxed">
                  "Rəhbərlik sadəcə idarə etmək deyil, xalqa xidmət etmək və dürüstlüklə çalışmaqdır."
                </p>
              </div>
            </div>

            <div className="w-full lg:w-1/2 order-1 lg:order-2 relative">
              <div className="relative w-[880px] max-w-4xl mx-auto lg:max-w-none">
                <div className="relative   overflow-hidden  ">
                  <div className="absolute inset-0 z-10" />
                  <img
                    src="src/assets/bannerphoto.png"
                    alt="Razi Nurullayev"
                    className="w-full h-[450px] sm:h-[500px] lg:h-[550px] object-cover object-center scale-x-[-1]"
                  />
                </div>

              
                <div className="absolute -top-4 -right-4 w-24 h-24 sm:w-32 sm:h-32 bg-[#00B5E2]/20 rounded-full blur-2xl" />
                <div className="absolute -bottom-8 -left-8 w-32 h-32 sm:w-40 sm:h-40 bg-[#EF3340]/20 rounded-full blur-3xl" />
              </div>
            </div>
          </div>
        </div>

       
        <div className="absolute bottom-0 left-0 right-0">
          <div className="flex h-1">
            <div className="flex-1 bg-[#00B5E2]" />
            <div className="flex-1 bg-[#EF3340]" />
            <div className="flex-1 bg-[#00A94F]" />
          </div>
          <svg viewBox="0 0 1440 120" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-auto">
            <path d="M0 120L60 110C120 100 240 80 360 70C480 60 600 60 720 65C840 70 960 80 1080 85C1200 90 1320 90 1380 90L1440 90V120H1380C1320 120 1200 120 1080 120C960 120 840 120 720 120C600 120 480 120 360 120C240 120 120 120 60 120H0Z" fill="white"/>
          </svg>
        </div>
      </section>

      <section>
        <BPage />
      </section>
    </div>
  );

};

export default BiographyPage;