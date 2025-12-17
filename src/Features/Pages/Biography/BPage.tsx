// import React, { useEffect, useRef, useState } from 'react';

// interface TimelineItem {
//   year: string;
//   description: string;
// }

// interface Award {
//   year: string;
//   title: string;
// }

// const BPage: React.FC = () => {
//   const [visibleSections, setVisibleSections] = useState<Set<number>>(new Set());
//   const sectionRefs = useRef<(HTMLDivElement | null)[]>([]);

//   useEffect(() => {
//     const observer = new IntersectionObserver(
//       (entries) => {
//         entries.forEach((entry) => {
//           if (entry.isIntersecting) {
//             const index = sectionRefs.current.indexOf(entry.target as HTMLDivElement);
//             if (index !== -1) {
//               setVisibleSections((prev) => new Set(prev).add(index));
//             }
//           }
//         });
//       },
//       { threshold: 0.1 }
//     );

//     sectionRefs.current.forEach((ref) => {
//       if (ref) observer.observe(ref);
//     });

//     return () => observer.disconnect();
//   }, []);

 



//   const ImagePlaceholder: React.FC<{ text: string }> = ({ text }) => (
//     <div className="w-full h-96 bg-gradient-to-br from-purple-100 to-indigo-100 rounded-lg flex items-center justify-center my-8 border-2 border-dashed border-purple-400">
//       <span className="text-xl text-purple-600">📸 {text}</span>
//     </div>
//   );

//   const Timeline: React.FC<{ items: TimelineItem[] }> = ({ items }) => (
//     <div className="relative pl-8 border-l-4 border-purple-500 my-8">
//       {items.map((item, idx) => (
//         <div key={idx} className="mb-8 relative">
//           <div className="absolute -left-10 top-0 w-4 h-4 bg-purple-500 rounded-full border-4 border-white shadow-lg" />
//           <p className="text-justify">
//             <strong className="text-purple-600 text-lg">{item.year}:</strong> {item.description}
//           </p>
//         </div>
//       ))}
//     </div>
//   );

//   const AwardCard: React.FC<{ award: Award }> = ({ award }) => (
//     <div className="bg-gradient-to-br from-purple-50 to-indigo-50 p-5 rounded-lg border-l-4 border-purple-500">
//       <strong className="text-purple-600 block mb-2">{award.year}</strong>
//       <p className="text-gray-700">{award.title}</p>
//     </div>
//   );

//   return (
//     <div className="min-h-screen bg-gray-50">
     

//       <div className="max-w-4xl mx-auto px-5 py-10">
//         {/* Section 1: Early Life */}
//         <div
          
//           >
//           <h2 className="text-3xl font-bold text-purple-600 mb-5 pb-3 border-b-4 border-purple-600">
//             İlk Həyatı və Təhsili
//           </h2>
//           <p className="mb-4 text-justify leading-relaxed">
//            Razi  Nurullayev — 1 aprel 1971-ci ildə İmişli rayonunun Xəlfəli kəndində anadan olmuş Azərbaycan siyasətçisidir
//           </p>

//           <img className='w-full h-auto rounded-xl mb-6' src="https://scontent.fgyd20-2.fna.fbcdn.net/v/t39.30808-6/480299955_1183110076544327_7830141918939167180_n.jpg?_nc_cat=104&ccb=1-7&_nc_sid=833d8c&_nc_ohc=liN8AC2jkj0Q7kNvwHdkInN&_nc_oc=AdnPRGer0BsLyjEgtnqAqOrjy4NsAEDcMU7EHtpDjgL8FO4lImuiTgpk8dBwMMJcgos&_nc_zt=23&_nc_ht=scontent.fgyd20-2.fna&_nc_gid=3mywx-kFsTH9c3ALVbHpag&oh=00_AfkJ0hxcW5f0R9mFJ73Xmbn6jjswvUgcsp2DaDQJz_AJ5w&oe=694766C4" alt="" />

//           <p className="mb-4 text-justify leading-relaxed">
//            1978–1988 — İmişli rayonu Xəlfəli kənd orta məktəbi
//           </p>
          
//           <p className="mb-4 text-justify leading-relaxed">
//             1992–1997 — Azərbaycan Dillər Universiteti (ingilis-fransız dilləri fakültəsi)
//           </p>
          
//           <p className="mb-4 text-justify leading-relaxed">
//             2000–2005 — Cənubi-Rusiya Humanitar İnstitutu, hüquq fakültəsi
//           </p>
          
//           <p className=" mb-4 text-justify leading-relaxed">
//           2004 — Kanada, Montrealdə John Abbott College-də Beynəlxalq İnsan Hüquqları üzrə təlim. 
//           </p>
//            <p className="text-justify mb-4 leading-relaxed">
//           2009 — ABŞ, Kolumbiya Universiteti, Beynəlxalq və Dövlət Siyasəti Məktəbi kursu
//           </p>
//            <p className="text-justify leading-relaxed">
//           Dillər: Azərbaycan, rus, ingilis, fransız və türk dillərini bilir
//           </p>
//         </div>

//         {/* Section 2: Cultural Activity */}
//         <div
//           ref={(el) => { sectionRefs.current[1] = el; }}
//           className={`bg-white my-10 p-10 rounded-xl shadow-lg transition-all duration-700 delay-200 ${
//             visibleSections.has(1) ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
//           }`}
//         >
//           <h2 className="text-3xl font-bold text-purple-600 mb-5 pb-3 border-b-4 border-purple-600">
//             Əmək və Mədəni Fəaliyyət
//           </h2>
          
//           <p className="mb-4 text-justify leading-relaxed">
//          “ÇAĞ” qəzetində beynəlxalq siyasət, mədəniyyət və inkişaf mövzularında yazılar yazıb və xarici qəzetlərdən tərcümələr edib.
//           </p>

//           <p className="mb-4 text-justify leading-relaxed">
//            VIP xidmət üzrə iş: “Hyatt Regency” hotelində çalışıb; müxtəlif şirkətlərdə tərcüməçi və menecer köməkçisi kimi fəaliyyət göstərib.
//           </p>

//           <p className="mb-4 text-justify leading-relaxed">
//             Azərbaycan Dillər Universitetində ingilis dili üzrə mühazirələr deyib və AMEA institularında elmi işçi olub.
//           </p>
          
//          <img className='w-full h-auto rounded-xl shadow-md' src="https://scontent.fgyd20-2.fna.fbcdn.net/v/t39.30808-6/482255275_1199068404948494_6129458724718437975_n.jpg?stp=cp6_dst-jpg_tt6&_nc_cat=108&ccb=1-7&_nc_sid=833d8c&_nc_ohc=yCJZxvCTg_8Q7kNvwGNW312&_nc_oc=AdkiD5e5Xdt9kT5KsdVvGvxmTUm649z2RchIdFAI0j9C3TCH9sLUNxUH3eB6ttWQeg0&_nc_zt=23&_nc_ht=scontent.fgyd20-2.fna&_nc_gid=vkOAPjq9awkfzpRLcbSHcA&oh=00_Afks2WHTZNPJ_GjJXo7LsIgvl28-KtyT81MN31W-puLgEg&oe=69479FBA" alt="" />
//         </div>

//         {/* Section 3: Sports Activity */}
//         <h2 className="text-3xl font-bold text-purple-600 mb-5 pb-3 border-b-4 border-purple-600">
//   İctimai Fəaliyyət
// </h2>

// <p className="mb-4 text-justify leading-relaxed">
//   Razi Nurullayev uzun illər ərzində vətəndaş cəmiyyəti institutlarında, ictimai birliklərdə
//   və siyasi platformalarda fəal iştirak etmişdir. O, ictimai maarifləndirmə, sosial ədalət,
//   insan hüquqları və demokratik inkişaf mövzularında çıxışlar edib.
// </p>

// <p className="mb-4 text-justify leading-relaxed">
//   Müxtəlif regionlarda vətəndaşlarla görüşlər keçirərək onların problemlərini dinləmiş,
//   sosial məsələlərin parlament səviyyəsində qaldırılmasına təşəbbüs göstərmişdir.
// </p>

// <ImagePlaceholder text="Razi Nurullayev vətəndaşlarla görüş zamanı" />


//        <h2 className="text-3xl font-bold text-purple-600 mb-5 pb-3 border-b-4 border-purple-600">
//   Siyasi Fəaliyyət
// </h2>

// <p className="mb-4 text-justify leading-relaxed">
//   Razi Nurullayev Azərbaycan siyasətində müxalifət fəaliyyəti ilə tanınmışdır.
//   O, uzun müddət Azərbaycan Xalq Cəbhəsi Partiyasında rəhbər vəzifələrdə çalışmış,
//   xarici əlaqələr üzrə sədr müavini olmuşdur.
// </p>

// <p className="mb-4 text-justify leading-relaxed">
//   2015-ci ildə Milli Cəbhə Partiyasını təsis etmiş və partiyanın sədri seçilmişdir.
//   2020-ci ildən etibarən Azərbaycan Respublikası Milli Məclisinin deputatıdır
//   (79 saylı İmişli seçki dairəsi).
// </p>



// <ImagePlaceholder text="Razi Nurullayev Milli Məclisdə" />

//        <h2 className="text-3xl font-bold text-purple-600 mb-5 pb-3 border-b-4 border-purple-600">
//   Mükafatlar və Təltiflər
// </h2>

// <p className="mb-4 text-justify leading-relaxed">
//   Razi Nurullayev Azərbaycan Respublikasında ictimai-siyasi fəaliyyətinə görə
//   “Heydər Əliyevin 100 illiyi (1923–2023)” yubiley medalı ilə təltif edilmişdir.
// </p>

// <ImagePlaceholder text="Rəsmi təltif mərasimi" />


//         <h2 className="text-3xl font-bold text-purple-600 mb-5 pb-3 border-b-4 border-purple-600">
//   Ailə
// </h2>

// <p className="mb-4 text-justify leading-relaxed">
//   Razi Nurullayev ailəlidir və iki övladı var. Şəxsi həyatını ictimai fəaliyyətdən
//   kənarda saxlamağa üstünlük verir.
// </p>

// <ImagePlaceholder text="Razi Nurullayev – şəxsi həyat (rəsmi olmayan şəkil istifadə olunmur)" />

//       </div>

//       {/* Footer */}
//       <footer className="bg-gray-800 text-white text-center py-8 mt-16">
//         <p className="mb-2">&copy; 2024 Mehriban Əliyeva Bioqrafiyası</p>
//         <p>Azərbaycan Respublikasının Birinci vitse-prezidenti</p>
//       </footer>
//     </div>
//   );
// };

// export default BPage;

// BiographyPage/BPage.tsx

import React, { useEffect, useRef, useState } from 'react';

const BPage: React.FC = () => {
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
        {/* Quick Info Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 -mt-12 sm:-mt-16 mb-8 sm:mb-12 relative z-10">
          <div className="bg-white rounded-xl shadow-lg p-4 sm:p-6 border-t-4 border-[#0f1d3d] hover:shadow-xl transition-shadow">
            <div className="text-2xl sm:text-3xl font-bold text-gray-900">1971</div>
            <div className="text-sm sm:text-base text-gray-600">Doğum ili</div>
          </div>
          <div className="bg-white rounded-xl shadow-lg p-4 sm:p-6 border-t-4 border-[#0f1d3d] hover:shadow-xl transition-shadow">
            <div className="text-2xl sm:text-3xl font-bold text-gray-900">5</div>
            <div className="text-sm sm:text-base text-gray-600">Dil bilgisi</div>
          </div>
          <div className="bg-white rounded-xl shadow-lg p-4 sm:p-6 border-t-4 border-[#0f1d3d] hover:shadow-xl transition-shadow sm:col-span-2 lg:col-span-1">
            <div className="text-2xl sm:text-3xl font-bold text-gray-900">2020</div>
            <div className="text-sm sm:text-base text-gray-600">Deputat seçilmə ili</div>
          </div>
        </div>

        {/* Biography Section */}
        <div
          ref={(el) => { sectionRefs.current[0] = el; }}
          className={`bg-white rounded-2xl shadow-xl p-6 sm:p-8 lg:p-12 mb-6 sm:mb-8 border border-gray-100 transition-all duration-700 ${
            visibleSections.has(0) ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-6 sm:mb-8 pb-3 border-b-2 border-[#0f1d3d]">
            İlk Həyatı və Təhsili
          </h2>
          
          <div className="prose max-w-none">
            <p className="text-base sm:text-lg text-gray-700 leading-relaxed mb-6">
              Razi Nurullayev — <strong className="text-[#0f1d3d]">1 aprel 1971-ci</strong> ildə İmişli rayonunun Xəlfəli kəndində anadan olmuş Azərbaycan siyasətçisidir.
            </p>

            <div className="my-6 sm:my-8 rounded-2xl overflow-hidden shadow-2xl">
              <img 
                className='w-full h-64 sm:h-80 lg:h-96 object-cover' 
                src="https://scontent.fgyd20-2.fna.fbcdn.net/v/t39.30808-6/480299955_1183110076544327_7830141918939167180_n.jpg?_nc_cat=104&ccb=1-7&_nc_sid=833d8c&_nc_ohc=liN8AC2jkj0Q7kNvwHdkInN&_nc_oc=AdnPRGer0BsLyjEgtnqAqOrjy4NsAEDcMU7EHtpDjgL8FO4lImuiTgpk8dBwMMJcgos&_nc_zt=23&_nc_ht=scontent.fgyd20-2.fna&_nc_gid=3mywx-kFsTH9c3ALVbHpag&oh=00_AfkJ0hxcW5f0R9mFJ73Xmbn6jjswvUgcsp2DaDQJz_AJ5w&oe=694766C4" 
                alt="Razi Nurullayev" 
              />
            </div>

            {/* Education Timeline */}
            <div className="bg-gradient-to-r from-blue-50 to-gray-50 rounded-xl p-4 sm:p-6 my-6 sm:my-8">
              <h3 className="text-lg sm:text-xl font-bold text-gray-900 mb-4 sm:mb-6 flex items-center gap-2">
                <div className="w-1 h-5 sm:h-6 bg-[#0f1d3d] rounded"></div>
                Təhsil Mərhələləri
              </h3>
              
              <div className="space-y-3 sm:space-y-4">
                <div className="flex flex-col sm:flex-row gap-2 sm:gap-4">
                  <div className="flex-shrink-0 sm:w-24 font-bold text-[#0f1d3d]">1978–1988</div>
                  <div className="flex-1 text-sm sm:text-base text-gray-700">İmişli rayonu Xəlfəli kənd orta məktəbi</div>
                </div>
                
                <div className="flex flex-col sm:flex-row gap-2 sm:gap-4">
                  <div className="flex-shrink-0 sm:w-24 font-bold text-[#0f1d3d]">1992–1997</div>
                  <div className="flex-1 text-sm sm:text-base text-gray-700">Azərbaycan Dillər Universiteti (ingilis-fransız dilləri fakültəsi)</div>
                </div>
                
                <div className="flex flex-col sm:flex-row gap-2 sm:gap-4">
                  <div className="flex-shrink-0 sm:w-24 font-bold text-[#0f1d3d]">2000–2005</div>
                  <div className="flex-1 text-sm sm:text-base text-gray-700">Cənubi-Rusiya Humanitar İnstitutu, hüquq fakültəsi</div>
                </div>
                
                <div className="flex flex-col sm:flex-row gap-2 sm:gap-4">
                  <div className="flex-shrink-0 sm:w-24 font-bold text-[#0f1d3d]">2004</div>
                  <div className="flex-1 text-sm sm:text-base text-gray-700">Kanada, Montrealdə John Abbott College-də Beynəlxalq İnsan Hüquqları üzrə təlim</div>
                </div>
                
                <div className="flex flex-col sm:flex-row gap-2 sm:gap-4">
                  <div className="flex-shrink-0 sm:w-24 font-bold text-[#0f1d3d]">2009</div>
                  <div className="flex-1 text-sm sm:text-base text-gray-700">ABŞ, Kolumbiya Universiteti, Beynəlxalq və Dövlət Siyasəti Məktəbi kursu</div>
                </div>
              </div>
            </div>

            <div className="bg-blue-50 border-l-4 border-[#0f1d3d] p-4 sm:p-6 rounded-r-lg">
              <p className="text-sm sm:text-base text-gray-800 font-medium">
                <strong className="text-[#0f1d3d]">Dil bilikləri:</strong> Azərbaycan, rus, ingilis, fransız və türk dillərini bilir
              </p>
            </div>
          </div>
        </div>

        {/* Professional Activity */}
        <div
          ref={(el) => { sectionRefs.current[1] = el; }}
          className={`bg-white rounded-2xl shadow-xl p-6 sm:p-8 lg:p-12 mb-6 sm:mb-8 border border-gray-100 transition-all duration-700 delay-200 ${
            visibleSections.has(1) ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-6 sm:mb-8 pb-3 border-b-2 border-[#0f1d3d]">
            Əmək və Peşəkar Fəaliyyət
          </h2>
          
          <div className="space-y-4 sm:space-y-6 text-sm sm:text-base text-gray-700 leading-relaxed">
            <div className="bg-gray-50 p-4 sm:p-6 rounded-xl border-l-4 border-[#0f1d3d]">
              <h3 className="font-bold text-base sm:text-lg text-gray-900 mb-2">Jurnalistika və Media</h3>
              <p>"ÇAĞ" qəzetində beynəlxalq siyasət, mədəniyyət və inkişaf mövzularında yazılar yazıb və xarici qəzetlərdən tərcümələr edib.</p>
            </div>

            <div className="bg-gray-50 p-4 sm:p-6 rounded-xl border-l-4 border-[#0f1d3d]">
              <h3 className="font-bold text-base sm:text-lg text-gray-900 mb-2">VIP Xidmət və İdarəetmə</h3>
              <p>"Hyatt Regency" hotelində çalışıb; müxtəlif şirkətlərdə tərcüməçi və menecer köməkçisi kimi fəaliyyət göstərib.</p>
            </div>

            <div className="bg-gray-50 p-4 sm:p-6 rounded-xl border-l-4 border-[#0f1d3d]">
              <h3 className="font-bold text-base sm:text-lg text-gray-900 mb-2">Akademik Fəaliyyət</h3>
              <p>Azərbaycan Dillər Universitetində ingilis dili üzrə mühazirələr deyib və AMEA institularında elmi işçi olub.</p>
            </div>
          </div>

          <div className="my-6 sm:my-8 rounded-2xl overflow-hidden w-full h-64  sm:h-80 lg:h-96 object-cover shadow-2xl">
            <img 
              className='w-full h-64  sm:h-80 lg:h-96 object-cover' 
              src="https://scontent.fgyd20-2.fna.fbcdn.net/v/t39.30808-6/482255275_1199068404948494_6129458724718437975_n.jpg?stp=cp6_dst-jpg_tt6&_nc_cat=108&ccb=1-7&_nc_sid=833d8c&_nc_ohc=yCJZxvCTg_8Q7kNvwGNW312&_nc_oc=AdkiD5e5Xdt9kT5KsdVvGvxmTUm649z2RchIdFAI0j9C3TCH9sLUNxUH3eB6ttWQeg0&_nc_zt=23&_nc_ht=scontent.fgyd20-2.fna&_nc_gid=vkOAPjq9awkfzpRLcbSHcA&oh=00_Afks2WHTZNPJ_GjJXo7LsIgvl28-KtyT81MN31W-puLgEg&oe=69479FBA" 
              alt="Razi Nurullayev fəaliyyət" 
            />
          </div>
        </div>

        {/* Public Activity */}
        <div
          ref={(el) => { sectionRefs.current[2] = el; }}
          className={`bg-white rounded-2xl shadow-xl p-6 sm:p-8 lg:p-12 mb-6 sm:mb-8 border border-gray-100 transition-all duration-700 delay-300 ${
            visibleSections.has(2) ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-6 sm:mb-8 pb-3 border-b-2 border-[#0f1d3d]">
            İctimai Fəaliyyət
          </h2>
          
          <div className="space-y-4 sm:space-y-6 text-sm sm:text-base lg:text-lg text-gray-700 leading-relaxed">
            <p>
              Razi Nurullayev uzun illər ərzində vətəndaş cəmiyyəti institutlarında, ictimai birliklərdə və siyasi platformalarda fəal iştirak etmişdir. O, ictimai maarifləndirmə, sosial ədalət, insan hüquqları və demokratik inkişaf mövzularında çıxışlar edib.
            </p>

            <p>
              Müxtəlif regionlarda vətəndaşlarla görüşlər keçirərək onların problemlərini dinləmiş, sosial məsələlərin parlament səviyyəsində qaldırılmasına təşəbbüs göstərmişdir.
            </p>
          </div>

          <div className="my-6 sm:my-8 rounded-2xl overflow-hidden shadow-2xl">
            <img 
              className='w-full h-64  sm:h-80 lg:h-96 object-cover' 
              src="https://scontent.fgyd20-1.fna.fbcdn.net/v/t39.30808-6/483379938_1198915778297090_7434662717959581567_n.jpg?stp=cp6_dst-jpg_tt6&_nc_cat=111&ccb=1-7&_nc_sid=833d8c&_nc_ohc=gD_uybTzW8IQ7kNvwH6F66q&_nc_oc=AdnOCmj4nhqOEJ8oR5Ld-oLYvvp_O1Ocl7IdIOqUwPFXsGC4hyUthQdJVlm16WSolPo&_nc_zt=23&_nc_ht=scontent.fgyd20-1.fna&_nc_gid=6MjKKHFesSKm-d9DmwFmOA&oh=00_Afk_auZgH6ZQIuTJg5MoYlxjdxaLNXxMswYlC-td-nLFsA&oe=694773F4" 
              alt="Vətəndaşlarla görüş" 
            />
          </div>
        </div>

        {/* Political Activity */}
        <div
          ref={(el) => { sectionRefs.current[3] = el; }}
          className={`bg-gradient-to-br from-[#0f1d3d] to-[#1a2c5b] rounded-2xl shadow-2xl p-6 sm:p-8 lg:p-12 mb-6 sm:mb-8 text-white transition-all duration-700 delay-400 ${
            visibleSections.has(3) ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <h2 className="text-2xl sm:text-3xl font-bold mb-6 sm:mb-8 pb-3 border-b-2 border-white/20">
            Siyasi Fəaliyyət
          </h2>
          
          <div className="space-y-4 sm:space-y-6 text-sm sm:text-base lg:text-lg leading-relaxed text-blue-50">
            <p>
              Razi Nurullayev Azərbaycan siyasətində müxalifət fəaliyyəti ilə tanınmışdır. O, uzun müddət <strong className="text-white">Azərbaycan Xalq Cəbhəsi Partiyasında</strong> rəhbər vəzifələrdə çalışmış, xarici əlaqələr üzrə sədr müavini olmuşdur.
            </p>

            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 sm:p-6 border border-white/20">
              <div className="flex flex-col sm:flex-row items-start gap-3 sm:gap-4">
                <div className="bg-blue-500 text-white px-3 sm:px-4 py-2 rounded-lg font-bold text-lg sm:text-xl">2015</div>
                <div>
                  <p className="text-white font-semibold mb-1 text-sm sm:text-base">Milli Cəbhə Partiyasının təsisi</p>
                  <p className="text-blue-100 text-xs sm:text-sm">Partiyanın sədri seçilmişdir</p>
                </div>
              </div>
            </div>

            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 sm:p-6 border border-white/20">
              <div className="flex flex-col sm:flex-row items-start gap-3 sm:gap-4">
                <div className="bg-blue-500 text-white px-3 sm:px-4 py-2 rounded-lg font-bold text-lg sm:text-xl">2020</div>
                <div>
                  <p className="text-white font-semibold mb-1 text-sm sm:text-base">Milli Məclis Deputatı</p>
                  <p className="text-blue-100 text-xs sm:text-sm">79 saylı İmişli seçki dairəsi</p>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-6 sm:mt-8 rounded-xl overflow-hidden shadow-2xl">
            <img 
              className='w-full h-64  sm:h-80 lg:h-96 object-cover' 
              src="https://scontent.fgyd20-2.fna.fbcdn.net/v/t39.30808-6/482239102_1197762651745736_6242046070022565497_n.jpg?_nc_cat=107&ccb=1-7&_nc_sid=a5f93a&_nc_ohc=yIqDmiktMXAQ7kNvwFqfNC6&_nc_oc=AdmvtyjhHwzrKA8S7Vby6LLwV8JUtl2hX-eGHzqscqUfspgXkfGqNI1TO3JWZRyV1xs&_nc_zt=23&_nc_ht=scontent.fgyd20-2.fna&_nc_gid=gDJs-UnJFcXLOniEqJt8Qw&oh=00_AfkoCMVmsiXhCGySox2pPMqFsyHmTVTPX_vrccOjEXPAHQ&oe=69477636" 
              alt="Milli Məclis" 
            />
          </div>
        </div>

        {/* Awards */}
        <div
          ref={(el) => { sectionRefs.current[4] = el; }}
          className={`bg-white rounded-2xl shadow-xl p-6 sm:p-8 lg:p-12 mb-6 sm:mb-8 border border-gray-100 transition-all duration-700 delay-500 ${
            visibleSections.has(4) ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-6 sm:mb-8 pb-3 border-b-2 border-[#0f1d3d]">
            Mükafatlar və Təltiflər
          </h2>
          
          <div className="bg-gradient-to-r from-blue-50 to-gray-50 rounded-xl p-4 sm:p-6 lg:p-8 border-l-4 border-[#0f1d3d]">
            <p className="text-sm sm:text-base lg:text-lg text-gray-700 leading-relaxed">
              Razi Nurullayev Azərbaycan Respublikasında ictimai-siyasi fəaliyyətinə görə <strong className="text-[#0f1d3d]">"Heydər Əliyevin 100 illiyi (1923–2023)"</strong> yubiley medalı ilə təltif edilmişdir.
            </p>
          </div>

          <div className="mt-6 sm:mt-8 rounded-2xl overflow-hidden shadow-2xl">
            <img 
              className='w-full h-64  sm:h-80 lg:h-96 object-cover' 
              src="https://scontent.fgyd20-2.fna.fbcdn.net/v/t39.30808-6/482202814_1195408741981127_321571039919032316_n.jpg?_nc_cat=102&ccb=1-7&_nc_sid=833d8c&_nc_ohc=s6es65yN9GcQ7kNvwEt-6Yl&_nc_oc=Admusygw-7bKhrgNWNj-OKZX5fqayLq0mhP0FP7RcpO7bykqS2OJonLN57YxwBY4T7o&_nc_zt=23&_nc_ht=scontent.fgyd20-2.fna&_nc_gid=r4ek0SY64lvKOf0SodDgOQ&oh=00_AfmjHrhqmkaGX-46nmOqllgdvC6P3KitMnV5V5p-kTeegw&oe=694776C5" 
              alt="Mükafat mərasimi" 
            />
          </div>
        </div>

        {/* Family */}
        <div
          ref={(el) => { sectionRefs.current[5] = el; }}
          className={`bg-white rounded-2xl shadow-xl p-6 sm:p-8 lg:p-12 mb-6 sm:mb-8 border border-gray-100 transition-all duration-700 delay-600 ${
            visibleSections.has(5) ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-6 sm:mb-8 pb-3 border-b-2 border-[#0f1d3d]">
            Ailə
          </h2>
          
          <div className="text-sm sm:text-base lg:text-lg text-gray-700 leading-relaxed">
            <p>
              Razi Nurullayev ailəlidir və iki övladı var. Şəxsi həyatını ictimai fəaliyyətdən kənarda saxlamağa üstünlük verir.
            </p>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-8 sm:py-12 mt-12 sm:mt-16">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 sm:gap-6">
            <div className="text-center md:text-left">
              <h3 className="text-xl sm:text-2xl font-bold mb-2">Razi Nurullayev</h3>
              <p className="text-sm sm:text-base text-gray-400">Azərbaycan Respublikası Milli Məclisinin deputatı</p>
            </div>
            <div className="text-center md:text-right">
              <p className="text-sm sm:text-base text-gray-400">&copy; 2024 Razi Nurullayev</p>
              <p className="text-xs sm:text-sm text-gray-500 mt-1">Bütün hüquqlar qorunur</p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default BPage;