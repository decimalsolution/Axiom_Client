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
    // const response = await axios.get(`${backendUrl}/api/v1/privacy-policy`, {
    //   headers: {
    //     "Cache-Control": "public, max-age=60", // This sets a 5-minute cache time
    //   },
    // });
    // if (response.data.data) {
    //   post = response.data.data;
    // } else {
    //   console.error("Failed to fetch policy data:", response.statusText);
    // }

    const response = await fetch(`${backendUrl}/api/v1/privacy-policy`, {
      next: {
        revalidate: 2,
      },
    });
    if (!response.ok) {
      console.error("Failed to fetch privacy pol data:", response.statusText);
    }

    const data = await response.json();
    post = data.data;
    console.log("privacy policy ==== ", post);
  } catch (error) {
    console.error("Error fetching policy data:", error);
  }
  // console.log("response from privscy policy", post);

  // const formattedDate = new Date(post?.updatedAt || "N/A").toLocaleDateString(
  //   "en-US",
  //   {
  //     year: "numeric",
  //     month: "short",
  //     day: "numeric",
  //   }
  // );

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
