"use client";

import { useState } from "react";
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

  const categories = ["All", ...Array.from(new Set(projects.map((p) => p.category?.title)))];
  const filtered =
    selectedCategory === "All" ? projects : projects.filter((p) => p.category?.title === selectedCategory);

  const handleCategoryClick = (category: string) => setSelectedCategory(category);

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
                  onClick={() => {
                    setActiveIndex(index);
                    setIsModalOpen(true);
                  }}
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
        <div className="fixed inset-0 bg-black bg-opacity-90 flex items-center justify-center z-50">
          {/* Close Button */}
          <button className="absolute top-4 right-4 text-white text-3xl" onClick={() => setIsModalOpen(false)}>
            &times;
          </button>

          {/* Left Arrow */}
          <button
            className="absolute left-4 text-white text-4xl px-2"
            onClick={() => setActiveIndex((prev) => (prev! > 0 ? prev! - 1 : prev))}
          >
            &#8592;
          </button>

          {/* Full Image */}
          <Image
            src={filtered[activeIndex].coverImage}
            alt={filtered[activeIndex].title}
            width={1000}
            height={800}
            className="max-w-[90vw] max-h-[80vh] object-contain"
            sizes="90vw"
          />

          {/* Right Arrow */}
          <button
            className="absolute right-4 text-white text-4xl px-2"
            onClick={() => setActiveIndex((prev) => (prev! < filtered.length - 1 ? prev! + 1 : prev))}
          >
            &#8594;
          </button>
        </div>
      )}
    </>
  );
}
