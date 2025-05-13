"use client";
import { useState, useRef, useEffect } from "react";
import ConnectingDotsWhiteBg from "./ConnectingDotsWhiteBg";
import { Play, Pause, Volume2, VolumeX, Maximize, ChevronRight } from "lucide-react";

interface AxiomPromoProps {
  className?: string;
}

const AxiomPromo: React.FC<AxiomPromoProps> = ({ className = "" }) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [progress, setProgress] = useState(0);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [isClient, setIsClient] = useState(false);
  const [showControls, setShowControls] = useState(false);
  const [showSections, setShowSections] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);

  const videoRef = useRef<HTMLVideoElement | null>(null);
  const bgVideoRef = useRef<HTMLVideoElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);

  // Video sections/chapters (optional, can be customized)
  const sections = [
    { id: 1, title: "Introduction", time: 0 },
    { id: 2, title: "Our Services", time: 45 },
    { id: 3, title: "Success Stories", time: 90 },
    { id: 4, title: "Technology", time: 135 },
    { id: 5, title: "Conclusion", time: 180 },
  ];

  useEffect(() => {
    setIsClient(true);
    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  useEffect(() => {
    const updateProgress = () => {
      if (videoRef.current) {
        const currentProgress = (videoRef.current.currentTime / videoRef.current.duration) * 100;
        setProgress(isNaN(currentProgress) ? 0 : currentProgress);
        setCurrentTime(videoRef.current.currentTime);
        setDuration(videoRef.current.duration);
      }
    };
    const videoElement = videoRef.current;
    if (videoElement) {
      videoElement.addEventListener("timeupdate", updateProgress);
      videoElement.addEventListener("loadedmetadata", updateProgress);
    }
    return () => {
      if (videoElement) {
        videoElement.removeEventListener("timeupdate", updateProgress);
        videoElement.removeEventListener("loadedmetadata", updateProgress);
      }
    };
  }, [isClient]);

  useEffect(() => {
    if (bgVideoRef.current && videoRef.current) {
      if (bgVideoRef.current.readyState >= 2) {
        bgVideoRef.current.currentTime = videoRef.current.currentTime;
      }
    }
  }, [currentTime]);

  const handleFullscreen = () => {
    if (!document.fullscreenElement && containerRef.current) {
      containerRef.current.requestFullscreen().catch((err) => {
        console.error(`Error attempting to enable full-screen mode: ${err.message}`);
      });
    } else {
      document.exitFullscreen();
    }
  };

  useEffect(() => {
    const handleFullscreenChange = () => {
      setIsFullscreen(!!document.fullscreenElement);
    };
    document.addEventListener("fullscreenchange", handleFullscreenChange);
    return () => {
      document.removeEventListener("fullscreenchange", handleFullscreenChange);
    };
  }, []);

  const togglePlay = () => {
    if (videoRef.current) {
      if (videoRef.current.paused) {
        videoRef.current.play();
        if (bgVideoRef.current) bgVideoRef.current.play();
      } else {
        videoRef.current.pause();
        if (bgVideoRef.current) bgVideoRef.current.pause();
      }
    }
  };

  const toggleMute = () => {
    if (videoRef.current) {
      videoRef.current.muted = !isMuted;
      setIsMuted(!isMuted);
    }
  };

  const seekTo = (e: React.MouseEvent<HTMLDivElement>) => {
    if (videoRef.current) {
      const progressBar = e.currentTarget;
      const clickPosition = e.clientX - progressBar.getBoundingClientRect().left;
      const percentageClicked = clickPosition / progressBar.offsetWidth;
      videoRef.current.currentTime = percentageClicked * videoRef.current.duration;
    }
  };

  const jumpToSection = (time: number) => {
    if (videoRef.current) {
      videoRef.current.currentTime = time;
      if (!isPlaying) {
        videoRef.current.play();
        setIsPlaying(true);
      }
    }
  };

  const handleMouseMove = () => {
    setShowControls(true);
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }
    timeoutRef.current = setTimeout(() => {
      if (isPlaying) {
        setShowControls(false);
      }
    }, 3000);
  };

  function formatTime(time: number) {
    if (!isFinite(time)) return "0:00";
    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60)
      .toString()
      .padStart(2, "0");
    return `${minutes}:${seconds}`;
  }

  if (!isClient) {
    return null;
  }

  return (
    <section className={`relative py-16 md:py-24 ${className} bg-gradient-to-b from-white to-gray-50 overflow-hidden`}>
      <ConnectingDotsWhiteBg />
      <div className="container mx-auto px-4 py-8 md:py-16 relative z-10">
        <div className="flex flex-col items-center mb-10">
          <h2 className="text-center text-3xl md:text-4xl lg:text-5xl font-bold text-[#1E1E1E] mb-4">
            See Axiom <span className="text-[var(--Blue-Color)]">in Action</span>
          </h2>
          <div className="w-24 h-1 bg-[var(--Blue-Color)] rounded-full mb-6"></div>
          <p className="text-center text-lg text-gray-700 max-w-2xl">
            Discover how we&apos;re transforming businesses through innovative solutions and expert consultation.
          </p>
        </div>
        <div className="flex justify-center items-center">
          <div
            ref={containerRef}
            className={`relative w-full max-w-5xl rounded-3xl overflow-hidden shadow-2xl transform transition-all duration-300 hover:shadow-blue-100 border-2 border-[var(--Blue-Color)]`}
            onMouseMove={handleMouseMove}
            onMouseLeave={() => isPlaying && setShowControls(false)}
          >
            <div className="aspect-video w-full relative bg-white">
              {/* Blurred Background Video (optional, can be omitted for white bg) */}
              {/* <video
                className="absolute inset-0 w-full h-full object-cover blur-lg scale-110 z-0 pointer-events-none select-none"
                src="/about/Axiom-Promo-Video.mp4"
                poster="/about/Axiom-Promo-Thumbnail.png"
                loop
                muted
                playsInline
                tabIndex={-1}
                aria-hidden="true"
                ref={bgVideoRef}
              /> */}
              {/* Foreground/Main Video */}
              <video
                ref={videoRef}
                className="w-full h-full object-cover relative z-10"
                poster="/about/Axiom-Promo-Thumbnail.png"
                onPlay={() => setIsPlaying(true)}
                onPause={() => setIsPlaying(false)}
                muted={isMuted}
                onClick={togglePlay}
              >
                <source src="/about/Axiom-Promo-Video.mp4" type="video/mp4" />
                Your browser does not support the video tag.
              </video>
              {/* Large Play Button Overlay when not playing */}
              {!isPlaying && (
                <div
                  className="absolute inset-0 flex items-center justify-center bg-black/20 cursor-pointer hover:bg-black/10 transition-all duration-300 z-30"
                  onClick={togglePlay}
                >
                  <div className="w-12 h-12 sm:w-16 sm:h-16 md:w-20 md:h-20 bg-[var(--Blue-Color)]/80 rounded-full flex items-center justify-center shadow-lg hover:scale-105 bg-[var(--Blue-Color)] hover:bg-[var(--Blue-Color)] transition-all duration-300">
                    <Play className="text-white ml-1 w-5 h-5 sm:w-8 sm:h-8 md:w-10 md:h-10" />
                  </div>
                </div>
              )}
              {/* Custom Controls Overlay - visible on hover or paused */}
              <div
                className={`absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/60 to-transparent pt-4 sm:pt-8 pb-4 px-4 transition-opacity duration-300 z-20 ${
                  showControls && isPlaying ? "opacity-100" : "opacity-0"
                }`}
              >
                {/* Progress bar */}
                <div
                  className="w-full h-1 sm:h-2 bg-gray-700/30 rounded-full mb-4 cursor-pointer relative"
                  onClick={seekTo}
                >
                  <div
                    className="h-full bg-[var(--Blue-Color)] rounded-full relative"
                    style={{ width: `${progress}%` }}
                  >
                    <div className="absolute right-0 top-1/2 transform -translate-y-1/2 w-3 h-3 sm:w-4 sm:h-4 bg-white rounded-full shadow-md"></div>
                  </div>
                </div>
                {/* Controls row */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    {/* Play/Pause button */}
                    <button
                      onClick={togglePlay}
                      className="text-white hover:text-[var(--Blue-Color)] transition"
                      aria-label={isPlaying ? "Pause" : "Play"}
                    >
                      {isPlaying ? (
                        <Pause className="w-5 h-5 sm:w-6 sm:h-6 md:w-7 md:h-7" />
                      ) : (
                        <Play className="w-5 h-5 sm:w-6 sm:h-6 md:w-7 md:h-7" />
                      )}
                    </button>
                    {/* Volume control */}
                    <button
                      onClick={toggleMute}
                      className="text-white hover:text-[var(--Blue-Color)] transition"
                      aria-label={isMuted ? "Unmute" : "Mute"}
                    >
                      {isMuted ? (
                        <VolumeX className="w-5 h-5 sm:w-6 sm:h-6 md:w-7 md:h-7" />
                      ) : (
                        <Volume2 className="w-5 h-5 sm:w-6 sm:h-6 md:w-7 md:h-7" />
                      )}
                    </button>
                    {/* Timestamp display */}
                    <span className="text-xs text-white font-mono tabular-nums select-none">
                      {formatTime(currentTime)} / {formatTime(duration)}
                    </span>
                    {/* Video sections toggle */}
                    {/* <button
                      onClick={() => setShowSections(!showSections)}
                      className={`text-white hover:text-[var(--Blue-Color)] transition px-2 py-1 rounded ${
                        showSections ? "bg-[var(--Blue-Color)]/30" : ""
                      }`}
                    >
                      Chapters
                    </button> */}
                  </div>
                  <div className="flex items-center space-x-4">
                    {/* Fullscreen button */}
                    <button
                      onClick={handleFullscreen}
                      className="text-white hover:text-[var(--Blue-Color)] transition"
                      aria-label="Toggle fullscreen"
                    >
                      <Maximize className="w-5 h-5 sm:w-6 sm:h-6 md:w-7 md:h-7" />
                    </button>
                  </div>
                </div>
              </div>
              {/* Video sections panel */}
              {showSections && (
                <div className="absolute top-0 right-0 bottom-0 w-64 md:w-80 bg-black/80 backdrop-blur-sm p-4 overflow-y-auto">
                  <h3 className="text-xl text-white font-bold mb-4 border-b border-[var(--Blue-Color)]/50 pb-2">
                    Video Sections
                  </h3>
                  <ul className="space-y-2">
                    {sections.map((section) => (
                      <li key={section.id}>
                        <button
                          onClick={() => jumpToSection(section.time)}
                          className="flex items-center w-full p-2 rounded hover:bg-[var(--Blue-Color)]/20 transition text-left"
                        >
                          <div className="w-8 h-8 rounded-full bg-[var(--Blue-Color)]/20 flex items-center justify-center mr-3 flex-shrink-0">
                            <span className="text-[var(--Blue-Color)] font-medium">{section.id}</span>
                          </div>
                          <span className="text-black">{section.title}</span>
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </div>
        </div>
        <div className="mt-8 flex justify-center">
          <a
            href="/contact#contact"
            className="bg-[var(--Blue-Color)] px-8 py-3 text-white font-medium rounded-lg transition hover:bg-blue-800 shadow-md hover:shadow-lg flex items-center gap-2"
          >
            <span>Schedule a Demo</span>
            <ChevronRight width="20" height="20" className="text-white" />
          </a>
        </div>
      </div>
    </section>
  );
};

export default AxiomPromo;
