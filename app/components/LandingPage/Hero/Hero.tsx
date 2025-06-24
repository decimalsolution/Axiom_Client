"use client";
import React from "react";
import Link from "next/link";
import Image from "next/image";
import scroll from "@/public/Hero/scroll.png";
import Button from "../../ui/Button/Button";
import { motion } from "framer-motion";

const Hero = () => {
  return (
    <>
      <section className="relative min-h-[650px] h-svh flex items-center justify-start pl-4 sm:pl-6 md:pl-20 overflow-hidden">
        {/* Particle effect background */}
        <div className="absolute top-0 left-0 w-full h-full">
          <video
            src="/Hero/Axiom-Video.mp4"
            loop
            autoPlay
            muted
            playsInline
            preload="auto"
            className="w-full h-full object-cover will-change-transform"
            style={{ objectFit: "cover", transform: "translateZ(0)" }}
          />
        </div>
        <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-b from-black to-transparent opacity-85"></div>
        {/* Content */}
        <div className="relative z-10 mt-44 text-left px-4 sm:px-6 md:px-10 pb-28 lg:pb-32">
          <motion.h1
            initial={{ y: 0, opacity: 1 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6, ease: "easeInOut" }}
            className="text-4xl sm:text-5xl md:text-6xl lg:text-[66px] xl:text-[72px] 2xl:text-[80px] leading-tight sm:leading-snug md:leading-[72px] lg:leading-[92px] font-extrabold text-white mb-10"
          >
            AI For Every Team{' '}
            <br className="md:inline-block hidden" />
            Every Task, Every Day!
          </motion.h1>

          <motion.p
            initial={{ y: 100, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, ease: "easeInOut", delay: 0.2 }}
            className="md:text-[22px] leading-[36px] text-white max-w-3xl mb-10 px-0"
          >
            Don't just automate, outpace. We build intelligent AI solutions and seamless integrations that propel SMEs and enterprises forward.
            From streamlining operations to cutting manual workload, AXIOM Sol helps you solve real problems with real AI.
            Smarter workflows, faster decisions, and better user experiences; our AI models are designed to match how your business actually works.

          </motion.p>

          <motion.div
            initial={{ y: 100, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ duration: 1, ease: "easeInOut", delay: 0.4 }}
          >
            <Button href="/contact#calendly" className="font-extrabold" value="Let's Talk" />
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-1 left-1/2 transform -translate-x-1/2 text-white text-center hidden lg:inline-block">
          <p className="text-sm mb-5">Scroll to Explore</p>
          <Link href="#About">
            <Image
              src={scroll}
              width={72}
              height={72}
              alt="Axiom Logo"
              className="mx-auto animate-slowBounce"
              style={{ width: "auto", height: "auto" }}
              priority
            />
          </Link>
        </div>
      </section>
    </>
  );
};

export default Hero;
