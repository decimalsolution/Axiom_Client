"use client";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import Image from "next/image";
import Link from "next/link";
import LearnMore from "../ui/Learn More/LearnMore";
import "swiper/css";
import "swiper/css/pagination";
import { useRef } from "react";
import { Navigation } from "swiper/modules";
import { ArrowLeft, ArrowRight } from "lucide-react";


interface Service {
  title: string;
  shortDescription: string;
  slug: string;
  coverImage: string;
} 


export default function ServicesSlider({ services }: { services: Service[] }) {
  const prevRef = useRef<HTMLButtonElement>(null);
  const nextRef = useRef<HTMLButtonElement>(null);

  return (
    <section className="py-8 sm:py-12 md:py-20">
      <div className="max-w-7xl mx-auto px-4 relative">
        {/* Navigation Arrows */}
        <button
          ref={prevRef}
          className="absolute z-10 left-0 top-1/2 -translate-y-1/2 bg-white shadow rounded-full w-10 h-10 flex items-center justify-center hover:bg-gray-100 transition"
          aria-label="Previous"
        >


           <ArrowLeft className="w-5 h-5 text-gray-800" />


        </button>
        <button
          ref={nextRef}
          className="absolute z-10 right-0 top-1/2 -translate-y-1/2 bg-white shadow rounded-full w-10 h-10 flex items-center justify-center hover:bg-gray-100 transition"
          aria-label="Next"
        >
           <ArrowRight className="w-5 h-5 text-gray-800" />

        </button>

        <Swiper
          modules={[Autoplay, Navigation]}
          slidesPerView={1}
          spaceBetween={16}
          pagination={{ clickable: true }}
          autoplay={{ delay: 1500, disableOnInteraction: false }}
          loop={true}
          speed={800}
          navigation={{
            prevEl: prevRef.current,
            nextEl: nextRef.current,
          }}
          onInit={(swiper) => {
            // @ts-ignore
            swiper.params.navigation.prevEl = prevRef.current;
            // @ts-ignore
            swiper.params.navigation.nextEl = nextRef.current;
            swiper.navigation.init();
            swiper.navigation.update();
          }}
          breakpoints={{
            480: {
              slidesPerView: 1,
              spaceBetween: 20,
            },
            640: {
              slidesPerView: 2,
              spaceBetween: 20,
            },
            768: {
              slidesPerView: 2,
              spaceBetween: 24,
            },
            1024: {
              slidesPerView: 3,
              spaceBetween: 30,
            },
            1280: {
              slidesPerView: 4,
              spaceBetween: 30,
            },
          }}
        >
          {services.map((service, index) => (
            <SwiperSlide key={index}>
              <div className="group perspective h-[380px]">
                <div className="card-inner relative w-full h-full rounded-2xl shadow-md">
                  {/* Front */}
                  <div className="card-front absolute inset-0 bg-white box-gradient p-6 rounded-2xl text-white">
                    <h3 className="text-xl font-bold mb-2">{service.title}</h3>
                    <p className="text-sm text-[var(--Gray-Color)] line-clamp-4">
                      {service.shortDescription}
                    </p>
                    <LearnMore
                      href={`/services/${service.slug}`}
                      value="Learn more"
                      className="mt-4"
                      borderClassName="bg-[var(--Blue-Color)]"
                      showLink={false}
                    />
                    <div className="absolute bottom-4 right-4">
                      <Image
                        src={service.coverImage}
                        alt={service.title}
                        width={140}
                        height={80}
                        className="object-contain w-[120px] group-hover:scale-110 transition-transform duration-300"
                      />
                    </div>
                  </div>

                  {/* Back */}
                  <div className="card-back absolute inset-0 bg-white box-gradient p-6 rounded-2xl text-white">
                    <h3 className="text-xl font-bold mb-2">{service.title}</h3>
                    <p className="text-sm text-[var(--Gray-Color)] line-clamp-4">
                      {service.shortDescription}
                    </p>
                    <LearnMore
                      href={`/services/${service.slug}`}
                      value="Learn more"
                      className="mt-4"
                      borderClassName="bg-[var(--Blue-Color)]"
                      showLink={false}
                    />
                    <div className="absolute bottom-4 right-4">
                      <Image
                        src={service.coverImage}
                        alt={service.title}
                        width={140}
                        height={80}
                        className="object-contain w-[120px] group-hover:scale-110 transition-transform duration-300"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>

        <style jsx global>{`
          .perspective {
            perspective: 1000px;
          }

          .card-inner {
            transform-style: preserve-3d;
            transition: transform 0.7s;
          }

          .group:hover .card-inner {
            transform: rotateY(180deg);
          }

          .card-front,
          .card-back {
            backface-visibility: hidden;
          }

          .card-back {
            transform: rotateY(180deg);
          }
        `}</style>
      </div>
    </section>
  );
}
