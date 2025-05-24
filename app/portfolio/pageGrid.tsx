"use client";

import { useState, useRef } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";

interface Category {
  title: string;
}
interface Projects {
  title: string;
  link: string;
  description: string;
  shortDescription: string;
  category: Category;
  coverImage: string;
}

export default function ProjectGrid({ projects }: { projects: Projects[] }) {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [zoomLevel, setZoomLevel] = useState(1);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const [startPos, setStartPos] = useState({ x: 0, y: 0 });
  const imageRef = useRef<HTMLDivElement>(null);

  const categories = ["All", ...Array.from(new Set(projects.map((p) => p.category?.title)))];
  const filtered =
    selectedCategory === "All" ? projects : projects.filter((p) => p.category?.title === selectedCategory);

  const handleCategoryClick = (category: string) => setSelectedCategory(category);

  const handleZoomIn = () => {
    setZoomLevel((prev) => Math.min(prev + 0.5, 3));
  };

  const handleZoomOut = () => {
    setZoomLevel((prev) => Math.max(prev - 0.5, 1));
  };

  const handleResetZoom = () => {
    setZoomLevel(1);
    setPosition({ x: 0, y: 0 });
  };

  const handleMouseDown = (e: React.MouseEvent) => {
    if (zoomLevel > 1) {
      setIsDragging(true);
      setStartPos({ x: e.clientX - position.x, y: e.clientY - position.y });
    }
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging) return;

    const x = e.clientX - startPos.x;
    const y = e.clientY - startPos.y;
    setPosition({ x, y });
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  const handleWheel = (e: React.WheelEvent) => {
    if (e.ctrlKey) {
      e.preventDefault();
      const delta = e.deltaY > 0 ? -0.1 : 0.1;
      setZoomLevel((prev) => Math.min(Math.max(prev + delta, 1), 3));
    }
  };

  const openModal = (index: number) => {
    setActiveIndex(index);
    setIsModalOpen(true);
    setZoomLevel(1);
    setPosition({ x: 0, y: 0 });
  };

  return (
    <>
      {/* Category Filter */}
      <div className="flex justify-center space-x-6 mb-8 flex-wrap">
        {categories.map((category) => (
          <button
            key={category}
            className={`px-3 py-1 text-sm sm:text-base font-semibold transition-colors duration-300
              ${selectedCategory === category ? "bg-blue-700 text-white" : "bg-gray-200 text-black"}
              hover:bg-blue-500 hover:text-white rounded mb-2`}
            onClick={() => handleCategoryClick(category)}
          >
            {category}
          </button>
        ))}
      </div>

      {/* Project Cards */}
      {filtered.length === 0 ? (
        <p>No projects found for this category.</p>
      ) : (
        <div className="columns-1 sm:columns-2 md:columns-3 lg:columns-4 gap-6 space-y-6">
          <AnimatePresence>
            {filtered.map((project, index) => (
              <motion.section
                key={project.title + index}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                className="mb-12 break-inside-avoid"
              >
                <div
                  onClick={() => openModal(index)}
                  className="group relative overflow-hidden border-4 border-blue-600 shadow-lg hover:shadow-xl transition cursor-pointer"
                >
                  <Image
                    src={project.coverImage}
                    alt={project.title}
                    width={400}
                    height={300}
                    className="object-cover transform transition-transform duration-1000 ease-in-out group-hover:-translate-y-48 group-hover:opacity-50"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  />
                  <div className="absolute inset-0 flex items-center justify-center bg-black/45 opacity-0 group-hover:opacity-75 transition-opacity duration-500">
                    <h3 className="text-xl md:text-2xl font-bold text-white text-center px-4">{project.title}</h3>
                  </div>
                </div>
              </motion.section>
            ))}
          </AnimatePresence>
        </div>
      )}

      {/* Modal View */}
      {isModalOpen && activeIndex !== null && (
        <div
          className="fixed inset-0 bg-black bg-opacity-90 flex items-center justify-center z-50"
          onMouseUp={handleMouseUp}
          onMouseLeave={handleMouseUp}
        >
          {/* Close Button */}
          <button
            className="absolute top-4 right-4 text-white text-3xl z-50 bg-black/50 rounded-full w-10 h-10 flex items-center justify-center"
            onClick={() => setIsModalOpen(false)}
          >
            &times;
          </button>

          {/* Zoom Controls */}
          <div className="absolute top-4 left-4 flex space-x-2 z-50">
            <button
              className="bg-black/50 text-white rounded-full w-10 h-10 flex items-center justify-center"
              onClick={handleZoomIn}
              disabled={zoomLevel >= 3}
            >
              +
            </button>
            <button
              className="bg-black/50 text-white rounded-full w-10 h-10 flex items-center justify-center"
              onClick={handleZoomOut}
              disabled={zoomLevel <= 1}
            >
              -
            </button>
            <button
              className="bg-black/50 text-white rounded-full px-3 h-10 flex items-center justify-center text-sm"
              onClick={handleResetZoom}
              disabled={zoomLevel === 1}
            >
              Reset
            </button>
          </div>

          {/* Left Arrow */}
          <button
            className="absolute left-4 text-white text-4xl px-2 z-50 bg-black/50 rounded-full w-10 h-10 flex items-center justify-center"
            onClick={() => {
              setActiveIndex((prev) => (prev! > 0 ? prev! - 1 : prev));
              setZoomLevel(1);
              setPosition({ x: 0, y: 0 });
            }}
            disabled={activeIndex === 0}
          >
            &#8592;
          </button>

          {/* Main Content Area */}
          <div className="flex w-[90vw] h-[80vh] gap-6">
            {/* Image Area */}
            {/* Image Area */}
            <div className="w-1/2 h-full flex items-center justify-center overflow-auto">
              <div
                className="relative flex items-start justify-center"
                onMouseDown={handleMouseDown}
                onMouseMove={handleMouseMove}
                onWheel={handleWheel}
                ref={imageRef}
                style={{ cursor: zoomLevel > 1 ? (isDragging ? "grabbing" : "grab") : "default" }}
              >
                <div
                  style={{
                    transform: `scale(${zoomLevel}) translate(${position.x}px, ${position.y}px)`,
                    transition: isDragging ? "none" : "transform 0.2s ease",
                  }}
                >
                  <Image
                    src={filtered[activeIndex].coverImage}
                    alt={filtered[activeIndex].title}
                    width={1000}
                    height={800}
                    className="max-w-[90vw] max-h-[80vh] object-contain"
                  />
                </div>
              </div>
            </div>

            {/* Details Area */}
            <div className="flex-1 flex items-center justify-center p-6">
              <div className="bg-gradient-to-br from-purple-900 via-indigo-900 to-blue-900/90 rounded-xl p-8 max-h-full overflow-y-auto w-full space-y-6 text-white shadow-lg backdrop-blur-md">
                <h1 className="text-7xl font-extrabold text-center bg-gradient-to-r from-purple-400 via-blue-500 to-red-500 bg-clip-text text-transparent border-b border-white/20 pb-2">
                  {filtered[activeIndex].title}
                </h1>

                <p className="text-2xl text-center text-gray-200">{filtered[activeIndex].shortDescription}</p>

                <p className="text-base text-gray-300 leading-relaxed whitespace-pre-line">
                  {filtered[activeIndex].description}
                </p>

                <div className="text-base text-gray-300">
                  <strong className="text-white">Link:</strong>{" "}
                  <a
                    href={filtered[activeIndex].link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-400 underline break-words"
                  >
                    {filtered[activeIndex].link}
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Right Arrow */}
          <button
            className="absolute right-4 text-white text-4xl px-2 z-50 bg-black/50 rounded-full w-10 h-10 flex items-center justify-center"
            onClick={() => {
              setActiveIndex((prev) => (prev! < filtered.length - 1 ? prev! + 1 : prev));
              setZoomLevel(1);
              setPosition({ x: 0, y: 0 });
            }}
            disabled={activeIndex === filtered.length - 1}
          >
            &#8594;
          </button>
        </div>
      )}
    </>
  );
}
