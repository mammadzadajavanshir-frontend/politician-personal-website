// import BPage from "../Biography/BPage"

// const BiographyPage = () => {
//     return (
//           <div className="min-h-screen bg-white">
//       {/* Hero Section */}
//       <section className="relative bg-gradient-to-br from-[#0f1d3d] via-[#1a2c5b] to-[#243a6b] text-white overflow-hidden">
//         {/* Subtle pattern overlay */}
//         <div className="absolute inset-0 opacity-5">
//           <div className="absolute inset-0" style={{
//             backgroundImage: `radial-gradient(circle at 2px 2px, white 1px, transparent 0)`,
//             backgroundSize: '40px 40px'
//           }} />
//         </div>

//         {/* Patriotic color accents - Azerbaijan flag colors */}
//         <div className="absolute top-0 right-0 w-96 h-96 bg-[#00B5E2] opacity-10 rounded-full blur-3xl" />
//         <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#EF3340] opacity-10 rounded-full blur-3xl" />
//         <div className="absolute top-1/2 left-1/3 w-96 h-96 bg-[#00A94F] opacity-10 rounded-full blur-3xl" />

//         <div className="container mx-auto px-6 py-24 lg:py-32 relative z-10">
//           <div className="flex  lg:grid-cols-[1.2fr,1fr] gap-16 items-center">

//             {/* Text Content */}
//             <div className="order-2 lg:order-1 space-y-6">
//               <div className="space-y-2">
//                 <div className="inline-flex items-center gap-3 px-5 py-1 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full mb-4">
//                   <img 
//                     className="h-10 w-10  " 
//                     src="https://upload.wikimedia.org/wikipedia/commons/6/6b/Emblem_of_Azerbaijan.svg" 
//                     alt="Azerbaijan" 
//                   />
//                   <span className="text-sm tracking-wide text-white/90">Serving Azerbaijan with Honor</span>
//                 </div>

//                 <h1 className="text-5xl lg:text-6xl xl:text-7xl tracking-tight text-white mb-0">
//                   Razi Nurullayev
//                 </h1>
//                 <div className="flex items-center gap-2">

//                 </div>
//               </div>

//                <div className="flex flex-wrap gap-4 text-lg">
//             <div className="flex items-center gap-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full">

//               <span>Milli Məclis Deputatı</span>
//             </div>
//             <div className="flex items-center gap-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full">

//               <span>Milli Cəbhə Partiyası Sədri</span>
//             </div>
//           </div>

//               <div className="relative pl-8 py-6 border-l-4 border-[#EF3340]">
//                 <div className="absolute left-0 top-0 w-1 h-full bg-gradient-to-b from-[#EF3340] to-transparent" />
//                 <p className="text-lg lg:text-xl italic text-white/95 leading-relaxed">
//                   "Leadership is not about being in charge. It is about taking care of those in your charge and serving the nation with integrity and dedication."
//                 </p>
//               </div>




//             </div>

//             {/* Image Content */}
//             <div className="order-1 lg:order-2 relative">
//               <div className="relative">


//               {/* Full width portrait */}
// <div className="relative w-full rounded-2xl overflow-hidden shadow-2xl border border-white/10">

//   {/* Gradient overlay */}
//   <div className="absolute inset-0 bg-gradient-to-r from-[#0b1b3a]/90 via-[#0b1b3a]/10 to-transparent z-10" />

//   <img
//     src="https://scontent.fgyd20-1.fna.fbcdn.net/v/t39.30808-6/596808001_10164771846532845_8683978032892675321_n.jpg?stp=cp6_dst-jpg_tt6&_nc_cat=111&ccb=1-7&_nc_sid=833d8c&_nc_ohc=6CpvTpewvD8Q7kNvwFr14WW&_nc_oc=Adn-kzs8T2m6lcQ7UYHd5BF7t-tf_X893zziZdhLOtbVlhjPY1fe0xVkYVzmoz5Kzog&_nc_zt=23&_nc_ht=scontent.fgyd20-1.fna&_nc_gid=eNt18kLo9Jh19L0AmCs-Ig&oh=00_AfnFdeXPEek5H72gPNJmDtP1SHLhVnZ8GDSssk4xoTO3tA&oe=69477BE0"
//     alt="Razi Nurullayev"
//     className="w-[590px] h-[400px] lg:h-[520px] object-cover object-center"
//   />

// </div>






//                 {/* Decorative elements with flag colors */}
//                 <div className="absolute -top-4 -right-4 w-32 h-32 bg-[#00B5E2]/20 rounded-full blur-2xl" />
//                 <div className="absolute -bottom-8 -left-8 w-40 h-40 bg-[#EF3340]/20 rounded-full blur-3xl" />
//               </div>
//             </div>
//           </div>
//         </div>

//         {/* Bottom wave decoration with tricolor accent */}
//         <div className="absolute bottom-0 left-0 right-0">
//           <div className="flex h-1">
//             <div className="flex-1 bg-[#00B5E2]" />
//             <div className="flex-1 bg-[#EF3340]" />
//             <div className="flex-1 bg-[#00A94F]" />
//           </div>
//           <svg viewBox="0 0 1440 120" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-auto">
//             <path d="M0 120L60 110C120 100 240 80 360 70C480 60 600 60 720 65C840 70 960 80 1080 85C1200 90 1320 90 1380 90L1440 90V120H1380C1320 120 1200 120 1080 120C960 120 840 120 720 120C600 120 480 120 360 120C240 120 120 120 60 120H0Z" fill="white"/>
//           </svg>
//         </div>
//       </section>


//       <section>
//         <BPage/>
//       </section>
//          </div>



//     )
// }
// export default BiographyPage;





// ============================================
// FILE 1: BiographyPage/index.tsx
// ============================================
import React from 'react';
import { motion } from 'framer-motion';
import BPage from '../Biography/BPage';

const BiographyPage: React.FC = () => {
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
                    alt="Azerbaijan"
                  />
                  <span className="text-sm text-white/90">Azərbaycana Şərəflə Xidmət</span>
                </motion.div>

                <h1 className="text-5xl lg:text-7xl font-bold text-white">
                  Razi Nurullayev
                </h1>
              </div>

              <div className="flex flex-wrap gap-3">
                <div className="px-4 py-2 bg-white/10 backdrop-blur-sm rounded-full text-sm border border-white/20">
                  Milli Məclis Deputatı
                </div>
                <div className="px-4 py-2 bg-white/10 backdrop-blur-sm rounded-full text-sm border border-white/20">
                  Milli Cəbhə Partiyası Sədri
                </div>
              </div>

              <div className="pl-6 py-4 border-l-4 border-[#EF3340] bg-white/5 backdrop-blur-sm rounded-r-xl">
                <p className="text-lg italic text-white/90 leading-relaxed">
                  "Rəhbərlik sadəcə idarə etmək deyil, xalqa xidmət etmək və dürüstlüklə çalışmaqdır."
                </p>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-3 gap-4 pt-4">
                {[
                  { number: "15+", label: "İllık Təcrübə" },
                  { number: "50+", label: "Layihələr" },
                  { number: "1M+", label: "Təsir" }
                ].map((stat, index) => (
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
                <div className=" inset-0 bg-gradient-to-br from-[#00B5E2]/20 via-[#EF3340]/20 to-[#00A94F]/20 rounded-2xl blur-2xl" />

                <div className="relative overflow-hidden rounded-2xl shadow-2xl border-2 border-white/10">
                  <img
                    src="src/assets/bannerphoto.png"
                    alt="Razi Nurullayev"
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