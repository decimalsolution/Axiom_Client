"use client";
import Image, { StaticImageData } from "next/image";
import Link from "next/link";
import pic from "@/public/CTA/representation.png";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";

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
  interface Stat {
    name: string;
    percentage: number;
    color: string;
  }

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

  const stats: Stat[] = [
    { name: "Digital Solutions", percentage: 87, color: "#3B82F6" }, // blue-500
    { name: "Web & App Development", percentage: 91, color: "#2563EB" }, // blue-600
    { name: "DevOps Solutions", percentage: 90, color: "#1D4ED8" }, // blue-700
    { name: "Cyber Security Solutions", percentage: 89, color: "#1E40AF" }, // blue-800
    { name: "Business Process Outsourcing", percentage: 95, color: "#1E3A8A" }, // blue-900
  ];

  // Reorganized tech stack icons with better positioning
  // Left side icons
  const leftIcons: TechIcon[] = [
    { icon: reactIcon, alt: "React", position: { top: "15%", left: "15%" }, size: "64px" },
    { icon: flutterIcon, alt: "Laravel", position: { top: "32%", left: "8%" }, size: "64px" },
    { icon: jsIcon, alt: "JavaScript", position: { top: "50%", left: "15%" }, size: "64px" },
    { icon: expressIcon, alt: "Vue", position: { top: "68%", left: "12%" }, size: "64px" },
    { icon: bootstrapIcon, alt: "Bootstrap", position: { top: "85%", left: "22%" }, size: "60px" },
    { icon: typescriptIcon, alt: "Typescript", position: { top: "50%", left: "25%" }, size: "60px" },
  ];

  // Right side icons
  const rightIcons: TechIcon[] = [
    { icon: mongodbIcon, alt: "WordPress", position: { top: "15%", right: "15%" }, size: "64px" },
    { icon: nodeIcon, alt: "Angular", position: { top: "32%", right: "8%" }, size: "64px" },
    { icon: githubIcon, alt: "GitHub", position: { top: "50%", right: "15%" }, size: "64px" },
    { icon: sassIcon, alt: "Sass", position: { top: "68%", right: "12%" }, size: "64px" },
    { icon: nextJsIcon, alt: "Shopify", position: { top: "85%", right: "22%" }, size: "60px" },
    { icon: sqlIcon, alt: "Joomla", position: { top: "50%", right: "25%" }, size: "60px" },
  ];

  const ref = useRef(null);
  const isInView = useInView(ref, {
    once: false,
    margin: "0px 0px -200px 0px",
  });

  // Animation variants for floating effect
  const floatingAnimation = {
    initial: { y: 0 },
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
  };

  // New circular progress animation
  const circleVariants = {
    hidden: (i: number) => ({
      pathLength: 0,
      opacity: 0,
      transition: {
        pathLength: { delay: i * 0.2, type: "spring", duration: 1.5, bounce: 0 },
        opacity: { delay: i * 0.2, duration: 0.5 },
      },
    }),
    visible: (i: number) => ({
      pathLength: 1,
      opacity: 1,
      transition: {
        pathLength: { delay: i * 0.2, type: "spring", duration: 1.5, bounce: 0 },
        opacity: { delay: i * 0.2, duration: 0.5 },
      },
    }),
  };

  return (
    // <div className="container mx-auto px-4 relative md:px-[50px] lg:px-0">
    <section className="py-16 bg-gradient  lg:py-24  sm:px-6   h-screen">
      <h2 className="text-center text-[32px] leading-[42px] font-semibold md:text-3xl lg:text-4xl lg:font-bold text-white mb-4 md:pr-5">
        Our Tech Stack Behind Every Scalable Solution
      </h2>
      <div className=" mx-auto  ">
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
                animate="animate"
                custom={index}
              >
                <div className="bg-white rounded-full p-3 shadow-lg h-full w-full flex items-center justify-center">
                  <Image
                    src={tech.icon}
                    alt={tech.alt}
                    width={parseInt(tech.size) - 24}
                    height={parseInt(tech.size) - 24}
                    className="object-contain"
                  />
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
                animate="animate"
                custom={index + 3}
              >
                <div className="bg-white rounded-full p-3 shadow-lg h-full w-full flex items-center justify-center">
                  <Image
                    src={tech.icon}
                    alt={tech.alt}
                    width={parseInt(tech.size) - 24}
                    height={parseInt(tech.size) - 24}
                    className="object-contain"
                  />
                </div>
              </motion.div>
            ))}
          </div>

          {/* Mobile View - Icons in a grid */}
          <div className="grid grid-cols-3 gap-6 lg:hidden mb-10">
            {[...leftIcons, ...rightIcons].slice(0, 9).map((tech, index) => (
              <motion.div
                key={`mobile-${tech.alt}`}
                className="flex justify-center"
                variants={floatingAnimation}
                initial="initial"
                animate="animate"
                custom={index}
              >
                <div className="bg-white rounded-full p-3 shadow-lg w-16 h-16 flex items-center justify-center">
                  <Image src={tech.icon} alt={tech.alt} width={40} height={40} className="object-contain" />
                </div>
              </motion.div>
            ))}
          </div>

          {/* Central Content */}
          <div className="text-center relative z-20 max-w-xl mx-auto">
            <p className="text-[var(--Blue-Color)] font-medium mb-2">Technologies we work on</p>

            <h3 className="text-[32px] leading-[42px] md:text-3xl lg:text-3xl font-bold text-white mb-6">
              Our Development Stack
            </h3>
            <div className="flex justify-center">
              <Link
                href="#"
                className="bg-[var(--Blue-Color)] text-white font-medium py-3 px-6 rounded-md hover:bg-blue-600 transition-colors duration-300 inline-flex items-center"
              >
                View all Development Stack
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
