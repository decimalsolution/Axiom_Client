"use client";
import Image from "next/image";
import Link from "next/link";
import pic from "@/public/CTA/representation.png";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";

// Import tech icons - using PNG files from the provided paths
import reactIcon from "@/public/tech/react.png";
import angularIcon from "@/public/tech/angular.png";
import vueIcon from "@/public/tech/vue.png";
import jsIcon from "@/public/tech/js.png";
import sassIcon from "@/public/tech/sass.png";
import atlassianIcon from "@/public/tech/atlassian2.png";
import wordpressIcon from "@/public/tech/wordpress.png";
import laravelIcon from "@/public/tech/laravel.png";
import shopifyIcon from "@/public/tech/shopify.png";
import githubIcon from "@/public/tech/github.png";
import bootstrapIcon from "@/public/tech/bootstrap.png";
import joomlaIcon from "@/public/tech/joomla.png";

export default function AxiomCTASection() {
  interface Stat {
    name: string;
    percentage: number;
    color: string;
  }

  interface TechIcon {
    icon: any;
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
    { icon: laravelIcon, alt: "Laravel", position: { top: "32%", left: "8%" }, size: "64px" },
    { icon: jsIcon, alt: "JavaScript", position: { top: "50%", left: "15%" }, size: "64px" },
    { icon: vueIcon, alt: "Vue", position: { top: "68%", left: "12%" }, size: "64px" },
    { icon: bootstrapIcon, alt: "Bootstrap", position: { top: "85%", left: "22%" }, size: "60px" },
    { icon: atlassianIcon, alt: "Jira", position: { top: "50%", left: "25%" }, size: "60px" },
  ];

  // Right side icons
  const rightIcons: TechIcon[] = [
    { icon: wordpressIcon, alt: "WordPress", position: { top: "15%", right: "15%" }, size: "64px" },
    { icon: angularIcon, alt: "Angular", position: { top: "32%", right: "8%" }, size: "64px" },
    { icon: githubIcon, alt: "GitHub", position: { top: "50%", right: "15%" }, size: "64px" },
    { icon: sassIcon, alt: "Sass", position: { top: "68%", right: "12%" }, size: "64px" },
    { icon: shopifyIcon, alt: "Shopify", position: { top: "85%", right: "22%" }, size: "60px" },
    { icon: joomlaIcon, alt: "Joomla", position: { top: "50%", right: "25%" }, size: "60px" },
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
        opacity: { delay: i * 0.2, duration: 0.5 }
      }
    }),
    visible: (i: number) => ({
      pathLength: 1,
      opacity: 1,
      transition: {
        pathLength: { delay: i * 0.2, type: "spring", duration: 1.5, bounce: 0 },
        opacity: { delay: i * 0.2, duration: 0.5 }
      }
    })
  };

  return (
    <section className="py-16 lg:py-24 px-4 sm:px-6 lg:px-8">
      <div className="container px-4 mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Div */}
          <div
            className="flex flex-col justify-start items-start md:justify-normal lg:justify-normal xl:justify-normal
          lg:items-start xl:items-start md:text-start lg:text-start xl:text-start"
          >
            <h2
              className="text-[32px] leading-[42px] font-semibold md:text-3xl lg:text-4xl lg:font-bold text-gray-900 mb-4 md:pr-5
            lg:text-start"
            >
              Why AXIOM?
            </h2>
            <p className="text-[18px] leading-[30px] text-[#454545] mb-10 md:pr-7">
              Axiom doesn't just deliver code; we deliver confidence. Here's what makes us the right partner for your
              vision; <br />
              &#8594; <b> Transparent Pricing, </b> No Hidden Fees <br />
              &#8594; Ongoing Support, <b>Always Here </b> <br />
              &#8594; <b>Built to Scale </b> Effortlessly <br />
              &#8594; Direct <b>Client-Team Communication </b> <br />
            </p>
            <Link
              href="/contact#calendly"
              className="bg-blue-500 text-white font-semibold py-4 px-8 rounded-md hover:bg-black hover:text-white transition-colors duration-300"
            >
              Book a Call
            </Link>
          </div>
          {/* Right Div */}
          <div className="relative h-[400px] rounded-3xl overflow-hidden shadow-xl">
            <Image
              src={pic}
              alt="Axiom software dashboard"
              fill
              style={{ objectFit: "cover" }}
              sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
              className=" "
            />
          </div>
        </div>
      </div>

      {/* Tech Stack Section - Redesigned with Better Positioning */}
      <section className="py-12 mt-12 bg-white " ref={ref}>
        <h2 className="text-center text-[32px] leading-[42px] font-semibold md:text-3xl lg:text-4xl lg:font-bold text-gray-900 mb-4 md:pr-5">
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
              <p className="text-orange-500 font-medium mb-2">Technologies we work on</p>
              <h3 className="text-[32px] leading-[42px] md:text-3xl lg:text-3xl font-bold text-gray-900 mb-6">
                Our Development Stack
              </h3>
              <div className="flex justify-center">
                <Link
                  href="/tech-stack"
                  className="bg-blue-500 text-white font-medium py-3 px-6 rounded-md hover:bg-blue-600 transition-colors duration-300 inline-flex items-center"
                >
                  View all Development Stack
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats and Content Section - REPLACED WITH CIRCULAR PROGRESS */}
      <div className="grid lg:grid-cols-2 gap-12 items-start mt-12">
        {/* Circular Progress Charts */}
        <div className="bg-blue-50/50 p-8 rounded-3xl">
          <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
            {stats.map((stat, index) => (
              <div key={stat.name} className="flex flex-col items-center justify-center text-center">
                <div className="relative w-32 h-32">
                  {/* Background Circle */}
                  <svg className="w-full h-full" viewBox="0 0 100 100">
                    <circle
                      cx="50"
                      cy="50"
                      r="45"
                      fill="none"
                      stroke="#e5e7eb"
                      strokeWidth="8"
                    />
                    {/* Animated Progress Circle */}
                    <motion.circle
                      cx="50"
                      cy="50"
                      r="45"
                      fill="none"
                      stroke={stat.color}
                      strokeWidth="8"
                      strokeLinecap="round"
                      strokeDasharray="283"
                      strokeDashoffset="0"
                      transform="rotate(-90 50 50)"
                      custom={index}
                      variants={circleVariants}
                      initial="hidden"
                      animate={isInView ? "visible" : "hidden"}
                      style={{
                        pathLength: stat.percentage / 100,
                        opacity: 1,
                      }}
                    />
                  </svg>
                  {/* Percentage Text */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <motion.span
                      className="text-2xl font-bold text-gray-800"
                      initial={{ opacity: 0, scale: 0.5 }}
                      animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.5 }}
                      transition={{ delay: index * 0.2 + 0.5, duration: 0.5 }}
                    >
                      {stat.percentage}%
                    </motion.span>
                  </div>
                </div>
                <motion.p
                  className="mt-3 font-medium text-gray-900"
                  initial={{ opacity: 0, y: 10 }}
                  animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
                  transition={{ delay: index * 0.2 + 0.7, duration: 0.5 }}
                >
                  {stat.name}
                </motion.p>
              </div>
            ))}
          </div>
        </div>

        <div
          className="flex flex-col justify-start items-start md:justify-normal lg:justify-normal xl:justify-normal
lg:items-start xl:items-start md:text-start lg:text-start xl:text-start lg:space-y-6 md:px-5"
        >
          <h2 className="text-[32px] leading-[42px] md:text-3xl lg:text-4xl font-bold text-gray-900 mb-4 md:pr-5 lg:text-start">
            Axiom: Excellence Across Every Solution
          </h2>
          <p className="text-gray-600 text-[18px] leading-[30px] pb-10 lg:pb-4 lg:text-start">
            Axiom offers exceptional services backed by proven expertise: Digital Solutions (87%), Web & App Development
            (91%), DevOps (90%), Cybersecurity (89%), and Business Process Outsourcing (95%). We simplify complexities
            and empower growth at every step.
          </p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ delay: 0.5, duration: 0.7 }}
          >
            <Link
              href="/services"
              className="bg-transparent border-2 border-blue-500 text-blue-500 hover:bg-blue-500 hover:text-white font-medium transition-all duration-300 py-3 px-6 rounded-md inline-flex items-center"
            >
              Explore Our Services
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

