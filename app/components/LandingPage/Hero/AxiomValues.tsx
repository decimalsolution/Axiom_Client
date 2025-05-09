"use client";
import Image from "next/image";
import Ring from "@/public/LandingPage/values/Ring.png";
import Axiom_Vision from "@/public/LandingPage/values/axiom-vision.png";
import Axiom_Mission from "@/public/LandingPage/values/axiom-mission.png";
import Mission from "@/public/LandingPage/values/Mission.png";
import Vision from "@/public/LandingPage/values/Vision.png";
import { motion } from "framer-motion";
import { useState, useEffect } from "react";

export default function AxiomValues() {
  const [isclient, setisclient] = useState(false);

  useEffect(() => {
    setisclient(true);
  }, []);

  return (
    <section
      className={`bg-[#EDF1FA] pt-[60px] pb-[80px] lg:pt-[100px] lg:pb-[140px] `}
    >
      <div className="container mx-auto px-4  relative md:px-[50px] lg:px-0  ">
        <h2 className="text-[var(--Blue-Color)] text-lg font-semibold tracking-wide uppercase text-center mb-4">
          AXIOM&apos;S VALUES
        </h2>
        <p className="text-[32px] md:text-3xl lg:text-[44px] leading-[42px] lg:leading-[48px]  text-center mb-4 max-w-4xl mx-auto text-black">
          <strong>
            {" "}
            Software That Works, <br /> Partnership That Last{" "}
          </strong>
        </p>
        {/* <h3 className="text-3xl sm:text-[44px] sm:leading-[60px] font-semibold text-center mb-4 max-w-4xl mx-auto text-black">Delivering Custom Software Solutions for Enhanced Efficiency, Innovation, and Growth.</h3> */}
        <p className="text-[#454545] text-[18px] leading-[30px] font-normal text-center mb-12 max-w-4xl mx-auto text-lg">
          We develop and deliver bespoke software solutions that optimize
          workflows, foster innovation, and support long-term growth, backed by
          deep technical expertise, strategic insight, and a commitment to
          client success
        </p>
        {/* <p className="text-gray-600 text-center mb-12 max-w-4xl mx-auto text-lg leading-[30px]">At the core of our mission is an unwavering commitment to excellence, integrity, and
collaboration. We uphold the highest standards in every endeavor, cultivating a culture rooted in
trust and innovation. Our relentless focus on customer satisfaction empowers us to deliver transformative solutions, while our dedication to teamwork ensures seamless collaboration
within our organization and with our valued clients.</p> */}

        {/* Card Box */}
        <div className="flex flex-col lg:flex-row items-center justify-between gap-8 overflow-hidden">
          {/* Left Card */}
          <motion.div
            initial={{ x: -100, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.8, ease: "easeInOut", delay: 0.2 }}
            // viewport={{ once: true }}
            className="group p-9 w-full max-w-[460px] min-h-[350px] text-white relative overflow-hidden rounded-3xl"
          >
            <div className="absolute inset-0">
              <Image
                src={Vision}
                alt="Vision transformation"
                fill
                sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                className="object-cover transition-all duration-500 ease-in-out group-hover:blur-sm rounded-3xl group-hover:scale-105"
                // priority
              />
              {/* Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-b from-black/0 via-black/20 to-black/60" />
            </div>

            {/* Foreground Content */}
            <div className="relative z-10 h-full">
              <div className="lg:hidden">
                <Image
                  src={Axiom_Vision}
                  alt="axiom vision"
                  width={150}
                  height={40}
                  className="mb-4"
                />
              </div>
              <h3 className="text-4xl font-bold mt-[89px] translate-y-32 group-hover:translate-y-0 transition duration-300">
                Axiom&apos;s Vision
              </h3>
              <p className="font-semibold text-[20px] leading-[34px] mt-5 translate-y-32 group-hover:translate-y-0 transition duration-300">
                To redefine technology partnerships
              </p>
              <p className="text-[#E7E7E7] text-[18px] leading-[30px] mt-[18px] translate-y-32 opacity-0 group-hover:opacity-100 group-hover:translate-y-0 transition duration-300">
                By delivering hyper-personalized, holistic solutions that
                transform challenges into scalable growth, one business at a
                time.
              </p>
            </div>
          </motion.div>

          {/* Center Rotating Arrows + Logo */}
          <div className="relative w-full max-w-lg mx-auto">
            <div className="relative mx-auto">
              {/* Outer Rotating Ring */}
              <Image
                src={Ring}
                width={300}
                height={300}
                className="rotate-90 lg:rotate-0 duration-300 mx-auto"
                style={{ width: "auto", height: "auto" }}
                alt=""
              />

              {/* Inner Circular Mask + Zoomed Video */}
              <div className="absolute top-1/2 left-1/2 w-[150px] h-[150px] rounded-full overflow-hidden -translate-x-1/2 -translate-y-1/2">
                {isclient ? (
                  <>
                    <video
                      src="/Axiom Animated Logo.mp4"
                      autoPlay
                      loop
                      muted
                      playsInline
                      className="w-full h-full object-cover"
                      style={{ transform: "scale(2)" }} // zoom only inside the circle
                    />
                  </>
                ) : (
                  <div>loading... </div>
                )}
              </div>
            </div>
          </div>

          {/* Right Card */}
          <motion.div
            initial={{ x: 100, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.8, ease: "easeInOut", delay: 0.2 }}
            // viewport={{ once: true }}
            className="group p-9 w-full max-w-[460px] min-h-[350px] text-white relative overflow-hidden rounded-3xl"
          >
            {/* Background Image and Gradient */}
            <div className="absolute inset-0">
              <Image
                src={Mission}
                alt="Mission transformation"
                fill
                sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                className="object-cover transition-all duration-500 ease-in-out group-hover:blur-sm rounded-3xl group-hover:scale-105"
                // priority
              />
              {/* Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-b from-black/0 via-black/20 to-black/60" />
            </div>

            {/* Foreground Content */}
            <div className="relative z-10 h-full">
              {/* Headline */}
              <div className="lg:hidden">
                <Image
                  src={Axiom_Mission}
                  alt="axiom mission"
                  width={150}
                  height={40}
                  className="mb-4"
                />
              </div>

              <h3 className="text-4xl font-bold mt-[89px] translate-y-32 group-hover:translate-y-0 transition duration-300">
                Axiom&apos;s Mission
              </h3>

              {/* Subheading */}
              <p className="font-semibold text-[22px] leading-[34px] mt-5 mb-10 translate-y-32 group-hover:translate-y-0 transition duration-300">
                Client-first. Solution-obsessed.
              </p>

              {/* Description */}
              <p className="text-[#E7E7E7] text-[18px] leading-[30px] mt-[18px] translate-y-32 opacity-0 group-hover:opacity-100 group-hover:translate-y-0 transition duration-300">
                We listen deeply to engineer systems that align with your goals,
                not ours.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
