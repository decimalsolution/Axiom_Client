import Image from "next/image";
import Link from "next/link";

// import axios from "axios";
import { backendUrl } from "../constants/constants";
import Cover from "@/app/components/ui/Cover";

interface Projects {
  title: String;
  link: String;
  description: String;
  shortDescription: String;
  category: String;
  coverImage: String;
}

export default async function Page() {
  const fetchProjects = async (): Promise<Projects[]> => {
    try {
      const response = await fetch(`${backendUrl}/api/v1/web/projects`, {
        next: { revalidate: 300 },
      });

      if (!response.ok) throw new Error(`Failed to fetch Projects: ${response.statusText}`);

      const data = await response.json();
      return data.data || [];
    } catch (error) {
      console.error("Error fetching Projects:", error);
      return [];
    }
  };

  const projects = await fetchProjects();

  const groupedProjects = projects.reduce((acc, project) => {
    const category: any = project.category || "Uncategorized";
    if (!acc[category]) {
      acc[category] = [];
    }
    acc[category].push(project);
    return acc;
  }, {} as Record<string, Projects[]>);

  return (
    <>
      <Cover
        coverImage="/about/cover.png"
        title="Portfolio"
        subtitle="Our Recent Work"
        description="Transform your online presence with our expert Website Design & Development, Website Maintenance, Social Media Management & Social Media Marketing and Landing Page Designs."
      />
      <main className="px-4 md:px-8 lg:px-16 py-8">
        {Object.entries(groupedProjects).map(([category, projects]) => (
          <section key={category} className="mb-12">
            <h2 className="text-2xl font-bold mb-4 text-center">{category}</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {projects.map((project, index) => (
                <Link
                  key={index}
                  href={project.link as string}
                  className="group block relative overflow-hidden border-2
                   border-orange-700 shadow-lg hover:shadow-xl transition"
                >
                  <Image
                    src={project.coverImage as string}
                    alt={project.title as string}
                    width={500}
                    height={300}
                    layout="intrinsic"
                    className="object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute bottom-0 left-0 right-0 bg-black bg-opacity-60 text-white p-4">
                    <h3 className="text-lg font-semibold">{project.title}</h3>
                    <p className="text-sm line-clamp-2">{project.shortDescription}</p>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        ))}
      </main>
    </>
  );
}
