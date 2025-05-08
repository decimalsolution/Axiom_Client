"use client";
<<<<<<< HEAD
// components/LandingPage/Hero/AxiomPromo.tsx
import { useState, useRef  } from "react";
// import AxiomPromoThumbnail from "../../../public/Axiom-Promo-Thumbnail.png"
// import AxiomPromoVedio from "./Axiom-Promo-Video.mp4"
=======
import { useState, useRef } from "react";
>>>>>>> 93af9d99de3c20316e871d5a9890760ded6c0585

interface AxiomPromoProps {
  className?: string;
}

const AxiomPromo: React.FC<AxiomPromoProps> = () => {
  const [isPlaying, setIsPlaying] = useState(false);
<<<<<<< HEAD
  const videoRef = useRef<HTMLVideoElement>(null);

  const handlePlayVideo = () => {
    if (videoRef.current) {
      videoRef.current.play();
      setIsPlaying(true);
    }
  };

  return (
    <section className={`py-16 md:py-10   bg-gradient from-white h-full to-gray-50`}>
=======
  const videoRef = useRef<HTMLVideoElement | null>(null);

  return (
    <section className="py-16 md:py-20 bg-gradient from-white to-gray-50 min-h-screen">
>>>>>>> 93af9d99de3c20316e871d5a9890760ded6c0585
      <div className="container mx-auto px-4">
        {/* Heading Section */}
        <div className="flex flex-col items-center mb-12">
          <h2 className="text-center text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4">
            What Is <span className="text-[var(--Blue-Color)] font-bold">AXIOM</span>
          </h2>
          <div className="w-24 h-1 bg-[var(--Blue-Color)] rounded-full mb-4"></div>
          <p className="text-center text-base md:text-lg text-white max-w-2xl">
            Discover how we&apos;re transforming businesses through innovative solutions and expert consultation.
          </p>
        </div>

<<<<<<< HEAD
        <div className="flex justify-center md:w-8/12  mx-auto items-center">
          <div className="md:w-4/5 max-w-5xl rounded-3xl overflow-hidden shadow-2xl transform transition-all duration-300 hover:shadow-blue-100 relative border-2 border-[var(--Blue-Color)]">
            {/* Video with elegant styling */}
=======
        {/* Video Section */}
        <div className="flex justify-center items-center">
          <div className="w-full max-w-5xl rounded-2xl overflow-hidden shadow-xl relative border-2 border-[var(--Blue-Color)]">
>>>>>>> 93af9d99de3c20316e871d5a9890760ded6c0585
            <div className="aspect-video w-full relative">
              <video
                ref={videoRef}
                className="w-full h-full object-cover"
                controls={isPlaying}
                poster="/LandingPage/WhatIsAxiomThumbnail.png"
                onPlay={() => setIsPlaying(true)}
                onPause={() => setIsPlaying(false)}
              >
                <source src="/LandingPage/WhatIsAxiom.mp4" type="video/mp4" />
                Your browser does not support the video tag.
              </video>

              {/* Play Button Overlay */}
              {!isPlaying && (
                <div
<<<<<<< HEAD
                  className="absolute inset-0 flex items-center justify-center bg-black bg-opacity-30 cursor-pointer transition-opacity hover:bg-opacity-20"
                  onClick={handlePlayVideo}
=======
                  className="absolute inset-0 flex items-center justify-center bg-black/30 cursor-pointer hover:bg-black/20 transition"
                  onClick={() => {
                    if (videoRef.current) {
                      videoRef.current.play();
                      setIsPlaying(true);
                    }
                  }}
>>>>>>> 93af9d99de3c20316e871d5a9890760ded6c0585
                >
                  <div className="w-16 h-16 sm:w-20 sm:h-20 bg-[var(--Blue-Color)] rounded-full flex items-center justify-center shadow-lg hover:scale-105 transition">
                    <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="white">
                      <polygon points="5 3 19 12 5 21" />
                    </svg>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Call to Action */}
        <div className="mt-10 flex justify-center">
          <a
            href="/contact#calendly"
            className="bg-[var(--Blue-Color)] px-6 md:px-8 py-3 text-white font-medium rounded-lg transition hover:bg-blue-800 shadow-md hover:shadow-lg flex items-center gap-2"
          >
            <span>Schedule a Demo</span>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <line x1="5" y1="12" x2="19" y2="12" />
              <polyline points="12 5 19 12 12 19" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
};

export default AxiomPromo;
