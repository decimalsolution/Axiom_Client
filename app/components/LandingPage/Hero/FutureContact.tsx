"use client";
import Button from "@/app/components/ui/Button/Button";
import { useState, useEffect } from "react";
// import Head from "next/head";

export default function HeroSection() {
  const [isclient, setisclient] = useState(false);

  useEffect(() => {
    setisclient(true);
  }, []);
  return (
    <>
      {/* <Head>
        <link
          rel="preload"
          href="/LandingPage/FutureContact.mp4"
          as="video"
          type="video/mp4"
        />
      </Head> */}

      <section className="relative  h-[60svh] md:h-[80svh] w-full overflow-hidden">
        {/* Background Image with Overlay */}
        <div className="absolute   inset-0">
          {isclient ? (
            <>
              <video
                src="/LandingPage/FutureContact.mp4"
                loop
                autoPlay
                muted
                playsInline
                preload="auto"
                className="w-full h-full object-cover"
              />
            </>
          ) : (
            <div>loading ...</div>
          )}

          <div className="absolute   inset-0 bg-black/50" />
        </div>

        {/* Content */}
        <div className="relative z-10  flex h-full flex-col items-center justify-center px-4 text-center">
          <h3 className="text-4xl p-3 font-semibold text-white sm:text-5xl md:text-7xl ">
            Get AI Working
            <br />
            In Your Business
          </h3>
          <p className="mx-auto max-w-2xl  md:text-lg text-white mt-[16px]">
            We&apos;re not just building software—we&apos;re shaping the future of industries through cutting-edge
            technology and innovative problem-solving
          </p>

          <Button href="/about" value="Automate Your Process Today!" className="my-5 " />
        </div>
      </section>
    </>
  );
}
