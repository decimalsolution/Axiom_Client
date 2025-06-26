"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
import Image from "next/image";
import Link from "next/link";
import LearnMore from "../ui/Learn More/LearnMore";
import "swiper/css";
import "swiper/css/pagination";

interface Service {
  title: string;
  shortDescription: string;
  slug: string;
  coverImage: string;
}

export default function ServicesSlider({ services }: { services: Service[] }) {
  return (
    <section className="py-8 sm:py-12 md:py-20 bg-[#EDF3FF]">
      <div className="max-w-7xl mx-auto px-4">
        <Swiper
          modules={[Autoplay, Pagination]}
          slidesPerView={1}
          spaceBetween={16}
          pagination={{ clickable: true }}
          autoplay={{ delay: 1500, disableOnInteraction: false }}
          loop={true}
          speed={800}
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
          .swiper-pagination {
            margin-top: 24px;
            position: relative !important;
          }
          .swiper-pagination-bullet {
            width: 10px;
            height: 10px;
            background: #c7d2fe;
            opacity: 1;
            margin: 8px 3px !important;
            border-radius: 9999px;
            transition: background 0.3s ease;
          }
          .swiper-pagination-bullet-active {
            background: var(--Blue-Color);
            transform: scale(1.25);
          }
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
