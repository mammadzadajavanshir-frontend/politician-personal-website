import React from 'react'

const ContactBanner = () => {
  return (
     <div className="bg-gradient-to-br from-blue-950 via-blue-900 to-blue-950 text-white py-20 overflow-hidden">
  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
    <div className="text-center space-y-6">
      {/* Başlıq */}
      <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight animate-fadeInUp">
        Contact
      </h1>
      {/* Alt başlıq / description */}
      <p
        className="text-lg sm:text-xl text-white/80 max-w-3xl mx-auto animate-fadeInUp"
        style={{ animationDelay: "0.2s" }}
      >
        A journey of dedicated service, impactful leadership, and commitment to creating positive change in our community.
      </p>
      {/* Qısa təlimat / optional */}
      <p
        className="text-white/60 text-sm max-w-2xl mx-auto animate-fadeInUp"
        style={{ animationDelay: "0.4s" }}
      >
        Reach out to us for questions, suggestions, or collaboration opportunities.
      </p>
    </div>
  </div>
</div>

  )
}

export default ContactBanner
