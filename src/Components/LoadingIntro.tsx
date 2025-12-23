import React, { useEffect, useState } from 'react';
import './LoadingIntro.css';
import logo from '../assets/Milli_Cəbhə_Partiyası__1_-removebg-preview.png';

interface LoadingIntroProps {
  onComplete?: () => void;
}

const LoadingIntro: React.FC<LoadingIntroProps> = ({ onComplete }) => {
  // 'exiting' state triggers the fade-out animation
  const [isExiting, setIsExiting] = useState(false);
  const text = "Razi Nurullayev";

  useEffect(() => {
    // Show content for 2.2 seconds, then start exit
    const timer = setTimeout(() => {
      setIsExiting(true);
    }, 2200);

    return () => clearTimeout(timer);
  }, []);

  // Wait for exit animation (0.8s) to finish before unmounting
  const handleAnimationEnd = () => {
    if (isExiting) {
      onComplete?.();
    }
    
  };

  return (
    <div
      className={`fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-[#f8f9fa] transition-all duration-800 ease-in-out ${
        isExiting ? 'intro-exit' : ''
      }`}
      onTransitionEnd={handleAnimationEnd}
    >
      {/* Container for vertical spacing */}
      <div className={`flex flex-col items-center space-y-8 ${isExiting ? 'content-exit' : ''}`}>
        
        {/* Text Section */}
        <h1 className="font-tangerine text-6xl md:text-8xl font-bold tracking-wide text-gray-800 relative z-10 text-center px-4 leading-tight">
          {text.split("").map((char, i) => (
            <span
              key={i}
              className="premium-char inline-block"
              style={{ '--i': i } as React.CSSProperties} // Pass index to CSS
            >
              {char === " " ? "\u00A0" : char}
            </span>
          ))}
        </h1>

        {/* Separator Line */}
        <div className="premium-line h-[1px] bg-gray-300 w-0"></div>

        {/* Logo Section */}
        <div className="premium-logo-wrapper overflow-hidden">
            <img
            src={logo}
            alt="Logo"
            className="premium-logo w-48 md:w-64 h-auto object-contain opacity-0"
            />
        </div>
      </div>
    </div>
  );
};

export default LoadingIntro;