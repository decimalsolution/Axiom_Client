import React from "react";
// import axios from "axios";
import { backendUrl } from "../constants/constants";
// import Loading from "../loading";

const page = async () => {
  interface Post {
    policyTitle: string;
    policyData: string;
    updatedAt: string;
  }

  let post: Post | null = null;
  try {

    const response = await fetch(`${backendUrl}/api/v1/privacy-policy`, {
      next: {
        revalidate: 60 * 5,
      },
    });
    if (!response.ok) {
      console.error("Failed to fetch privacy pol data:", response.statusText);
    }

    const data = await response.json();
    post = data.data[0];
  } catch (error) {
    console.error("Error fetching policy data:", error);
  }

  return (
    <div className="mt-[120px] mb-10 xl:mt-[168px] max-w-[950px] mx-auto px-4  post-content">
      <div
        dangerouslySetInnerHTML={{ __html: post?.policyTitle || "" }}
        className="text-[60px]"
      />
      {/* <p>{formattedDate}</p> */}
      <div dangerouslySetInnerHTML={{ __html: post?.policyData || "" }} />
    </div>
  );
};

export default page;
