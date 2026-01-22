import React from 'react';
import { Typewriter } from 'react-simple-typewriter';
import { Button } from './ui/button';
import { HeroProps } from '@/types/hero';

const Hero: React.FC<HeroProps> = ({
  title,
  subtitle,
  backgroundImage,
  typewriterTexts = [],
  ctaText = 'Get Started',
  onCtaClick,
}) => {
  return (
    <section
      className="relative h-screen flex items-center justify-center overflow-hidden"
      style={{
        backgroundImage: backgroundImage ? `url(${backgroundImage})` : undefined,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat',
      }}
    >
      {/* Overlay for better text readability */}
      {backgroundImage && (
        <div className="absolute inset-0 bg-black bg-opacity-40"></div>
      )}

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Main Title */}
        <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-6">
          {title}

          {/* Typewriter Effect */}
          {typewriterTexts.length > 0 && (
            <div className="text-xl sm:text-2xl md:text-3xl text-gray-200 m flex items-center justify-center">
              <Typewriter
                words={typewriterTexts}
                loop={true}
                cursor
                cursorStyle="_"
                typeSpeed={70}
                deleteSpeed={50}
                delaySpeed={2000}
              />
            </div>
          )}
          {subtitle}
        </h1> 
        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <Button
            variant="white"
            size="lg"
            onClick={onCtaClick}
            className="min-w-[200px]"
          >
            {ctaText}
          </Button>
          <Button
            variant="grey"
            size="lg"
            className="min-w-[200px]"
          >
            Learn More
          </Button>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2">
        <div className="animate-bounce">
          <svg
            className="w-6 h-6 text-white"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M19 14l-7 7m0 0l-7-7m7 7V3"
            />
          </svg>
        </div>
      </div>
    </section>
  );
};

export default Hero;
