"use client";
import React from "react";

interface CtaBlockProps {
  html: string;
}

const CtaBlock = ({ html }: CtaBlockProps) => {
  if (!html) return null;

  return (
    <div
      className="my-12 rounded-xl bg-[#F8FAFF] p-6"
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
};

export default CtaBlock;
