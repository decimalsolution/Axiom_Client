"use client";
import { useEffect, useState } from "react";

interface HTMLSectionProps {
  slug: string;
  className?: string;
}

const HTMLSection: React.FC<HTMLSectionProps> = ({ slug, className }) => {
  const [htmlContent, setHtmlContent] = useState<string>("");

  useEffect(() => {
    async function fetchHTML() {
      try {
        const response = await fetch(`/api/v1/web/html-section/${slug}`);
        if (!response.ok) throw new Error("Failed to fetch HTML content");
        const data = await response.json();
        setHtmlContent(data?.data?.content || "");
      } catch (error) {
        console.error("Error loading HTML section:", error);
      }
    }

    fetchHTML();
  }, [slug]);

  if (!htmlContent) return null;

  return (
    <div
      className={className}
      dangerouslySetInnerHTML={{ __html: htmlContent }}
    />
  );
};

export default HTMLSection;
