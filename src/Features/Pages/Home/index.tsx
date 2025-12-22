import { useState, useEffect } from 'react';
import { Briefcase, Users, GraduationCap, TrendingUp, Globe, Calendar, ChevronRight, Facebook, Instagram, Mail } from 'lucide-react';
import { client, urlFor } from '../../../lib/sanity';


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
  const [isVisible, setIsVisible] = useState(false);
  const [news, setNews] = useState<NewsItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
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
        console.error('Xəbərlər yüklənərkən xəta:', error);
        setLoading(false);
      }
    };

    fetchNews();


    const script = document.createElement('script');
    script.src = '//www.instagram.com/embed.js';
    script.async = true;
    document.body.appendChild(script);

    return () => {
     
      if (script.parentNode) {
        script.parentNode.removeChild(script);
      }
    };
  }, []);

  const focusAreas = [
    { icon: GraduationCap, title: 'Təhsil və Gənclər', desc: 'Gələcək nəslin inkişafı' },
    { icon: Users, title: 'Sosial Siyasət', desc: 'Cəmiyyətin rifahı' },
    { icon: TrendingUp, title: 'İqtisadi İnkişaf', desc: 'Davamlı böyümə' },
    { icon: Globe, title: 'Beynəlxalq Əlaqələr', desc: 'Qlobal əməkdaşlıq' }
  ];

  
  const getImageUrl = (image: any): string | null => {
    if (!image) return null;
    return urlFor(image).width(800).height(600).url();
  };

  
  const formatDate = (dateString: string): string => {
    const date = new Date(dateString);
    return date.toLocaleDateString('az-AZ', { 
      day: 'numeric', 
      month: 'long', 
      year: 'numeric' 
    });
  };

  return (
    <div className="bg-white">
     
      <section className="relative bg-linear-to-br from-slate-800 via-blue-900 to-slate-900 text-white py-20 px-6 overflow-hidden">
       
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 left-10 w-96 h-96 bg-blue-500 rounded-full blur-3xl"></div>
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-slate-600 rounded-full blur-3xl"></div>
        </div>
        
        <div className={`max-w-6xl mx-auto relative z-10 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <div className="flex flex-col md:flex-row items-center gap-12">
    
            <div className="shrink-0">
              <div className="relative">
                <div className="absolute -inset-1 bg-linear-to-r from-blue-400 via-blue-500 to-slate-500 rounded-3xl blur opacity-75"></div>
                <div className="relative bg-linear-to-br from-slate-700 to-slate-800 p-2 rounded-3xl">
                  <img 
                    src="https://meclis.gov.az//photos/MM/6/Razi_Nurullayev.jpg" 
                    alt="Razi Nurullayev"
                    className="w-72 h-96 object-cover rounded-2xl shadow-2xl"
                  />
                </div>
              </div>
            </div>

        
            <div className="flex-1 text-center md:text-left">
              <div className="inline-flex items-center gap-4 px-3 py-1 bg-[#2c3d61] backdrop-blur-md rounded-2xl text-base font-bold mb-6 border border-white/30 shadow-2xl  transition-all duration-300 group">
                <div className="relative shrink-0">
                  <div className="absolute inset-0 rounded-xl blur-md opacity-60 group-hover:opacity-80 transition-opacity"></div>
                  <div className="relative bg-none rounded-xl  shadow-lg">
                    <img  className='h-12 w-12 ' src="https://upload.wikimedia.org/wikipedia/commons/thumb/1/1b/Logo_of_the_National_Assembly_of_Azerbaijan.svg/1024px-Logo_of_the_National_Assembly_of_Azerbaijan.svg.png?20220522222652" alt="" />
                  
                  </div>
                </div>
                <span className="text-white tracking-wide drop-shadow-lg">Milli Məclis Deputatı</span>
              </div>
              <h1 className="text-5xl md:text-6xl font-bold mb-4 bg-linear-to-r from-white via-blue-100 to-slate-200 bg-clip-text text-transparent">
                Razi Nurullayev
              </h1>
              <p className="text-xl text-blue-200 mb-6 font-medium">
                Azərbaycan Respublikası Milli Məclisinin Deputatı
              </p>
              <div className="w-20 h-1 bg-linear-to-r from-blue-400 to-transparent mb-6 mx-auto md:mx-0"></div>
              <p className="text-lg max-w-2xl mb-8 leading-relaxed text-slate-200">
               Xalqın maraqlarına xidmət edən, şəffaflıq və ictimai hesabatlılığı fəaliyyətinin əsas prinsipi hesab edən Milli Məclisin deputatı.
              </p>
              <div className="flex gap-4 justify-center md:justify-start flex-wrap">
                <a href="/biography" className="bg-white text-blue-900 px-8 py-3 rounded-lg font-semibold hover:bg-blue-50 transition-all shadow-lg hover:shadow-xl hover:scale-105">
                  Bioqrafiya
                </a >
                <a href="/news" className="border-2 border-white/80 text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-blue-900 transition-all backdrop-blur-sm">
                  Xəbərlər
                </a >
              </div>
            </div>
          </div>
        </div>

        
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 120" className="w-full h-12 fill-gray-50">
            <path d="M0,64L80,69.3C160,75,320,85,480,80C640,75,800,53,960,48C1120,43,1280,53,1360,58.7L1440,64L1440,120L1360,120C1280,120,1120,120,960,120C800,120,640,120,480,120C320,120,160,120,80,120L0,120Z"></path>
          </svg>
        </div>
      </section>

      
      <section className="py-16 px-6 bg-gray-50">
        <div className="max-w-5xl mx-auto">
          <p className="text-lg text-gray-700 mb-8 leading-relaxed text-center max-w-3xl mx-auto">
           Uzun illər ictimai-siyasi fəaliyyət göstərən, parlament işi və vətəndaşlarla birbaşa ünsiyyəti ilə tanınan siyasətçi. Təhsil, sosial rifah və davamlı iqtisadi inkişaf istiqamətlərində təşəbbüslərlə çıxış edən dövlət xadimi.
          </p>
          <div className="grid md:grid-cols-3 gap-6 mb-8">
            <div className="bg-white p-6 rounded-xl shadow-sm text-center">
              <Briefcase className="w-12 h-12 text-blue-900 mx-auto mb-3" />
              <h3 className="font-semibold text-gray-900 mb-1">20+ il ictimai fəaliyyət
</h3>
              <p className="text-gray-600 text-sm">Parlament və ictimai sahədə</p>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-sm text-center">
              <Users className="w-12 h-12 text-blue-900 mx-auto mb-3" />
              <h3 className="font-semibold text-gray-900 mb-1">Xalqa Xidmət</h3>
              <p className="text-gray-600 text-sm">Cəmiyyət mənafeyi prioritet</p>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-sm text-center">
              <Globe className="w-12 h-12 text-blue-900 mx-auto mb-3" />
              <h3 className="font-semibold text-gray-900 mb-1">Beynəlxalq Əlaqələr</h3>
              <p className="text-gray-600 text-sm">Qlobal şəbəkə</p>
            </div>
          </div>
          <div className="text-center">
            <a href="/biography" className="text-blue-900 font-semibold hover:text-blue-700 transition-colors inline-flex items-center gap-2">
              Tam Bioqrafiya <ChevronRight size={20} />
            </a >
          </div>
        </div>
      </section>

    
      
      <section className="py-16 px-6 bg-slate-900">
        <div className="max-w-7xl mx-auto">
 
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-white mb-3">
              Sosial Media
            </h2>
            <p className="text-slate-300 text-lg">Bizə qoşulun və son xəbərlərdən xəbərdar olun</p>
          </div>

         
          <div className="grid lg:grid-cols-2 gap-8">
            

            <div className="bg-slate-800 rounded-2xl overflow-hidden border border-slate-700 shadow-2xl">
 
              <div className="bg-gradient-to-r from-purple-600 via-pink-600 to-orange-500 p-6">
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 bg-white rounded-full p-0.5 shadow-lg">
                    <img 
                      src="https://meclis.gov.az//photos/MM/6/Razi_Nurullayev.jpg" 
                      alt="Razi Nurullayev"
                      className="w-full h-full rounded-full object-cover"
                    />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <Instagram className="w-5 h-5 text-white" />
                      <h3 className="text-xl font-bold text-white">@razinurullayev</h3>
                    </div>
                    <p className="text-white/90 text-sm">Instagram</p>
                  </div>
                  <a 
                    href="https://www.instagram.com/razinurullayev" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="bg-white text-purple-600 px-5 py-2 rounded-lg font-semibold hover:bg-gray-100 transition-colors shadow-lg"
                  >
                    İzlə
                  </a>
                </div>
              </div>

            
              <div className="bg-slate-900 p-4">
                <div className="w-full h-[600px] bg-slate-800 rounded-lg overflow-hidden">
                  <iframe 
                    src="https://www.instagram.com/razinurullayev/embed" 
                    width="100%" 
                    height="100%" 
                    style={{ border: 'none' }}
                    title="Instagram Feed"
                    loading="lazy"
                  ></iframe>
                </div>
              </div>
            </div>

            
            <div className="bg-slate-800 rounded-2xl overflow-hidden border border-slate-700 shadow-2xl">
           
              <div className="bg-blue-600 p-6">
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 bg-white rounded-full p-0.5 shadow-lg">
                    <img 
                      src="https://meclis.gov.az//photos/MM/6/Razi_Nurullayev.jpg" 
                      alt="Razi Nurullayev"
                      className="w-full h-full rounded-full object-cover"
                    />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <Facebook className="w-5 h-5 text-white" />
                      <h3 className="text-xl font-bold text-white">Razi Nurullayev</h3>
                    </div>
                    <p className="text-white/90 text-sm">Facebook</p>
                  </div>
                  <a 
                    href="https://www.facebook.com/razi.nur/" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="bg-white text-blue-600 px-5 py-2 rounded-lg font-semibold hover:bg-gray-100 transition-colors shadow-lg"
                  >
                    İzlə
                  </a>
                </div>
              </div>

        
              <div className="bg-slate-900 p-4">
                <div className="w-full h-[600px] bg-slate-800 rounded-lg overflow-hidden flex items-center justify-center">
                  <iframe 
                    src="https://www.facebook.com/plugins/page.php?href=https%3A%2F%2Fwww.facebook.com%2Frazi.nur%2F&tabs=timeline&width=500&height=600&small_header=false&adapt_container_width=true&hide_cover=false&show_facepile=true&appId" 
                    width="500" 
                    height="600" 
                    style={{ border: 'none', overflow: 'hidden' }}
                    title="Facebook Page"
                    className="rounded-lg"
                  ></iframe>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      <section className="py-16 px-6 bg-linear-to-b from-white to-gray-50">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-3">Əsas Fəaliyyət Sahələri</h2>
            <p className="text-gray-600">Xalqın mənafeyi üçün davamlı işləyirik</p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {focusAreas.map((area, idx) => (
              <div 
                key={idx}
                className="group relative bg-white p-6 rounded-2xl shadow-sm hover:shadow-xl transition-all duration-500 overflow-hidden border border-gray-100 hover:border-blue-200"
              >
               
                <div className="absolute inset-0 bg-linear-to-br from-blue-50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                
     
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
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">Fəaliyyət</h2>
          
          <div className="grid md:grid-cols-2 gap-6">
           
            <a 
              href="https://meclis.gov.az/news-dep.php?id=727&lang=az"
              className="group relative overflow-hidden rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 h-72"
            >
              <div className="absolute inset-0 bg-linear-to-br from-blue-800 via-blue-500 to-blue-950">
                <img 
                  src="https://www.meclis.gov.az/main/mm-bina.jpg" 
                  alt="Milli Məclis" 
                  className="w-full h-full object-cover opacity-20 group-hover:opacity-30 transition-opacity duration-500"
                />
              </div>
              <div className="absolute inset-0 bg-linear-to-t from-blue-950/90 via-blue-900/50 to-transparent"></div>
              
              <div className="relative h-full flex flex-col justify-between p-8">
                <div className="flex items-center gap-3">
                  <div className="w-14 h-14 bg-white/10 backdrop-blur-sm rounded-xl flex items-center justify-center ">
                    <img className='rounded-xl' src="https://upload.wikimedia.org/wikipedia/commons/thumb/1/1b/Logo_of_the_National_Assembly_of_Azerbaijan.svg/1024px-Logo_of_the_National_Assembly_of_Azerbaijan.svg.png" alt="" />
                  </div>
                </div>
                
                <div>
                  <h3 className="text-3xl font-bold text-white mb-2 group-hover:translate-x-2 transition-transform duration-300">
                    Milli Məclisdə fəaliyyəti
                  </h3>
                  <p className="text-blue-100 text-sm mb-4">Parlament üzvü kimi fəaliyyəti və təşəbbüsləri</p>
                  <div className="inline-flex items-center gap-2 text-white font-semibold group-hover:gap-4 transition-all">
                    Ətraflı <ChevronRight className="w-5 h-5" />
                  </div>
                </div>
              </div>
            </a>

        
            <a 
              href="https://sosdem.az/"
              className="group relative overflow-hidden rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 h-72"
            >
              <div className="absolute inset-0 bg-linear-to-brrom-blue-800 via-blue-300 to-slate-400">
                <img 
                  src="https://cebheinfo.az/uploads/images/2024/01/720x400/1704203477580240074659414d5b3838.jpg" 
                  alt="Qanunvericilik" 
                  className="w-full h-full object-cover opacity-15 group-hover:opacity-25 transition-opacity duration-500"
                />
              </div>
              <div className="absolute inset-0 bg-linear-to-t from-slate-950/90 via-slate-800/50 to-transparent"></div>
              
              <div className="relative h-full flex flex-col justify-between p-8">
                <div className="flex items-center gap-3">
                  <div className="w-14 h-14 bg-white/10 backdrop-blur-sm rounded-xl flex items-center justify-center ">
                    <img className='rounded-xl  ' src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQWQ2frV5XCAXpI6mbv_3H2W9eRewBKp40Fiw&s" alt="" />
                  </div>
                </div>
                
                <div>
                  <h3 className="text-3xl font-bold text-white mb-2 group-hover:translate-x-2 transition-transform duration-300">
                   Milli Cəbhə Partiyası
                  </h3>
                  <p className="text-slate-100 text-sm mb-4">Azərbaycan Milli Cəbhə Partiyasının rəsmi saytı</p>
                  <div className="inline-flex items-center gap-2 text-white font-semibold group-hover:gap-4 transition-all">
                    Ətraflı <ChevronRight className="w-5 h-5" />
                  </div>
                </div>
              </div>
            </a>

          
            <a 
              href="/media"
              className="group relative overflow-hidden rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 h-72"
            >
              <div className="absolute inset-0 bg-linear-to-br from-blue-600 via-blue-500 to-cyan-100">
                <img 
                  src="https://scontent.fgyd20-1.fna.fbcdn.net/v/t39.30808-6/559741502_1362735205248479_6404057634400425253_n.jpg?stp=cp6_dst-jpg_tt6&_nc_cat=106&ccb=1-7&_nc_sid=833d8c&_nc_ohc=dDG5SJEZte8Q7kNvwEOwvBq&_nc_oc=AdkLTmSY6Eu82lg2KafXTfa-a46lR0RB3vuy4rmUwcOdNiy6KoHog3qjSQFaevbY1yw&_nc_zt=23&_nc_ht=scontent.fgyd20-1.fna&_nc_gid=awazibIiXj2IO2ZC0aPj9Q&oh=00_AfmwGa3kt4HRoTJjOW3p3K4Let8IDJAa6L0FEmH8fyoq0w&oe=694EE7F7" 
                  alt="Vətəndaşlarla görüşlər" 
                  className="w-full h-full object-cover opacity-20 group-hover:opacity-30 transition-opacity duration-500"
                />
              </div>
              <div className="absolute inset-0 bg-linear-to-t from-blue-950/90 via-blue-800/50 to-transparent"></div>
              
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
                    Vətəndaşlarla görüşlər
                  </h3>
                  <p className="text-blue-50 text-sm mb-4">Qəbul günləri və ictimai görüşlər</p>
                  <div className="inline-flex items-center gap-2 text-white font-semibold group-hover:gap-4 transition-all">
                    Ətraflı <ChevronRight className="w-5 h-5" />
                  </div>
                </div>
              </div>
            </a>

     
            <a 
              href="/media"
              className="group relative overflow-hidden rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 h-72"
            >
              <div className="absolute inset-0 bg-linear-to-br from-teal-800 via-teal-700 to-cyan-900">
                <img 
                  src="https://scontent.fgyd20-2.fna.fbcdn.net/v/t39.30808-6/505407246_1266602851528382_9021768316967183277_n.jpg?stp=cp6_dst-jpg_tt6&_nc_cat=108&ccb=1-7&_nc_sid=833d8c&_nc_ohc=Q4QEx_d6YzQQ7kNvwEojCnD&_nc_oc=AdnvjL-2yGYWtVBPU8V7tn7vEI_yVcAiJqe3l9EbzR81VMcxflMf8Gna0DfXmuFCaP0&_nc_zt=23&_nc_ht=scontent.fgyd20-2.fna&_nc_gid=cYDADqDJcCgxDkSRkmLAwQ&oh=00_AfkL0dL-tVnpx1sMGR3l6dtM1J6DjUQtD06CJ3hBu4gk0Q&oe=694F0877" 
                  alt="Beynəlxalq fəaliyyət" 
                  className="w-full h-full object-cover opacity-20 group-hover:opacity-30 transition-opacity duration-500"
                />
              </div>
              <div className="absolute inset-0 bg-linear-to-t from-teal-950/90 via-teal-800/50 to-transparent"></div>
              
              <div className="relative h-full flex flex-col justify-between p-8">
                <div className="flex items-center gap-3">
                  <div className="w-14 h-14 bg-white/10 backdrop-blur-sm rounded-xl flex items-center justify-center border border-white/20">
                    <Globe className="w-8 h-8 text-white" strokeWidth={2} />
                  </div>
                </div>
                
                <div>
                  <h3 className="text-3xl font-bold text-white mb-2 group-hover:translate-x-2 transition-transform duration-300">
                    Beynəlxalq və regional fəaliyyət
                  </h3>
                  <p className="text-teal-50 text-sm mb-4">Forumlar, görüşlər və beynəlxalq tədbirlər</p>
                  <div className="inline-flex items-center gap-2 text-white font-semibold group-hover:gap-4 transition-all">
                    Ətraflı <ChevronRight className="w-5 h-5" />
                  </div>
                </div>
              </div>
            </a>
          </div>
        </div>
      </section>


      <section className="py-16 px-6 bg-white">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">Son Xəbərlər</h2>
          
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
                      className="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-all duration-300 group"
                    >
                      {imageUrl ? (
                        <img 
                          src={imageUrl} 
                          alt={item.title} 
                          className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300" 
                        />
                      ) : (
                        <div className="w-full h-48 bg-linear-to-br from-blue-100 to-slate-100 flex items-center justify-center">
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
                    Bütün Xəbərlər
                  </a>
                </div>
              )}
            </>
          )}
        </div>
      </section>

      

   
      <section className="py-20 px-6 bg-linear-to-r from-slate-900 to-blue-900 text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-4">Məlumatda qalın. Əlaqədə olun.</h2>
          <p className="text-lg text-blue-200 mb-8">Fəaliyyətlərimiz və təşəbbüslərimiz haqqında xəbərdar olun</p>
          <div className="flex gap-4 justify-center flex-wrap">
            <button 
              onClick={() => { window.location.href = '/contact'; }} 
              className="bg-white text-blue-900 px-8 py-3 rounded-lg font-semibold hover:bg-blue-50 transition-all inline-flex items-center gap-2"
            >
              <Mail size={20} />
              Əlaqə
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}