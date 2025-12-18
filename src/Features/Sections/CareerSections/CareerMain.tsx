import { useState, useEffect, useRef } from "react"
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, EffectCoverflow } from "swiper/modules";
import { motion } from "framer-motion";
import "swiper/swiper-bundle.css";

const CareerPage = () => {
    const [activeTab, setActiveTab] = useState("timeline")
    const [visibleItems, setVisibleItems] = useState(new Set())
    const observerRef = useRef<IntersectionObserver | null>(null)

    useEffect(() => {
        observerRef.current = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        const target = entry.target as HTMLElement
                        const index = target.dataset.index
                        if (index) {
                            setVisibleItems((prev) => new Set([...prev, index]))
                        }
                    }
                })
            },
            { threshold: 0.1 }
        )

        return () => {
            if (observerRef.current) {
                observerRef.current.disconnect()
            }
        }
    }, [])

    useEffect(() => {
        const elements = document.querySelectorAll('[data-animate]')
        elements.forEach((el) => {
            if (observerRef.current) {
                observerRef.current.observe(el)
            }
        })
    }, [activeTab])

    const timelineEvents = [
        {
            year: "2024",
            title: "Member of Parliament",
            organization: "National Assembly",
            description: "Elected to serve in the National Assembly, representing the interests of constituents and working on legislative initiatives for social and economic development.",
            icon: (
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                </svg>
            )
        },
        {
            year: "2020-2024",
            title: "Regional Development Director",
            organization: "Ministry of Economic Development",
            description: "Led strategic initiatives for regional economic growth, implementing policies that resulted in increased employment and infrastructure development.",
            icon: (
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                </svg>
            )
        },
        {
            year: "2016-2020",
            title: "Senior Policy Advisor",
            organization: "National Development Council",
            description: "Advised on national policy development, focusing on education reform and social welfare programs that improved quality of life for citizens.",
            icon: (
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
            )
        },
        {
            year: "2012-2016",
            title: "Deputy Mayor",
            organization: "Baku City Administration",
            description: "Managed municipal operations and community development projects, establishing partnerships with local businesses and civic organizations.",
            icon: (
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
            )
        },
        {
            year: "2008-2012",
            title: "Legal Counsel",
            organization: "Ministry of Justice",
            description: "Provided legal expertise on constitutional matters and legislative drafting, contributing to the development of transparent governance frameworks.",
            icon: (
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 6l3 1m0 0l-3 9a5.002 5.002 0 006.001 0M6 7l3 9M6 7l6-2m6 2l3-1m-3 1l-3 9a5.002 5.002 0 006.001 0M18 7l3 9m-3-9l-6-2m0-2v2m0 16V5m0 16H9m3 0h3" />
                </svg>
            )
        }
    ]

    const accomplishments = [
        {
            title: "Economic Growth Initiative",
            certificateImage: "https://marketplace.canva.com/EAF5ZVffmZw/1/0/1600w/canva-modern-vintage-certificate-of-achievement-yMEujoaa8Hs.jpg",
            category: "Economic Development"
        },
        {
            title: "Education Reform Program",
            certificateImage: "https://marketplace.canva.com/EAF5ZVffmZw/1/0/1600w/canva-modern-vintage-certificate-of-achievement-yMEujoaa8Hs.jpg",
            category: "Education"
        },
        {
            title: "Healthcare Access Initiative",
            certificateImage: "https://marketplace.canva.com/EAF5ZVffmZw/1/0/1600w/canva-modern-vintage-certificate-of-achievement-yMEujoaa8Hs.jpg",
            category: "Healthcare"
        },
        {
            title: "Youth Employment Program",
            certificateImage: "https://marketplace.canva.com/EAF5ZVffmZw/1/0/1600w/canva-modern-vintage-certificate-of-achievement-yMEujoaa8Hs.jpg",
            category: "Employment"
        },
        {
            title: "Infrastructure Development",
            certificateImage: "https://marketplace.canva.com/EAF5ZVffmZw/1/0/1600w/canva-modern-vintage-certificate-of-achievement-yMEujoaa8Hs.jpg",
            category: "Infrastructure"
        }
    ]

    return (
        <div className=" bg-gradient-to-br from-slate-200 via-white to-blue-50/30" style={{ fontFamily: "zain" }}>
            <style>{`
                @keyframes fadeInUp {
                    from {
                        opacity: 0;
                        transform: translateY(30px);
                    }
                    to {
                        opacity: 1;
                        transform: translateY(0);
                    }
                }

                @keyframes pulse-subtle {
                    0%, 100% {
                        opacity: 1;
                        transform: scale(1);
                    }
                    50% {
                        opacity: 0.95;
                        transform: scale(1.02);
                    }
                }

                @keyframes pulse-dot {
                    0%, 100% {
                        transform: translate(-50%, -50%) scale(1);
                        box-shadow: 0 0 0 0 rgba(30, 58, 138, 0.4);
                    }
                    50% {
                        transform: translate(-50%, -50%) scale(1.1);
                        box-shadow: 0 0 0 8px rgba(30, 58, 138, 0);
                    }
                }

                @keyframes shimmer {
                    0% {
                        background-position: -1000px 0;
                    }
                    100% {
                        background-position: 1000px 0;
                    }
                }

                @keyframes float {
                    0%, 100% {
                        transform: translateY(0px);
                    }
                    50% {
                        transform: translateY(-10px);
                    }
                }

                .animate-fadeInUp {
                    animation: fadeInUp 0.8s ease-out forwards;
                }

                .animate-pulse-subtle {
                    animation: pulse-subtle 3s ease-in-out infinite;
                }

                .animate-pulse-dot {
                    animation: pulse-dot 2s ease-in-out infinite;
                }

                .animate-float {
                    animation: float 3s ease-in-out infinite;
                }

                .glass-effect {
                    background: rgba(255, 255, 255, 0.7);
                    backdrop-filter: blur(12px);
                    -webkit-backdrop-filter: blur(12px);
                }

                .premium-shadow {
                    box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.05),
                                0 2px 4px -1px rgba(0, 0, 0, 0.03);
                }

                .premium-shadow-lg {
                    box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.08),
                                0 10px 10px -5px rgba(0, 0, 0, 0.04);
                }

                .premium-shadow-hover {
                    box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.15);
                }
            `}</style>



            {/* Tab Navigation */}
            <div className="glass-effect border-b border-gray-200/50 sticky top-0 z-10 premium-shadow">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex space-x-1">
                        <button
                            onClick={() => setActiveTab("timeline")}
                            className={`relative py-4 px-6 font-medium text-lg transition-all duration-300 ${activeTab === "timeline"
                                ? "text-blue-900"
                                : "text-gray-600 hover:text-gray-900"
                                }`}
                        >
                            <span className="relative z-10">Career Timeline</span>
                            {activeTab === "timeline" && (
                                <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-blue-900 to-blue-700 rounded-full"></div>
                            )}
                        </button>
                        <button
                            onClick={() => setActiveTab("accomplishments")}
                            className={`relative py-4 px-6 font-medium text-lg transition-all duration-300 ${activeTab === "accomplishments"
                                ? "text-blue-900"
                                : "text-gray-600 hover:text-gray-900"
                                }`}
                        >
                            <span className="relative z-10">Key Accomplishments</span>
                            {activeTab === "accomplishments" && (
                                <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-blue-900 to-blue-700 rounded-full"></div>
                            )}
                        </button>
                    </div>
                </div>
            </div>

            {/* Content Section */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
                {activeTab === "timeline" && (
                    <div className="space-y-12">
                        <div className="text-center mb-16 animate-fadeInUp">
                            <h2 className="text-4xl font-bold text-gray-900 mb-4 tracking-tight">Professional Journey</h2>
                            <p className="text-lg text-gray-600 max-w-2xl mx-auto leading-relaxed">
                                Over 15 years of progressive leadership experience in public service and policy development
                            </p>
                        </div>

                        <div className="relative">
                            {/* Timeline Line */}
                            <div className="hidden md:block absolute left-150 transform -translate-x-1/2 h-full w-px bg-gradient-to-b from-blue-900 via-blue-400 to-transparent"></div>

                            {/* Timeline Events */}
                            <div className="space-y-16">
                                {timelineEvents.map((event, index) => (
                                    <div
                                        key={index}
                                        data-animate
                                        data-index={`timeline-${index}`}
                                        className={`relative flex flex-col md:flex-row items-center transition-all duration-700 ${index % 2 === 0 ? "md:flex-row-reverse" : ""
                                            } ${visibleItems.has(`timeline-${index}`)
                                                ? "opacity-100 translate-y-0"
                                                : "opacity-0 translate-y-10"
                                            }`}
                                        style={{ transitionDelay: `${index * 100}ms` }}
                                    >
                                        {/* Content Card */}
                                        <div className={`w-full md:w-5/12 ${index % 2 === 0 ? "md:text-right md:pr-12" : "md:pl-12"}`}>
                                            <div className="group bg-white rounded-2xl premium-shadow hover:premium-shadow-hover transition-all duration-500 p-8 border border-gray-100/50 hover:border-blue-100">
                                                <div className={`flex items-center gap-3 mb-4 ${index % 2 === 0 ? "md:justify-end" : ""}`}>
                                                    <div className="relative bg-gradient-to-br from-blue-900 to-blue-800 text-white p-3 rounded-xl transform transition-all duration-300 group-hover:scale-110 group-hover:rotate-3 premium-shadow">
                                                        {event.icon}
                                                        <div className="absolute inset-0 bg-white/20 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                                                    </div>
                                                    <span className="text-sm font-bold text-blue-900 bg-blue-50 px-4 py-1.5 rounded-full animate-pulse-subtle">
                                                        {event.year}
                                                    </span>
                                                </div>
                                                <h3 className="text-2xl font-bold text-gray-900 mb-2 group-hover:text-blue-900 transition-colors duration-300">
                                                    {event.title}
                                                </h3>
                                                <p className="text-sm font-semibold text-blue-800 mb-4">
                                                    {event.organization}
                                                </p>
                                                <p className="text-gray-600 leading-relaxed">
                                                    {event.description}
                                                </p>
                                            </div>
                                        </div>

                                        {/* Timeline Dot */}
                                        <div className="hidden md:block absolute left-152 transform -translate-x-1/2 w-4 h-4 bg-gradient-to-br from-blue-900 to-blue-700 rounded-full border-4 border-white shadow-xl z-10 animate-pulse-dot"></div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                )}

                {activeTab === "accomplishments" && (
                    <section className="w-full px-0 lg:px-40 overflow-hidden">


                        <Swiper
                            effect="coverflow"
                            centeredSlides
                            slidesPerView="auto"
                            grabCursor
                            loop
                            speed={800}
                            autoplay={{ delay: 3500, disableOnInteraction: false }}
                            coverflowEffect={{
                                rotate: 15,
                                stretch: -30,
                                depth: 250,
                                modifier: 2.5,
                                slideShadows: true,
                            }}
                            modules={[EffectCoverflow, Autoplay]}
                            className="max-w-7xl mx-auto py-12"
                        >
                            {accomplishments.map((item, index) => (
                                <SwiperSlide key={index} className="w-[340px] md:w-[420px]">
                                    <motion.div
                                        whileHover={{ scale: 1.05, rotateY: 5 }}
                                        transition={{ type: "spring", stiffness: 300, damping: 20 }}
                                        className="relative h-full  rounded-3xl p-16  flex flex-col   overflow-hidden group"
                                        style={{
                                            transformStyle: "preserve-3d",
                                            perspective: "1000px"
                                        }}
                                    >
                                        {/* Animated background gradient */}

                                        {/* Shimmer effect */}


                                        <div className="relative z-10">
                                            {/* Category badge with glow */}
                                            <div className="inline-flex items-center gap-2 mb-3">
                                                <div className="w-2 h-2 rounded-full bg-blue-900 animate-pulse-dot"></div>
                                                <span className="text-xs uppercase tracking-wider font-bold text-blue-900 bg-blue-50 px-3 py-1.5 rounded-full">
                                                    {item.category}
                                                </span>
                                            </div>

                                            <h3 className="text-3xl font-bold mt-3 mb-6 text-gray-900 group-hover:text-blue-900 transition-colors duration-300 leading-tight">
                                                {item.title}
                                            </h3>

                                            {/* Certificate Image with 3D effect */}
                                            <div className="relative mb-4 transform transition-all duration-500 group-hover:scale-[1.02]"
                                                style={{ transformStyle: "preserve-3d" }}>

                                                {/* Main image container */}
                                                <div className="relative rounded-2xl overflow-hidden premium-shadow-lg">

                                                    <img
                                                        src={item.certificateImage}
                                                        alt={`${item.title} Certificate`}
                                                        className="relative w-full h-auto rounded-2xl transform transition-all duration-500 "
                                                    />

                                                    {/* Corner accent */}
                                                </div>

                                                {/* Floating badge */}
                                                <div className="absolute -top-3 -right-3 bg-gradient-to-br from-blue-900 to-blue-700 text-white text-xs font-bold px-4 py-2 rounded-full premium-shadow-lg opacity-0 group-hover:opacity-100 transition-all duration-500 transform  animate-float">
                                                    <svg className="w-4 h-4 inline mr-1" fill="currentColor" viewBox="0 0 20 20">
                                                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                                                    </svg>
                                                    Certified
                                                </div>
                                            </div>
                                        </div>
                                    </motion.div>
                                </SwiperSlide>
                            ))}
                        </Swiper>


                    </section>
                )}
            </div>
        </div >
    )
}

export default CareerPage