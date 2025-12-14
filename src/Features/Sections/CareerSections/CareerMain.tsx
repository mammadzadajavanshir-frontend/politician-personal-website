import { useState, useEffect, useRef } from "react"
import CareerBanner from "../../Sections/CareerSections/CareerBanner"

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
            description: "Spearheaded legislation that increased regional GDP by 15% through strategic investment in infrastructure and technology sectors.",
            impact: "15% GDP Growth",
            category: "Economic Development"
        },
        {
            title: "Education Reform Program",
            description: "Implemented comprehensive education reforms that improved literacy rates and expanded access to quality education for underprivileged communities.",
            impact: "20,000+ Students",
            category: "Education"
        },
        {
            title: "Healthcare Access Initiative",
            description: "Established mobile healthcare clinics in rural areas, providing medical services to previously underserved populations.",
            impact: "50,000+ Citizens",
            category: "Healthcare"
        },
        {
            title: "Youth Employment Program",
            description: "Created job training and placement programs that reduced youth unemployment by 25% through partnerships with local businesses.",
            impact: "3,000+ Jobs Created",
            category: "Employment"
        },
        {
            title: "Infrastructure Development",
            description: "Oversaw the construction of critical infrastructure including roads, bridges, and public facilities that connected remote communities.",
            impact: "12 Major Projects",
            category: "Infrastructure"
        },
        {
            title: "Environmental Protection Act",
            description: "Authored and passed legislation to protect natural resources and promote sustainable development practices across the region.",
            impact: "5 Protected Zones",
            category: "Environment"
        }
    ]

    return (
        <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50">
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
                    }
                    50% {
                        opacity: 0.8;
                    }
                }

                @keyframes pulse-dot {
                    0%, 100% {
                        transform: translate(-50%, -50%) scale(1);
                    }
                    50% {
                        transform: translate(-50%, -50%) scale(1.2);
                    }
                }

                @keyframes countUp {
                    from {
                        opacity: 0;
                        transform: translateY(20px);
                    }
                    to {
                        opacity: 1;
                        transform: translateY(0);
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

                .animate-countUp {
                    animation: countUp 1s ease-out forwards;
                }
            `}</style>
            <CareerBanner />

            {/* Tab Navigation */}
            <div className="bg-white border-b border-gray-200 sticky top-0 z-10 shadow-sm">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex space-x-8">
                        <button
                            onClick={() => setActiveTab("timeline")}
                            className={`py-4 px-2 border-b-2 font-medium text-sm transition-colors duration-200 ${activeTab === "timeline"
                                ? "border-blue-900 text-blue-900"
                                : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
                                }`}
                        >
                            Career Timeline
                        </button>
                        <button
                            onClick={() => setActiveTab("accomplishments")}
                            className={`py-4 px-2 border-b-2 font-medium text-sm transition-colors duration-200 ${activeTab === "accomplishments"
                                ? "border-blue-900 text-blue-900"
                                : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
                                }`}
                        >
                            Key Accomplishments
                        </button>
                    </div>
                </div>
            </div>

            {/* Content Section */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
                {activeTab === "timeline" && (
                    <div className="space-y-12">
                        <div className="text-center mb-16 animate-fadeInUp">
                            <h2 className="text-3xl font-bold text-gray-900 mb-4">Professional Journey</h2>
                            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                                Over 15 years of progressive leadership experience in public service and policy development
                            </p>
                        </div>

                        <div className="relative">
                            {/* Timeline Line */}
                            <div className="hidden md:block absolute left-1/2 transform -translate-x-1/2 h-full w-0.5 bg-gradient-to-b from-blue-900 to-blue-300"></div>

                            {/* Timeline Events */}
                            <div className="space-y-12">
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
                                        <div className={`w-full md:w-5/12 ${index % 2 === 0 ? "md:text-right" : ""}`}>
                                            <div className="bg-white rounded-xl shadow-lg hover:shadow-2xl transition-all duration-500 p-6 border border-gray-100 hover:scale-105 hover:-translate-y-2">
                                                <div className={`flex items-center space-x-3 mb-3 ${index % 2 === 0 ? "md:justify-end" : ""}`}>
                                                    <div className="bg-blue-900 text-white p-2 rounded-lg transform transition-transform duration-300 hover:rotate-12">
                                                        {event.icon}
                                                    </div>
                                                    <span className="text-sm font-semibold text-blue-900 bg-blue-50 px-3 py-1 rounded-full animate-pulse-subtle">
                                                        {event.year}
                                                    </span>
                                                </div>
                                                <h3 className="text-xl font-bold text-gray-900 mb-2">
                                                    {event.title}
                                                </h3>
                                                <p className="text-sm font-medium text-blue-900 mb-3">
                                                    {event.organization}
                                                </p>
                                                <p className="text-gray-600 leading-relaxed">
                                                    {event.description}
                                                </p>
                                            </div>
                                        </div>

                                        {/* Timeline Dot */}
                                        <div className="hidden md:flex absolute left-1/2 transform -translate-x-1/2 w-4 h-4 bg-blue-900 rounded-full border-4 border-white shadow-lg z-10 animate-pulse-dot"></div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                )}

                {activeTab === "accomplishments" && (
                    <div className="space-y-12">
                        <div className="text-center mb-16 animate-fadeInUp">
                            <h2 className="text-3xl font-bold text-gray-900 mb-4">Key Accomplishments</h2>
                            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                                Tangible results and lasting impact through dedicated service and innovative solutions
                            </p>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                            {accomplishments.map((item, index) => (
                                <div
                                    key={index}
                                    data-animate
                                    data-index={`accomplishment-${index}`}
                                    className={`group bg-white rounded-xl shadow-lg hover:shadow-2xl transition-all duration-500 overflow-hidden border border-gray-100 hover:-translate-y-3 hover:scale-105 ${visibleItems.has(`accomplishment-${index}`)
                                        ? "opacity-100 translate-y-0"
                                        : "opacity-0 translate-y-10"
                                        }`}
                                    style={{ transitionDelay: `${index * 100}ms` }}
                                >
                                    <div className="bg-gradient-to-br from-blue-900 to-blue-800 p-4 transition-all duration-500 group-hover:from-blue-800 group-hover:to-blue-900">
                                        <span className="text-xs font-semibold text-white/80 uppercase tracking-wider">
                                            {item.category}
                                        </span>
                                        <h3 className="text-xl font-bold text-white mt-2 transition-transform duration-300 group-hover:translate-x-1">
                                            {item.title}
                                        </h3>
                                    </div>
                                    <div className="p-6">
                                        <p className="text-gray-600 leading-relaxed mb-4">
                                            {item.description}
                                        </p>
                                        <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                                            <span className="text-sm font-semibold text-blue-900">
                                                Impact:
                                            </span>
                                            <span className="text-lg font-bold text-blue-900 transition-all duration-300 group-hover:scale-110">
                                                {item.impact}
                                            </span>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                )}
            </div>


        </div>
    )
}

export default CareerPage