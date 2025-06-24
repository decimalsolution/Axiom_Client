"use client";
import Link from "next/link";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";

export default function StatsSection() {
  interface Stat {
    name: string;
    percentage: number;
    color: string;
  }

  const stats: Stat[] = [
    { name: "Generative AI Development", percentage: 87, color: "#3B82F6" }, // blue-500
    { name: "RPA With AI Enhancement", percentage: 91, color: "#2563EB" }, // blue-600
    { name: "AI Workflow Automation", percentage: 90, color: "#1D4ED8" }, // blue-700
    { name: "AI Model Integration & Deployment", percentage: 89, color: "#1E40AF" }, // blue-800
    { name: "Custom Software Development with AI", percentage: 95, color: "#1E3A8A" }, // blue-900
  ];

  const ref = useRef(null);
  const isInView = useInView(ref, {
    once: false,
    margin: "0px 0px -200px 0px",
  });

  // New circular progress animation
  const circleVariants = {
    hidden: { pathLength: 0, opacity: 0 },
    visible: (i: number) => ({
      pathLength: stats[i].percentage / 100,
      opacity: 1,
      transition: {
        pathLength: {
          delay: i * 0.2,
          type: "spring",
          duration: 1.5,
          bounce: 0,
        },
        opacity: {
          delay: i * 0.2,
          duration: 0.5,
        },
      },
    }),
  };

  return (
    // <div className="container mx-auto px-4 relative md:px-[50px] lg:px-0">
    <section className="py-16  lg:py-24  sm:px-6 ">
      <div className="grid lg:grid-cols-2 gap-12 items-start mt-12ref={ref}">
        {/* Circular Progress Charts */}
        <div ref={ref} className="bg-blue-50/50 p-8 rounded-3xl">
          <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
            {stats.map((stat, index) => (
              <div key={stat.name} className="flex flex-col items-center justify-center text-center">
                <div className="relative w-32 h-32">
                  {/* Background Circle */}
                  <svg className="w-full h-full" viewBox="0 0 100 100">
                    <circle cx="50" cy="50" r="45" fill="none" stroke="#e5e7eb" strokeWidth="8" />
                    {/* Animated Progress Circle */}
                    <motion.circle
                      cx="50"
                      cy="50"
                      r="45"
                      fill="none"
                      stroke={stat.color}
                      strokeWidth="8"
                      strokeLinecap="round"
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
                  className="mt-3 font-bold text-lg text-gray-900"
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

        <div className="flex flex-col justify-start px-3 items-start md:justify-normal lg:justify-normal xl:justify-normal lg:items-start xl:items-start md:text-start lg:text-start xl:text-start lg:space-y-6 md:px-5">
          <h2 className="text-[32px] leading-[42px] md:text-3xl lg:text-4xl font-bold text-gray-900 mb-4 md:pr-5 lg:text-start">
            With AXIOM Nothing You Can’t Automate
          </h2>
          <p className="text-gray-600 text-[18px] leading-[30px] pb-10 lg:pb-4 lg:text-start">
            {/* Axiom offers exceptional services backed by proven expertise: Digital Solutions (87%), Web & App Development
            (91%), DevOps (90%), Cybersecurity (89%), and Business Process Outsourcing (95%). We simplify complexities
            and empower growth at every step. */}
            We build AI automation and Agentic AI systems that work for you, designed to solve, scale, and simplify your everyday operations. From workflows to decisions, we automate what slows you down. With AXIOM consultants, your team can leave the repetitive work behind and focus on what truly matters.
            <br />

            No matter if it's lead handling, financial reporting, sorting data, or sending updates, our AI solution can handle it seamlessly. You’ll see fewer mistakes, faster results, and time back in your day.
            <br />
            And when you’re ready to grow, your automation is ready too!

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
              Get Your Agentic AI Now
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
