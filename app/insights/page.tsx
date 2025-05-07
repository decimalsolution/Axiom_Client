// import axios from "axios";
import { backendUrl } from "../constants/constants";
import BlogPosts from "../insights/BlogPost";
import Loading from "../loading";
import Cover from "../components/ui/Cover";

export default async function Page() {
  // Blog post Data Fatching
  let post = null;
  try {
    const response = await fetch(`${backendUrl}/api/v1/web/blogs`, {
      next: {
        revalidate: 60 * 5,
      },
    });
    if (!response.ok) {
      console.error("Failed to fetch jobs data:", response.statusText);
    }

    const data = await response.json();
    post = data.data;
    console.log("postt : ", post);
  } catch (error) {
    console.log("Error fetching blog data:", error);
  }
  // Category Fatching
  let category = null;
  try {
    const response = await fetch(`${backendUrl}/api/v1/web/services`, {
      next: {
        revalidate: 60 * 5,
      },
    });
    if (!response.ok) {
      console.error("Failed to fetch category data:", response.statusText);
    }
    interface CategoryItem {
      title: string; // Add other properties if needed
    }
    const data = await response.json();
    category = data.data.map((item: CategoryItem) => item.title);
    // console.log('category ==== ', category)
  } catch (error) {
    console.log("Error fetching category data:", error);
  }

  if (!post) {
    return <Loading />;
  }
  return (
    <>
      {/* Hero Section */}
      <Cover
        coverImage="/about/cover.png"
        title="Insights"
        subTitle="Updates, Insights and Tips"
        shortDescription="Stay ahead with Axiom as we bring you the latest updates, insightful perspectives, and practical tips."
      />

      <BlogPosts post={post || []} category={category} />
    </>
  );
}
