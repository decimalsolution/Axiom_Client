"use client";
import React from "react";
import { motion } from "framer-motion";
// import { AnimatedTooltip } from "@/components/ui/animated-tooltip";
import Image from "next/image";
// import image1 from "../../../public/image3.png";
// import image2 from "../../../public/image2.png";
// import image3 from "../../../public/image1.png";
// import bulb from "../../../public/bulb.png";
import CompanyStats from "./CompanyStats";

// const people = [
//   // {
//   //   id: 1,
//   //   name: "Sal Mahmood",
//   //   designation: "",
//   //   image: image1,
//   // },
//   // {
//   //   id: 2,
//   //   name: "Ammara Chaudhry",
//   //   designation: "",
//   //   image: image2,
//   // },
//   {
//     id: 3,
//     name: "Akmal Ahmed",
//     designation: "",
//     image: image3,
//   },
// ];

const About = () => {
  return (
    <section id="About" className=" flex items-center py-[60px] xl:py-[120px]">
      <div className="container mx-auto px-4 relative md:px-[50px] lg:px-0">
       

        <h2 className="bg-red text-[26px] leading-[38px] md:text-3xl lg:text-[44px] lg:leading-[58px] font-medium text-center">
          Your Work, Your Way, Smarter with AXIOM!
        </h2>

        {/* Picture + Stats */}
        {/* flex flex-col lg:flex-row items-center justify-center mt-12 gap-5 */}

        <div className="lg:flex gap-x-5 space-y-5 lg:space-y-0 mt-16 overflow-hidden">
          {/* Left side: Image */}
          <motion.div
            initial={{ x: -100, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.8, ease: "easeInOut" }}
            // viewport={{ once: true }}
            className="relative lg:w-[60%] group overflow-hidden rounded-3xl"
          >
            {/* <img
              src="/Hero/about.png"
              alt="Tech Image"
              className=" w-full h-auto overflow-hidden  transition-transform duration-500 ease-in-out group-hover:scale-110 origin-center"
            /> */}

            <Image
              src="/Hero/about.png"
              alt="Tech Image"
              width={828} // Adjust as needed
              height={479} // Adjust as needed
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 75vw, 50vw"
              className="w-full h-auto overflow-hidden transition-transform duration-500 ease-in-out group-hover:scale-110 origin-center"
            />

            <div className="absolute bottom-4 left-4 w-full max-w-xs sm:max-w-sm lg:max-w-md bg-white/80 border border-gray-300 backdrop-blur-sm p-4 sm:p-6 rounded-2xl shadow-lg text-black">
              <h3 className="text-base sm:text-lg lg:text-xl font-semibold flex items-center gap-2">
                <span className="w-3 h-3 bg-blue-600 rounded-full"></span>
                If It Repeats, AXIOM Can Automate It
              </h3>
              {/* <p className="mt-2 text-xs sm:text-sm lg:text-base">
                We leverage firsthand, insider experience <br /> for efficient,
                effective growth.
              </p> */}

              <p className="mt-2 text-xs sm:text-sm lg:text-base">
                AXIOM consults with confidence and is trusted by growing teams to eliminate repetitive work and improve operational focus every day.
              </p>
            </div>
          </motion.div>

          {/* Right side: Stats */}
          <CompanyStats />
        </div>
      </div>
    </section>
  );
};

export default About;
