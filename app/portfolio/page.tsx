// app/portfolio/page.tsx

import { backendUrl } from "../constants/constants";
import Cover from "@/app/components/ui/Cover";
import CTASection from "../components/LandingPage/Hero/CTASection";
import TechStackSection from "../components/LandingPage/Hero/TechStackSection";
import ProjectGrid from "./pageGrid"; // Adjust if needed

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

export const dynamic = "force-dynamic";

export default async function Page() {
  let projects: Projects[] = [];

  try {
    const res = await fetch(`${backendUrl}/api/v1/web/projects`, {
      cache: "no-store",
      next: {
        revalidate: 0,
      },
    });

    if (!res.ok) throw new Error("Failed to fetch");

    const data = await res.json();
    projects = data.data || [];
  } catch (err) {
    console.error("Error fetching projects:", err);
  }

  return (
    <>
      <Cover
        coverImage="/about/cover.png"
        title="Portfolio"
        subTitle="Our Recent Work"
        shortDescription="Transform your online presence with our expert Website Design & Development, Website Maintenance, Social Media Management & Social Media Marketing, and Landing Page Designs."
      />

      <main className="px-4 md:px-8 lg:px-16 py-8">
        <ProjectGrid projects={projects} />
      </main>

      <TechStackSection />
      <CTASection />
    </>
  );
}
