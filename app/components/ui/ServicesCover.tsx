import React from "react";
import Image from "next/image";
import Button from "./Button/Button";

interface CoverProps {
  coverImage: string;
  title: string;
  subTitle: string;
  // description: string;
  shortDescription: string;
}

const ServicesCover: React.FC<CoverProps> = ({ coverImage, title, subTitle, shortDescription }) => {
  const imageSrc =
    coverImage && (coverImage.startsWith("/") || coverImage.startsWith("http")) ? coverImage : "/about/cover.png";

  return (
    <div className="relative min-h-screen md:min-h-[650p]">
      {/* Background Image */}
      <div>
        <Image
          src={imageSrc}
          alt={subTitle}
          width={1920}
          height={650}
          className="min-h-screen max-h-[650px] w-full object-fill"
        />
      </div>
      {/* Content */}
      <div className="absolute top-0 left-0 w-full h-full flex flex-col justify-center items-start text-white px-10 md:px-20">
        <h1 className="text-base font-medium text-center uppercase text-[var(--Blue-Color)]">{title}</h1>
        <p className="text-start text-2xl md:text-4xl lg:text-6xl leading-[40px] lg:leading-[72px] font-semibold max-w-[884px] mt-[10px] mb-[20px]">
          {subTitle}
        </p>
        <p className="text-start text-lg md:text-xl md:leading-[32px] max-w-2xl">{shortDescription}</p>
        <div className="mt-6">
          <Button href="/contact#contact" value="Book a Call" />
        </div>
      </div>
    </div>
  );
};

export default ServicesCover;
