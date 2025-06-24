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
    <section className="py-20 bg-[#EDF3FF]">
      <div className="max-w-7xl mx-auto px-4">
        <Swiper
          modules={[Autoplay, Pagination]}
          slidesPerView={1}
          spaceBetween={24}
          pagination={{ clickable: true }}
          autoplay={{ delay: 3500, disableOnInteraction: false }}
          loop={true}
          speed={800}
          breakpoints={{
            480: {
              slidesPerView: 1.2,
              spaceBetween: 20,
            },
            640: {
              slidesPerView: 2,
              spaceBetween: 24,
            },
            768: {
              slidesPerView: 2.5,
              spaceBetween: 24,
            },
            1024: {
              slidesPerView: 4,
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
              <Link
                href={`/services/${service.slug}`}
                className="relative block overflow-hidden p-6 md:p-8 text-white rounded-[20px] shadow-lg min-h-[380px] box-gradient group transition-all duration-300 hover:shadow-2xl"
              >
                <h3 className="text-[22px] md:text-[24px] leading-[30px] font-bold mb-3">{service.title}</h3>
                <p className="text-[var(--Gray-Color)] text-sm md:text-base leading-6 line-clamp-4">
                  {service.shortDescription}
                </p>

                <LearnMore
                  href={`/services/${service.slug}`}
                  value="Learn more"
                  className="mt-6"
                  borderClassName="bg-[var(--Blue-Color)]"
                  showLink={false}
                />

                <div className="absolute bottom-6 right-6">
                  <Image
                    src={service.coverImage}
                    alt={service.title}
                    width={200}
                    height={120}
                    className="w-[200px] h-[120px] object-contain group-hover:scale-110 transition-transform duration-300"
                  />
                </div>
              </Link>
            </SwiperSlide>
          ))}
        </Swiper>

        {/* Pagination styling */}
        <style jsx global>{`
        .swiper-pagination {
    margin-top: 40px; /* 👈 Moves bullets lower */
    position: relative !important;
  }
          .swiper-pagination-bullet {
            width: 12px;
            height: 12px;
            background: #c7d2fe;
            opacity: 1;
            margin: 10px 4px !important;
            border-radius: 9999px;
            transition: background 0.3s ease;
          }
          .swiper-pagination-bullet-active {
            background: var(--Blue-Color);
            transform: scale(1.25);
          }
        `}</style>
      </div>
    </section>
  );
}
