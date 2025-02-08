import React from "react";
import { backendUrl } from "../constants/constants";

const page = async () => {
  interface Post {
    tacTitle: string;
    tacData: string;
    updatedAt: string;
  }

  let post: Post | null = null;
  try {
    const response = await fetch(`${backendUrl}/api/v1/terms-and-conditions`, {
      next: {
        revalidate: 2,
      },
    });
    if (!response.ok) {
      console.error("Failed to fetch services data:", response.statusText);
    }

    const data = await response.json();
    post = data.data;
    // console.log("response from terms", post);
  } catch (error) {
    console.log("Error fetching Services Data:", error);
  }

  return (
    <div className="mt-[120px] mb-10 xl:mt-[168px] max-w-[950px] mx-auto px-4">
      <div
        dangerouslySetInnerHTML={{ __html: post?.tacTitle || "" }}
        className="text-[60px]"
      />
      <div
        dangerouslySetInnerHTML={{ __html: post?.tacData || "" }}
        className="post-content"
      />
    </div>
  );
};

export default page;