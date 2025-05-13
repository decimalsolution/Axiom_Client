"use client";
import { ChevronLeft, Pause, Play, Volume2, VolumeX, Maximize, Minimize } from "lucide-react";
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
  const [isFullscreen, setIsFullscreen] = useState(false);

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

  // useEffect(() => {
  //   if (sidebarOpen) {
  //     document.body.style.overflow = "hidden";
  //   } else {
  //     document.body.style.overflow = "auto";
  //   }
  // }, [sidebarOpen]);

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

  // Fullscreen handlers
  function handleFullscreen() {
    const video = videoRef.current;
    if (!video) return;
    if (!isFullscreen) {
      if (video.requestFullscreen) video.requestFullscreen();
      else if ((video as any).webkitRequestFullscreen) (video as any).webkitRequestFullscreen();
      else if ((video as any).msRequestFullscreen) (video as any).msRequestFullscreen();
    } else {
      if (document.exitFullscreen) document.exitFullscreen();
      else if ((document as any).webkitExitFullscreen) (document as any).webkitExitFullscreen();
      else if ((document as any).msExitFullscreen) (document as any).msExitFullscreen();
    }
  }

  useEffect(() => {
    function fullscreenListener() {
      const fsElement =
        document.fullscreenElement ||
        (document as any).webkitFullscreenElement ||
        (document as any).msFullscreenElement;
      setIsFullscreen(!!fsElement);
    }
    document.addEventListener("fullscreenchange", fullscreenListener);
    document.addEventListener("webkitfullscreenchange", fullscreenListener);
    document.addEventListener("msfullscreenchange", fullscreenListener);
    return () => {
      document.removeEventListener("fullscreenchange", fullscreenListener);
      document.removeEventListener("webkitfullscreenchange", fullscreenListener);
      document.removeEventListener("msfullscreenchange", fullscreenListener);
    };
  }, []);

  return (
    <section className="relative  w-full flex items-center justify-center overflow-hidden">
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
          className="absolute top-1/2 -translate-y-1/2 -right-6 z-40 bg-black/60 hover:bg-black/80 text-white rounded-full p-3 shadow-lg transition"
          onClick={handleSidebarToggle}
          aria-label="Open overlay"
        >
          <ChevronLeft className="w-10 h-10 lg:w-16 lg:h-16 mr-4" />
        </button>
      )}
      {/* Video Wrapper: only video and controls sized to natural video size, centered in full screen */}
      <div className="flex items-center justify-center w-full">
        <div className="relative inline-block max-w-full min-h-[600px] w-full overflow-hidden">
          <video
            ref={videoRef}
            className="block w-full min-h-[600px] max-h-[90vh] object-cover cursor-pointer rounded-lg shadow-md"
            src="/LandingPage/WhatIsAxiom.mp4"
            poster="/LandingPage/WhatIsAxiomThumbnail.png"
            autoPlay
            muted={isMuted}
            // loop
            playsInline
            onPlay={() => setIsPlaying(true)}
            onPause={() => setIsPlaying(false)}
            onClick={handlePlayPause}
            onTimeUpdate={(e) => setCurrentTime(e.currentTarget.currentTime)}
            onLoadedMetadata={(e) => setDuration(e.currentTarget.duration)}
          />
          {/* Controls Only (positioned absolutely within video wrapper) */}
          <div className="absolute left-2 right-2 bottom-2 sm:left-6 sm:right-6 sm:bottom-6 flex flex-row gap-3 justify-between z-40 items-center w-auto justify-start px-2">
            {/* Play/Pause Button */}
            <div className="flex flex-row gap-3 sm:gap-4 z-40 items-center w-auto justify-start">
              <button
                onClick={handlePlayPause}
                className="w-8 h-8 sm:w-12 sm:h-12 bg-black/40 hover:bg-black/60 rounded-full flex items-center justify-center shadow-lg transition text-white"
                aria-label={isPlaying ? "Pause video" : "Play video"}
              >
                {isPlaying ? <Pause className="w-4 h-4 sm:w-6 sm:h-6" /> : <Play className="w-4 h-4 sm:w-6 sm:h-6" />}
              </button>
              <span className="text-xs text-white mb-1 text-center">
                {formatTime(currentTime)} / {formatTime(duration)}
              </span>
            </div>
            {/* Mute/Unmute Button */}
            <div className="flex flex-row gap-3 sm:gap-4 z-40 items-center w-auto justify-start">
              <button
                onClick={handleMuteUnmute}
                className="w-8 h-8 sm:w-12 sm:h-12 bg-black/40 hover:bg-black/60 rounded-full flex items-center justify-center shadow-lg transition text-white"
                aria-label={isMuted ? "Unmute video" : "Mute video"}
              >
                {isMuted ? (
                  <VolumeX className="w-4 h-4 sm:w-6 sm:h-6" />
                ) : (
                  <Volume2 className="w-4 h-4 sm:w-6 sm:h-6" />
                )}
              </button>
              {/* Fullscreen Button */}
              <button
                onClick={handleFullscreen}
                className="w-8 h-8 sm:w-12 sm:h-12 bg-black/40 hover:bg-black/60 rounded-full flex items-center justify-center shadow-lg transition text-white"
                aria-label={isFullscreen ? "Exit fullscreen" : "Enter fullscreen"}
              >
                {isFullscreen ? (
                  <Minimize className="w-4 h-4 sm:w-6 sm:h-6" />
                ) : (
                  <Maximize className="w-4 h-4 sm:w-6 sm:h-6" />
                )}
              </button>
            </div>
            {/* Time Display */}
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
