"use client";
import Image, { StaticImageData } from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { useRef, useEffect, useState } from "react";

// Import tech icons - using PNG files from the provided paths
import reactIcon from "@/public/tech/react2.png";
import nodeIcon from "@/public/tech/nodejs.png";
import expressIcon from "@/public/tech/express.png";
import jsIcon from "@/public/tech/js.png";
import sassIcon from "@/public/tech/sass.png";
import typescriptIcon from "@/public/tech/typescript.png";
import mongodbIcon from "@/public/tech/mongodb2.png";
import flutterIcon from "@/public/tech/flutter.png";
import nextJsIcon from "@/public/tech/nextjs.png";
import githubIcon from "@/public/tech/github.png";
import bootstrapIcon from "@/public/tech/bootstrap.png";
import sqlIcon from "@/public/tech/sql.png";

export default function TechStackSection() {
  interface TechIcon {
    icon: StaticImageData;
    alt: string;
    position: {
      top?: string;
      bottom?: string;
      left?: string;
      right?: string;
    };
    size: string;
  }

  // Reorganized tech stack icons with better positioning
  // Left side icons
  const leftIcons: TechIcon[] = [
    {
      icon: reactIcon,
      alt: "React",
      position: { top: "15%", left: "15%" },
      size: "64px",
    },
    {
      icon: flutterIcon,
      alt: "Flutter",
      position: { top: "32%", left: "8%" },
      size: "64px",
    },
    {
      icon: jsIcon,
      alt: "JavaScript",
      position: { top: "50%", left: "15%" },
      size: "64px",
    },
    {
      icon: expressIcon,
      alt: "Express.js",
      position: { top: "68%", left: "12%" },
      size: "64px",
    },
    {
      icon: bootstrapIcon,
      alt: "Bootstrap",
      position: { top: "85%", left: "22%" },
      size: "60px",
    },
    {
      icon: typescriptIcon,
      alt: "Typescript",
      position: { top: "50%", left: "25%" },
      size: "60px",
    },
  ];

  // Right side icons
  const rightIcons: TechIcon[] = [
    {
      icon: mongodbIcon,
      alt: "MongoDB",
      position: { top: "15%", right: "15%" },
      size: "64px",
    },
    {
      icon: nodeIcon,
      alt: "Node.js",
      position: { top: "32%", right: "8%" },
      size: "64px",
    },
    {
      icon: githubIcon,
      alt: "GitHub",
      position: { top: "50%", right: "15%" },
      size: "64px",
    },
    {
      icon: sassIcon,
      alt: "Sass",
      position: { top: "68%", right: "12%" },
      size: "64px",
    },
    {
      icon: nextJsIcon,
      alt: "Next.js",
      position: { top: "85%", right: "22%" },
      size: "60px",
    },
    {
      icon: sqlIcon,
      alt: "MySQL",
      position: { top: "50%", right: "25%" },
      size: "60px",
    },
  ];

  const ref = useRef<HTMLDivElement>(null);
  const [mouse, setMouse] = useState({ x: 0, y: 0 });
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  // Parallax effect for floating icons
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!ref.current) return;
      const rect = ref.current.getBoundingClientRect();
      setMouse({
        x: (e.clientX - rect.left - rect.width / 2) / rect.width,
        y: (e.clientY - rect.top - rect.height / 2) / rect.height,
      });
    };
    const node = ref.current;
    if (node) node.addEventListener("mousemove", handleMouseMove);
    return () => {
      if (node) node.removeEventListener("mousemove", handleMouseMove);
    };
  }, []);

  // Animation variants for floating effect with parallax
  const floatingAnimation = {
    initial: { y: 0, x: 0 },
    animate: (custom: number) => ({
      y: [0, -8, 0, 8, 0],
      x: [0, 3, 0, -3, 0],
      transition: {
        duration: 5,
        repeat: Infinity,
        repeatType: "loop" as const,
        delay: custom * 0.3,
      },
    }),
    parallax: (custom: number) => ({
      x: mouse.x * 20 * (custom % 2 === 0 ? 1 : -1),
      y: mouse.y * 20 * (custom % 2 === 0 ? 1 : -1),
      transition: { type: "spring", stiffness: 30, damping: 10 },
    }),
  };

  // Combine all icons for mobile view
  const allIcons: TechIcon[] = [...leftIcons, ...rightIcons];
  // Decide how many icons per orbit (outer: 7, inner: 5)
  const outerOrbitIcons = allIcons.slice(0, 7);
  const innerOrbitIcons = allIcons.slice(7);

  return (
    // <div className="container mx-auto px-4 relative md:px-[50px] lg:px-0">
    <section className="pt-12 relative bg-gradient lg:py-24 sm:px-6 h-fit overflow-hidden">
      {/* Glowing animated background */}
      <div
        aria-hidden="true"
        className="absolute inset-0 z-0 pointer-events-none"
        style={{
          background: "radial-gradient(ellipse 80% 60% at 50% 40%, rgba(0,180,255,0.18) 0%, rgba(0,0,0,0.0) 100%)",
          animation: "pulseGlow 8s ease-in-out infinite alternate",
        }}
      />
      <style>{`
        @keyframes pulseGlow {
          0% { filter: blur(0px) brightness(1); }
          100% { filter: blur(8px) brightness(1.2); }
        }
        .icon-glow:hover {
          box-shadow: 0 0 24px 6px rgba(0,180,255,0.25), 0 2px 8px 0 rgba(0,0,0,0.08);
          transform: scale(1.12) rotate(-2deg);
          transition: box-shadow 0.3s, transform 0.3s;
        }
        .icon-glow:active {
          box-shadow: 0 0 32px 10px rgba(0,180,255,0.35);
          transform: scale(0.98) rotate(1deg);
        }
        .cta-arrow {
          display: inline-block;
          margin-left: 0.5rem;
          transition: transform 0.3s;
        }
        .cta-btn:hover .cta-arrow {
          transform: translateX(8px) scale(1.2);
        }
        @keyframes gradient-spin {
          0% { filter: hue-rotate(0deg);}
          100% { filter: hue-rotate(360deg);}
        }
        .animate-gradient-spin {
          animation: gradient-spin 6s linear infinite;
        }
      `}</style>
      <h2 className="text-center text-[32px] leading-[42px] font-semibold md:text-3xl lg:text-4xl lg:font-bold text-white mb-4 md:pr-5">
        Our Tech Stack Behind Every Scalable Solution
      </h2>
      <div ref={ref} className=" mx-auto  ">
        {/* Tech Stack Showcase */}
        <div className="relative min-h-[400px]  lg:min-h-[500px] mb-  py-44 rounded-3xl overflow-hidden">
          {/* Left side icons - Desktop only */}
          <div className="hidden lg:block">
            {leftIcons.map((tech, index) => (
              <motion.div
                key={`left-${tech.alt}`}
                className="absolute z-10"
                style={{
                  ...tech.position,
                  width: tech.size,
                  height: tech.size,
                }}
                variants={floatingAnimation}
                initial="initial"
                animate={["animate", "parallax"]}
                custom={index}
                whileHover={{
                  scale: 1.15,
                  rotateX: -8,
                  rotateY: 8,
                  // boxShadow: "0 8px 32px 0 rgba(0,180,255,0.25)",
                }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
              >
                <div className="relative group h-full w-full flex items-center justify-center">
                  {/* Animated gradient border */}
                  <span className="absolute inset-0 rounded-full bg-gradient-to-tr from-blue-400 via-cyan-400 to-purple-400 blur-lg opacity-60 group-hover:opacity-90 transition-all animate-gradient-spin"></span>
                  <div className="relative bg-white rounded-full p-3 shadow-lg h-full w-full flex items-center justify-center icon-glow transition-all duration-300">
                    <Image
                      src={tech.icon}
                      alt={tech.alt}
                      width={parseInt(tech.size) - 24}
                      height={parseInt(tech.size) - 24}
                      className="object-contain"
                    />
                  </div>
                  {/* Tooltip */}
                  <span className="absolute left-1/2 -translate-x-1/2 -top-7 px-3 py-1 bg-black text-white text-xs rounded-full opacity-0 group-hover:opacity-100 transition pointer-events-none whitespace-nowrap z-20 shadow-lg">
                    {tech.alt}
                  </span>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Right side icons - Desktop only */}
          <div className="hidden lg:block">
            {rightIcons.map((tech, index) => (
              <motion.div
                key={`right-${tech.alt}`}
                className="absolute z-10"
                style={{
                  ...tech.position,
                  width: tech.size,
                  height: tech.size,
                }}
                variants={floatingAnimation}
                initial="initial"
                animate={["animate", "parallax"]}
                custom={index + 3}
                whileHover={{
                  scale: 1.15,
                  rotateX: -8,
                  rotateY: 8,
                  // boxShadow: "0 8px 32px 0 rgba(0,180,255,0.25)",
                }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
              >
                <div className="relative group h-full w-full flex items-center justify-center">
                  {/* Animated gradient border */}
                  <span className="absolute inset-0 rounded-full bg-gradient-to-tr from-blue-400 via-cyan-400 to-purple-400 blur-lg opacity-60 group-hover:opacity-90 transition-all animate-gradient-spin"></span>
                  <div className="relative bg-white rounded-full p-3 shadow-lg h-full w-full flex items-center justify-center icon-glow transition-all duration-300">
                    <Image
                      src={tech.icon}
                      alt={tech.alt}
                      width={parseInt(tech.size) - 24}
                      height={parseInt(tech.size) - 24}
                      className="object-contain"
                    />
                  </div>
                  {/* Tooltip */}
                  <span className="absolute left-1/2 -translate-x-1/2 -top-7 px-3 py-1 bg-black text-white text-xs rounded-full opacity-0 group-hover:opacity-100 transition pointer-events-none whitespace-nowrap z-20 shadow-lg">
                    {tech.alt}
                  </span>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Mobile View - Nested Concentric Orbits */}
          <div className="lg:hidden flex flex-col items-center mb-10 gap-10">
            <h4 className="text-lg font-semibold text-white mb-4">Technologies We Use</h4>
            <div className="relative w-80 h-80 flex items-center justify-center">
              {/* Outer Orbit Border */}
              <div
                className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[320px] h-[320px] rounded-full border-2 border-blue-300/40"
                style={{ zIndex: 1 }}
              />
              {/* Outer Orbit */}
              {mounted && (
                <div className="absolute inset-0 animate-orbit-outer">
                  {outerOrbitIcons.map((tech, i, arr) => {
                    const angle = (360 / arr.length) * i;
                    const rad = (angle * Math.PI) / 180;
                    const r = 160; // outer radius in px
                    const x = 160 + r * Math.cos(rad) - 38; // center + radius - half icon
                    const y = 160 + r * Math.sin(rad) - 38;
                    return (
                      <div
                        key={tech.alt}
                        style={{
                          position: "absolute",
                          left: x,
                          top: y,
                          width: 76,
                          height: 76,
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          zIndex: 2,
                        }}
                      >
                        <span className="absolute inset-0 rounded-full  blur-[2px] opacity-40 animate-gradient-spin"></span>
                        <div
                          className="relative bg-white border border-blue-100 rounded-full p-4 shadow-md w-16 h-16 flex items-center justify-center icon-glow transition-all duration-300"
                          style={{ zIndex: 10 }}
                        >
                          <Image src={tech.icon} alt={tech.alt} width={48} height={48} className="object-contain" />
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
              {/* Inner Orbit Border */}
              <div
                className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[190px] h-[190px] rounded-full border-2 border-cyan-300/40"
                style={{ zIndex: 1 }}
              />
              {/* Inner Orbit */}
              {mounted && (
                <div className="absolute inset-0 animate-orbit-inner">
                  {innerOrbitIcons.map((tech, i, arr) => {
                    const angle = (360 / arr.length) * i;
                    const rad = (angle * Math.PI) / 180;
                    const r = 95; // inner radius in px
                    const x = 160 + r * Math.cos(rad) - 31; // center + radius - half icon
                    const y = 160 + r * Math.sin(rad) - 31;
                    return (
                      <div
                        key={tech.alt}
                        style={{
                          position: "absolute",
                          left: x,
                          top: y,
                          width: 62,
                          height: 62,
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          zIndex: 2,
                        }}
                      >
                        <span className="absolute inset-0 rounded-full blur-[2px] opacity-40 animate-gradient-spin"></span>
                        <div
                          className="relative bg-white border border-blue-100 rounded-full p-3 shadow-md w-12 h-12 flex items-center justify-center icon-glow transition-all duration-300"
                          style={{ zIndex: 10 }}
                        >
                          <Image src={tech.icon} alt={tech.alt} width={36} height={36} className="object-contain" />
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
            <style>{`
              @keyframes orbit-outer {
                0% { transform: rotate(0deg); }
                100% { transform: rotate(360deg); }
              }
              @keyframes orbit-inner {
                0% { transform: rotate(0deg); }
                100% { transform: rotate(-360deg); }
              }
              .animate-orbit-outer {
                animation: orbit-outer 18s linear infinite;
              }
              .animate-orbit-inner {
                animation: orbit-inner 10s linear infinite;
              }
            `}</style>
          </div>

          {/* Central Content */}
          <div className="text-center relative z-20 max-w-xl mx-auto">
            <motion.p
              initial={{ y: -20, opacity: 0 }}
              animate={{
                y: 0,
                opacity: 1,
                transition: {
                  y: {
                    repeat: Infinity,
                    repeatType: "reverse",
                    duration: 2,
                    ease: "circIn",
                  },
                },
              }}
              className="text-blue-400 font-medium md:text-2xl w-fit mx-auto p-3 rounded-full mb-2"
            >
              Technologies we work on
            </motion.p>

            <h3 className="text-[32px] leading-[42px] md:text-3xl lg:text-3xl font-bold text-white mb-6">
              Our Development Stack
            </h3>
            <div className="flex justify-center">
              <Link
                href="#"
                className="cta-btn bg-[var(--Blue-Color)] text-white font-medium py-3 px-6 rounded-md hover:bg-blue-600 transition-colors duration-300 inline-flex items-center group"
              >
                View all Development Stack
                <span className="cta-arrow ml-2 text-xl">→</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
