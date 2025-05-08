"use client";
// components/LandingPage/Hero/AxiomPromo.tsx
import { useState, useRef  } from "react";
// import AxiomPromoThumbnail from "../../../public/Axiom-Promo-Thumbnail.png"
// import AxiomPromoVedio from "./Axiom-Promo-Video.mp4"

interface AxiomPromoProps {
  className?: string;
}

const AxiomPromo: React.FC<AxiomPromoProps> = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  const handlePlayVideo = () => {
    if (videoRef.current) {
      videoRef.current.play();
      setIsPlaying(true);
    }
  };

  return (
    <section className={`py-16 md:py-10   bg-gradient from-white h-full to-gray-50`}>
      <div className="container mx-auto px-4">
        <div className="flex flex-col items-center mb-10">
          <h2 className="text-center text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4">
            What Is{" "}
            <span className="text-[var(--Blue-Color)]">
              {" "}
              <strong>AXIOM</strong>{" "}
            </span>
          </h2>
          <div className="w-24 h-1 bg-[var(--Blue-Color)] rounded-full mb-6"></div>
          <p className="text-center text-lg text-white max-w-2xl">
            Discover how we&apos;re transforming businesses through innovative solutions and expert consultation.
          </p>
        </div>

        <div className="flex justify-center md:w-8/12  mx-auto items-center">
          <div className="md:w-4/5 max-w-5xl rounded-3xl overflow-hidden shadow-2xl transform transition-all duration-300 hover:shadow-blue-100 relative border-2 border-[var(--Blue-Color)]">
            {/* Video with elegant styling */}
            <div className="aspect-video w-full relative">
              <video
                ref={videoRef}
                className="w-full h-full object-cover"
                controls={isPlaying}
                poster={"/LandingPage/WhatIsAxiomThumbnail.png"}
                onPlay={() => setIsPlaying(true)}
                onPause={() => setIsPlaying(false)}
              >
                <source src="/LandingPage/WhatIsAxiom.mp4" type="video/mp4" />
                Your browser does not support the video tag.
              </video>

              {/* Play button overlay that disappears when video is playing */}
              {!isPlaying && (
                <div
                  className="absolute inset-0 flex items-center justify-center bg-black bg-opacity-30 cursor-pointer transition-opacity hover:bg-opacity-20"
                  onClick={handlePlayVideo}
                >
                  <div className="w-20 h-20 bg-[var(--Blue-Color)] rounded-full flex items-center justify-center shadow-lg transform transition hover:scale-110">
                    <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="white">
                      <polygon points="5 3 19 12 5 21" />
                    </svg>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Optional call to action below video */}
        <div className="mt-8 flex justify-center">
          <a
            href="/contact#calendly"
            className="bg-[var(--Blue-Color)] px-8 py-3 text-white font-medium rounded-lg transition hover:bg-blue-800 shadow-md hover:shadow-lg flex items-center gap-2"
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
              <line x1="5" y1="12" x2="19" y2="12"></line>
              <polyline points="12 5 19 12 12 19"></polyline>
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
};

export default AxiomPromo;
