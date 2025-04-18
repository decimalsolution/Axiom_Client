"use client";
// import Image from "next/image";
import Link from "next/link";
import { backendUrl } from "../constants/constants";
import Cover from "@/app/components/ui/Cover";
import { useState, useEffect } from "react";

// Define Category and Projects interfaces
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

export default function Page() {
  const [projects, setProjects] = useState<Projects[]>([]);
  const [filteredProjects, setFilteredProjects] = useState<Projects[]>([]);
  const [categories, setCategories] = useState<string[]>([]); // Store category titles for filtering
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  // Fetching the projects inside useEffect
  useEffect(() => {
    const fetchProjects = async () => {
      try {
        const response = await fetch(`${backendUrl}/api/v1/web/projects`, {
          next: { revalidate: 300 },
        });

        if (!response.ok) throw new Error(`Failed to fetch Projects: ${response.statusText}`);

        const data = await response.json();
        const fetchedProjects = data.data || [];

        // Set projects
        setProjects(fetchedProjects);

        // Get unique categories
        const categoryList: string[] = [
          "All",
          ...(Array.from(new Set(fetchedProjects.map((project: Projects) => project.category?.title))) as string[]),
        ];
        setCategories(categoryList);

        // Initially display all projects
        setFilteredProjects(fetchedProjects);
      } catch (error) {
        console.error("Error fetching Projects:", error);
      }
    };

    fetchProjects();
  }, []); // Empty dependency array to run only once on mount

  // Handle category selection (filtering)
  const handleCategoryClick = (category: string) => {
    setSelectedCategory(category);

    if (category === "All") {
      setFilteredProjects(projects); // Show all projects
    } else {
      const filtered = projects.filter((project) => project.category?.title === category);
      setFilteredProjects(filtered); // Filter projects by category
    }
  };

  return (
    <>
      <Cover
        coverImage="/about/cover.png"
        title="Portfolio"
        subtitle="Our Recent Work"
        description="Transform your online presence with our expert Website Design & Development, Website Maintenance, Social Media Management & Social Media Marketing, and Landing Page Designs."
      />
      <main className="px-4 md:px-8 lg:px-16 py-8">
        {/* Category Filter Row */}
        <div className="flex justify-center space-x-6 mb-8 flex-wrap">
          {categories.map((category) => (
            <button
              key={category}
              className={`px-3 py-1 text-sm sm:text-base font-semibold transition-colors duration-300
                ${selectedCategory === category ? "bg-orange-700 text-white" : "bg-gray-200 text-black"}
                hover:bg-orange-500 hover:text-white rounded mb-2`}
              onClick={() => handleCategoryClick(category)}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Display Projects */}
        <div>
          {filteredProjects.length === 0 ? (
            <p>No projects found for this category.</p>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {filteredProjects.map((project, index) => (
                <section key={index} className="mb-12">
                  <Link
                    href={project.link as string}
                    className="group block relative overflow-hidden border-2 border-blue-950 shadow-lg hover:shadow-xl transition"
                  >
                    {/* <Image
                      src={project.coverImage as string}
                      alt={project.title as string}
                      width={500}
                      height={300}
                      layout="intrinsic"
                      className="object-cover group-hover:scale-105 transition-transform duration-300"
                    /> */}

                    <img
                      src={project.coverImage as string}
                      alt={project.title as string}
                      className="object-cover transition-transform duration-500 group-hover:-translate-y-48"
                    />
                    <div className="absolute bottom-0 left-0 right-0 bg-black bg-opacity-60 text-white p-4">
                      <h3 className="text-lg font-semibold">{project.title}</h3>
                      <p className="text-sm line-clamp-2">{project.shortDescription}</p>
                    </div>
                  </Link>
                </section>
              ))}
            </div>
          )}
        </div>
      </main>
    </>
  );
}
