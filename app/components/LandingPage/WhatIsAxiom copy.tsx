"use client";
import { useState, useRef, useEffect } from "react";

interface AxiomPromoProps {
  className?: string;
}

const SIDEBAR_WIDTH = 320;

const AxiomPromo: React.FC<AxiomPromoProps> = () => {
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(true);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  // Play video on mount if possible
  useEffect(() => {
    if (videoRef.current && isPlaying) {
      videoRef.current.play();
    }
  }, [isPlaying]);

  // Handle mute toggle
  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.muted = isMuted;
    }
  }, [isMuted]);

  // Handle play/pause toggle
  const handlePlayPause = () => {
    if (!videoRef.current) return;
    if (isPlaying) {
      videoRef.current.pause();
      setIsPlaying(false);
    } else {
      videoRef.current.play();
      setIsPlaying(true);
    }
  };

  // Handle mute/unmute toggle
  const handleMuteUnmute = () => {
    setIsMuted((prev) => !prev);
  };

  const handleSidebarToggle = () => {
    setSidebarOpen((prev) => !prev);
  };

  return (
    <section className="relative w-full min-h-screen flex items-center justify-center overflow-hidden">
      {/* Sidebar (Right) */}
      <div
        className={`fixed top-0 right-0 h-full z-30 bg-white shadow-xl transition-transform duration-300 ease-in-out flex flex-col items-center justify-center px-6 ${
          sidebarOpen ? "translate-x-0" : "translate-x-full"
        }`}
        style={{ width: SIDEBAR_WIDTH }}
      >
        <button
          className="absolute top-4 left-4 text-gray-500 hover:text-gray-800"
          onClick={handleSidebarToggle}
          aria-label="Close sidebar"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="28"
            height="28"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <line x1="18" y1="6" x2="6" y2="18" />
            <line x1="6" y1="6" x2="18" y2="18" />
          </svg>
        </button>
        <h2 className="text-3xl md:text-4xl font-bold text-[var(--Blue-Color)] mb-4 text-center">What Is AXIOM</h2>
        <p className="text-base md:text-lg text-gray-700 max-w-xs mb-8 text-center">
          Discover how we&apos;re transforming businesses through innovative solutions and expert consultation.
        </p>
        <a
          href="/contact#calendly"
          className="bg-[var(--Blue-Color)] px-6 py-3 text-white font-medium rounded-lg transition hover:bg-blue-800 shadow-md flex items-center gap-2 text-lg"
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
      {/* Sidebar Toggle Button (Right) */}
      {!sidebarOpen && (
        <button
          className="fixed top-6 right-6 z-40 bg-white/80 hover:bg-white text-[var(--Blue-Color)] rounded-full p-3 shadow-lg transition md:top-8 md:right-8"
          onClick={handleSidebarToggle}
          aria-label="Open sidebar"
        >
          {/* Triangle/Chevron icon pointing left */}
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="28"
            height="28"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <polyline points="15 18 9 12 15 6" />
          </svg>
        </button>
      )}
      {/* Video Container */}
      <div
        className={`transition-all duration-300 ease-in-out h-screen flex-1 flex items-center justify-center ${
          sidebarOpen ? "mr-[320px] w-[calc(100vw-320px)]" : "w-full mr-0"
        }`}
        style={
          sidebarOpen
            ? { marginRight: SIDEBAR_WIDTH, width: `calc(100vw - ${SIDEBAR_WIDTH}px)` }
            : { width: "100vw", marginRight: 0 }
        }
      >
        <video
          ref={videoRef}
          className="w-full h-full object-cover z-0"
          src="/LandingPage/WhatIsAxiom.mp4"
          poster="/LandingPage/WhatIsAxiomThumbnail.png"
          autoPlay
          muted={isMuted}
          loop
          playsInline
          onPlay={() => setIsPlaying(true)}
          onPause={() => setIsPlaying(false)}
        />
      </div>
      {/* Controls Only */}
      <div className="fixed bottom-6 left-6 flex flex-col gap-4 z-40">
        {/* Play/Pause Button */}
        <button
          onClick={handlePlayPause}
          className="w-12 h-12 bg-black/40 hover:bg-black/60 rounded-full flex items-center justify-center shadow-lg transition"
          aria-label={isPlaying ? "Pause video" : "Play video"}
        >
          {isPlaying ? (
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="28"
              height="28"
              viewBox="0 0 24 24"
              fill="none"
              stroke="white"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <rect x="6" y="4" width="4" height="16" />
              <rect x="14" y="4" width="4" height="16" />
            </svg>
          ) : (
            <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="white">
              <polygon points="5 3 19 12 5 21" />
            </svg>
          )}
        </button>
        {/* Mute/Unmute Button */}
        <button
          onClick={handleMuteUnmute}
          className="w-12 h-12 bg-black/40 hover:bg-black/60 rounded-full flex items-center justify-center shadow-lg transition"
          aria-label={isMuted ? "Unmute video" : "Mute video"}
        >
          {isMuted ? (
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="28"
              height="28"
              viewBox="0 0 24 24"
              fill="none"
              stroke="white"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
              <line x1="23" y1="9" x2="17" y2="15" />
              <line x1="17" y1="9" x2="23" y2="15" />
            </svg>
          ) : (
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="28"
              height="28"
              viewBox="0 0 24 24"
              fill="none"
              stroke="white"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
              <line x1="19" y1="5" x2="19" y2="19" />
            </svg>
          )}
        </button>
      </div>
    </section>
  );
};

export default AxiomPromo;
