import React, { useEffect, useState } from 'react';
import './LoadingIntro.css';
import logo from '../assets/Milli_Cəbhə_Partiyası__1_-removebg-preview.png';

interface LoadingIntroProps {
  onComplete?: () => void;
}

const LoadingIntro: React.FC<LoadingIntroProps> = ({ onComplete }) => {
  const [isVisible, setIsVisible] = useState(true);
  const [fadeOut, setFadeOut] = useState(false);
  const text = "Razi Nurullayev";

  useEffect(() => {
    const timer = setTimeout(() => {
      handleComplete();
    }, 3000);

    return () => clearTimeout(timer);
  }, []);

  const handleComplete = () => {
    setFadeOut(true);
    setTimeout(() => {
      setIsVisible(false);
      onComplete?.();
    }, 800);
  };

  if (!isVisible) return null;

  return (
    <div
      className={`fixed inset-0 bg-gradient-to-br from-white to-gray-100 flex flex-col items-center justify-center z-[9999] transition-opacity duration-800 cursor-pointer px-4 ${
        fadeOut ? 'opacity-0' : 'opacity-100'
      }`}
      onClick={handleComplete}
    >
     
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {Array.from({ length: 50 }).map((_, i) => (
          <div
            key={i}
            className="particle absolute w-[3px] h-[3px] bg-gray-400/30 rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 2}s`,
              animationDuration: `${3 + Math.random() * 2}s`,
            }}
          />
        ))}
      </div>

     
      <div className="relative z-10 text-4xl sm:text-5xl md:text-6xl lg:text-7xl tracking-wider font-dancing text-center">
        {text.split("").map((char, i) => (
          <span
            key={i}
            className="name-char inline-block"
            style={{
              animationDelay: `${i * 0.08}s`,
            }}
          >
            {char === " " ? "\u00A0" : char}
          </span>
        ))}
      </div>


      <img
        src={logo}
        alt="Logo"
        className="logo-float mt-8 sm:mt-10 md:mt-12 w-64 sm:w-72 md:w-80 lg:w-96 xl:w-[28rem] h-auto"
      />
    </div>
  );
};

export default LoadingIntro;