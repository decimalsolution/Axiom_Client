// "use client";
import React from "react";
import { Facebook, Instagram, Linkedin } from "lucide-react";
import { backendUrl, websiteUrl } from "@/app/constants/constants";
import Link from "next/link";
import Image from "next/image";
import PostCard from "@/app/components/Blog/Postcard";
import hashtag from "@/public/hashtag.svg";
import Newsletter from "@/app/components/Blog/Newsletter";
import HTMLSection from "@/app/components/Blog/HTMLSection";


interface Post {
  blogImage: string;
  blogTitle: string;
  slug: string;
  authorName: string;
  blogData: string;
  metaDescription: string;
  createdAt: string;
  blogCategory: string;
  focusKeywords: string[];
}

export interface Params {
  params: Promise<{
    slug: string;
  }>;
}

const PostView = async ({ params }: Params) => {
  const { slug } = await params;

  let post: Post | null = null;
  try {
    const response = await fetch(`${backendUrl}/api/v1/web/blogs/${slug}`, {
      next: { revalidate: 60 * 5 },
    });
    if (response.ok) {
      const data = await response.json();
      post = data.data;
    } else {
      console.error("Failed to fetch blog:", response.statusText);
    }
  } catch (error) {
    console.error("Error fetching blog:", error);
  }

  let relatedpost: Post[] = [];
  try {
    const response = await fetch(`${backendUrl}/api/v1/web/blog`, {
      next: { revalidate: 60 * 5 },
    });
    if (response.ok) {
      const data = await response.json();
      relatedpost = data.data.reverse().slice(0, 3);
    } else {
      console.error("Failed to fetch related blogs:", response.statusText);
    }
  } catch (error) {
    console.error("Error fetching related blogs:", error);
  }

  if (!post) return <div className="text-center py-20">Loading...</div>;

  const generateTOC = (html: string) => {
    const matches = [...html.matchAll(/<h2[^>]*>(.*?)<\/h2>/g)];
    return matches.map((match, index) => ({
      id: `toc-${index}`,
      text: match[1],
    }));
  };

  const toc = generateTOC(post.blogData);
  const blogDataWithAnchors = post.blogData.replace(/<h2>(.*?)<\/h2>/g, (match, title, i) => {
    const id = `toc-${toc.findIndex((t) => t.text === title)}`;
    return `<h2 id="${id}">${title}</h2>`;
  });

  return (
    <main className="container mx-auto py-5 px-5 mt-24 xl:mt-[167px]">
      <div className="max-w-[950px] mx-auto">
        <Link href="/blogs" className="text-[var(--Blue-Color)] text-lg flex items-center gap-x-2">
          <svg width="9" height="16" viewBox="0 0 9 16" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M8.3125 15.6208L2.73364 7.8104L8.3125 0L5.57886 0L0 7.8104L5.57886 15.6208H8.3125Z" fill="#1C85FF" />
          </svg>
          Back to Blogs
        </Link>

        <h2 className="text-[#1E1E1E] text-3xl lg:text-[44px] font-bold my-5">{post.blogTitle}</h2>
        <p className="pb-5">{post.metaDescription}</p>

        <HTMLSection slug="blog-top-cta" />

        <Image
          className="aspect-video object-cover rounded-3xl"
          src={post.blogImage}
          width={950}
          height={493}
          alt={post.blogTitle}
          loading="lazy"
        />

        <div className="grid md:grid-cols-[65%_35%] gap-8 mt-10">
          <div className="px-4 py-5">
            <div className="space-x-3 flex items-center pt-1 text-gray-400 text-sm">
              <span className="hover:text-blue-500">{post.authorName}</span>
              <div className="text-[10px] md:text-sm">
                {new Date(post.createdAt).toLocaleDateString("en-GB", {
                  day: "2-digit",
                  month: "long",
                  year: "numeric",
                })}
              </div>
            </div>

            {toc.length > 0 && (
              <div className="my-6 bg-gray-100 p-4 rounded-md">
                <h3 className="font-bold mb-2">Table of Contents</h3>
                <ul className="list-disc list-inside space-y-1">
                  {toc.map((item) => (
                    <li key={item.id}>
                      <a href={`#${item.id}`} className="text-blue-600 hover:underline">
                        {item.text}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div
              className="text-gray-500 mt-5 post-content"
              dangerouslySetInnerHTML={{ __html: blogDataWithAnchors }}
            ></div>
          </div>

          <div>
            <div className="bg-[#EDF3FF] p-10 rounded-3xl divide-y">
              <div className="py-7">
                <h4 className="font-bold text-sm text-black">CATEGORY</h4>
                <p className="text-lg text-[#454545]">{post.blogCategory}</p>
              </div>
              <div className="py-7">
                <h4 className="font-bold text-sm text-black">DATE</h4>
                <p className="text-lg text-[#454545]">
                  {new Date(post.createdAt).toLocaleDateString("en-GB", {
                    day: "2-digit",
                    month: "long",
                    year: "numeric",
                  })}
                </p>
              </div>
              <div className="py-7">
                <h4 className="font-bold text-sm text-black">SHARE ON</h4>
                <div className="flex gap-2">
                  <Link
                    href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(`${websiteUrl}/${slug}`)}`}
                    className="p-2 hover:text-[#1877F2]"
                    target="_blank"
                  >
                    <Facebook />
                  </Link>
                  <Link
                    href="https://www.instagram.com/yourusername"
                    className="p-2 hover:text-[#B430D7]"
                    target="_blank"
                  >
                    <Instagram />
                  </Link>
                  <Link
                    href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(`${websiteUrl}/${slug}`)}`}
                    className="p-2 hover:text-[#0270AD]"
                    target="_blank"
                  >
                    <Linkedin />
                  </Link>
                </div>
              </div>
            </div>

            {post.focusKeywords.length > 0 && (
              <div className="mt-6">
                <h4 className="font-bold text-sm text-black mb-2">TAGS</h4>
                <div className="flex flex-wrap gap-2">
                  {post.focusKeywords.map((tag, index) => (
                    <span
                      key={index}
                      className="flex items-center gap-1 bg-[#EDF3FF] px-4 py-2 text-sm font-medium rounded-full text-[#0A1B5C]"
                    >
                      <Image src={hashtag} alt="hashtag" /> {tag}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        <HTMLSection slug="blog-bottom-cta" />

        <div className="my-20 relative">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-gray-200"></div>
          </div>
          <div className="relative flex justify-center">
            <div className="bg-white px-4">
              <svg width="23" height="19" viewBox="0 0 23 19" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M2 17.0566H8.95787L11.0988 13.8453L14.3101 9.02832L20.4651 17.0566H13.7749L11.0988 13.8453Z" stroke="url(#paint0_linear)" strokeWidth="2" />
                <path d="M21 1L14.0421 1L11.9012 4.21133L8.68992 9.02832L2.53488 1H9.22514L11.9012 4.21133Z" stroke="url(#paint1_linear)" strokeWidth="2" />
                <defs>
                  <linearGradient id="paint0_linear" x1="17.7028" y1="17.0168" x2="11.2646" y2="7.43811" gradientUnits="userSpaceOnUse">
                    <stop stopColor="#70A8EA" />
                    <stop offset="1" stopColor="#32649F" />
                  </linearGradient>
                  <linearGradient id="paint1_linear" x1="14.8759" y1="10.2646" x2="7.18157" y2="-0.0992158" gradientUnits="userSpaceOnUse">
                    <stop stopColor="#70A8EA" />
                    <stop offset="1" stopColor="#32649F" />
                  </linearGradient>
                </defs>
              </svg>
            </div>
          </div>
        </div>

        <h4 className="text-center text-[#1E1E1E] text-[44px] font-semibold mb-6">Related Reads You Might Like</h4>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {relatedpost.map((item, index) => (
            <PostCard
              key={index}
              title={item.blogTitle}
              category={item.blogCategory}
              imageURL={item.blogImage}
              slug={item.slug}
              authorName={item.authorName}
            />
          ))}
        </div>

        <div className="mt-20">
          <Newsletter />
        </div>
      </div>
    </main>
  );
};

export default PostView;
