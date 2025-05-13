"use client";
import { ChevronLeft } from "lucide-react";
import { useState, useRef, useEffect } from "react";

interface AxiomPromoProps {
  className?: string;
}

const SIDEBAR_WIDTH = 320;

const AxiomPromo: React.FC<AxiomPromoProps> = () => {
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(true);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [duration, setDuration] = useState(0);
  const [currentTime, setCurrentTime] = useState(0);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [isSeeking, setIsSeeking] = useState(false);
  const [hovered, setHovered] = useState(false);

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
    if (!sidebarOpen) {
      videoRef.current?.pause();
    } else {
      videoRef.current?.play();
    }
    setSidebarOpen((prev) => !prev);
  };

  useEffect(() => {
    if (sidebarOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "auto";
    }
  }, [sidebarOpen]);

  // Helper to format time
  function formatTime(time: number) {
    if (!isFinite(time)) return "0:00";
    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60)
      .toString()
      .padStart(2, "0");
    return `${minutes}:${seconds}`;
  }

  // Helper for seeking
  function handleSeek(e: React.MouseEvent<HTMLDivElement, MouseEvent> | React.TouchEvent<HTMLDivElement>) {
    const bar = barRef.current;
    if (!bar || !duration) return;
    let clientX = 0;
    if ("touches" in e) {
      clientX = (e as React.TouchEvent<HTMLDivElement>).touches[0].clientX;
    } else {
      clientX = (e as React.MouseEvent<HTMLDivElement, MouseEvent>).clientX;
    }
    const rect = bar.getBoundingClientRect();
    const percent = Math.min(Math.max((clientX - rect.left) / rect.width, 0), 1);
    if (videoRef.current) {
      videoRef.current.currentTime = percent * duration;
    }
  }

  const barRef = useRef<HTMLDivElement | null>(null);

  // Drag handlers
  function handleDragStart(e: React.MouseEvent<HTMLDivElement, MouseEvent> | React.TouchEvent<HTMLDivElement>) {
    setIsSeeking(true);
    handleSeek(e);
    document.body.style.userSelect = "none";
  }
  function handleDragMove(e: MouseEvent | TouchEvent) {
    if (!isSeeking) return;
    let clientX = 0;
    if ("touches" in e && e.touches.length) {
      clientX = e.touches[0].clientX;
    } else if ("clientX" in e) {
      clientX = e.clientX;
    }
    const bar = barRef.current;
    if (!bar || !duration) return;
    const rect = bar.getBoundingClientRect();
    const percent = Math.min(Math.max((clientX - rect.left) / rect.width, 0), 1);
    if (videoRef.current) {
      videoRef.current.currentTime = percent * duration;
    }
  }
  function handleDragEnd() {
    setIsSeeking(false);
    document.body.style.userSelect = "";
  }

  useEffect(() => {
    if (!isSeeking) return;
    const move = (e: any) => handleDragMove(e);
    const up = () => handleDragEnd();
    window.addEventListener("mousemove", move);
    window.addEventListener("touchmove", move);
    window.addEventListener("mouseup", up);
    window.addEventListener("touchend", up);
    return () => {
      window.removeEventListener("mousemove", move);
      window.removeEventListener("touchmove", move);
      window.removeEventListener("mouseup", up);
      window.removeEventListener("touchend", up);
    };
  }, [isSeeking]);

  useEffect(() => {
    if (videoRef.current && videoRef.current.duration && !duration) {
      setDuration(videoRef.current.duration);
    }
  }, [videoRef.current, duration]);

  return (
    <section className="relative w-full flex items-center justify-center overflow-hidden">
      {/* Overlay (Full Screen) */}
      <div
        className={`absolute inset-0 w-full h-full z-50 bg-black/60 backdrop-blur-md shadow-xl transition-transform duration-300 ease-in-out flex flex-col items-center justify-center px-6
          ${sidebarOpen ? "translate-x-0" : "translate-x-full"}
        `}
      >
        <button
          className="absolute top-4 left-4 text-black hover:text-gray-800 z-50 bg-white/60 hover:bg-white/80 rounded-full p-2 transition-all duration-200 hover:scale-110"
          onClick={handleSidebarToggle}
          aria-label="Close overlay"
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
        <p className="text-base md:text-lg text-white max-w-xs mb-8 text-center">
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
          className="absolute top-1/2 -translate-y-1/2 -right-6 z-40 bg-black/40 hover:bg-black/60 text-white rounded-full p-3 shadow-lg transition"
          onClick={handleSidebarToggle}
          aria-label="Open overlay"
        >
          <ChevronLeft className="w-16 h-16 mr-4" />
        </button>
      )}
      {/* Video Wrapper: only video and controls sized to natural video size, centered in full screen */}
      <div className="flex items-center justify-center w-full">
        <div className="relative inline-block">
          <video
            ref={videoRef}
            className="block max-w-full max-h-[90vh] object-contain cursor-pointer"
            src="/LandingPage/WhatIsAxiom.mp4"
            poster="/LandingPage/WhatIsAxiomThumbnail.png"
            autoPlay
            muted={isMuted}
            loop
            playsInline
            onPlay={() => setIsPlaying(true)}
            onPause={() => setIsPlaying(false)}
            onClick={handlePlayPause}
            onTimeUpdate={(e) => setCurrentTime(e.currentTarget.currentTime)}
            onLoadedMetadata={(e) => setDuration(e.currentTarget.duration)}
          />
          {/* Controls Only (positioned absolutely within video wrapper) */}
          <div className="absolute left-2 bottom-2 sm:left-6 sm:bottom-6 flex flex-row gap-3 sm:gap-4 z-40 items-center w-auto justify-start px-2">
            {/* Play/Pause Button */}
            <button
              onClick={handlePlayPause}
              className="w-10 h-10 sm:w-12 sm:h-12 bg-black/40 hover:bg-black/60 rounded-full flex items-center justify-center shadow-lg transition"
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
              className="w-10 h-10 sm:w-12 sm:h-12 bg-black/40 hover:bg-black/60 rounded-full flex items-center justify-center shadow-lg transition"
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
            {/* Time Display */}
            <span className="text-xs text-white mb-1 text-center">
              {formatTime(currentTime)} / {formatTime(duration)}
            </span>
          </div>
          {/* Bottom Progress Bar */}
          <div
            ref={barRef}
            className={`absolute left-0 bottom-0 w-full transition-all duration-200 z-30 bg-white/20 ${
              hovered || isSeeking ? "h-3" : "h-1"
            } cursor-pointer`}
            onMouseDown={handleDragStart}
            onTouchStart={handleDragStart}
            onMouseMove={() => setHovered(true)}
            onMouseLeave={() => setHovered(false)}
            onTouchEnd={() => setHovered(false)}
            title="Click or drag to seek"
          >
            <div
              className="h-full overflow-y-visible bg-[var(--Blue-Color)] transition-all pointer-events-none relative"
              style={{ width: duration ? `${(currentTime / duration) * 100}%` : "0%" }}
            >
              {/* Circular indicator */}
              {(hovered || isSeeking) && (
                <div
                  className="absolute z-50 top-1/2 -translate-y-1/2 right-0 w-5 h-5 bg-[var(--Blue-Color)] border-2 border-white rounded-full shadow-md cursor-pointer z-40"
                  style={{
                    transform: "translateY(-50%) translateX(50%)",
                  }}
                  onMouseDown={handleDragStart}
                  onTouchStart={handleDragStart}
                />
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AxiomPromo;
