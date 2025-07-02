import React from "react";
import { Facebook, Instagram, Linkedin } from "lucide-react";
import Link from "next/link";
import Image from "next/image";

import { backendUrl, websiteUrl } from "@/app/constants/constants";
import hashtag from "@/public/hashtag.svg";
import PostCard from "@/app/components/Blog/Postcard";
import TableOfContents from "@/app/components/Blog/TableOfContents";

import CtaBlock from "@/app/components/Blog/CtaBlock";
import LatestPosts from "@/app/components/Blog/LatestPosts";
import FeaturedPost from "@/app/components/Blog/FeaturedPost";
import NewsletterSignup from "@/app/components/Blog/NewsletterSignup";
import PopularPosts from "@/app/components/Blog/PopularPosts";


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
  params: Promise<{ slug: string }>;
}

const PostView = async ({ params }: Params) => {
  const { slug } = await params;

  let post: Post | null = null;
  let relatedpost: Post[] = [];

  try {
    const [postRes, relatedRes] = await Promise.all([
      fetch(`${backendUrl}/api/v1/web/blogs/${slug}`, {
        next: { revalidate: 300 },
      }),
      fetch(`${backendUrl}/api/v1/web/blog`, {
        next: { revalidate: 300 },
      }),
    ]);

    if (postRes.ok) {
      const data = await postRes.json();
      post = data.data;
    }

    if (relatedRes.ok) {
      const data = await relatedRes.json();
      relatedpost = data.data.reverse().slice(0, 3);
    }
  } catch (error) {
    console.log("Error fetching blog data:", error);
  }

  if (!post) return <div>Loading...</div>;




  return (
    <main className="hero-section container mx-auto py-5 px-5 mt-24 xl:mt-[167px]">
      
      <div className="max-w-[950px] mx-auto">
        <Link href="/blogs" className="text-[var(--Blue-Color)] text-lg flex items-center gap-x-2">
          <svg width="9" height="16" viewBox="0 0 9 16" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M8.3125 15.6208L2.73364 7.8104L8.3125 0L5.57886 0L0 7.8104L5.57886 15.6208H8.3125Z" fill="#1C85FF" />
          </svg>
          Back to Blogs
        </Link>

        <h2 className="text-[#1E1E1E] text-3xl lg:text-[44px] font-bold my-5">
          {post.blogTitle}
        </h2>
        <p className="pb-5">{post.metaDescription}</p>

        <Image
          className="aspect-video object-cover rounded-3xl"
          src={post.blogImage}
          width={950}
          height={493}
          alt={post.blogTitle}
          loading="lazy"
        />
         <div className="space-y-10 mt-20"> 
        <div className="bg-white shadow rounded-2xl p-5">
            
            <TableOfContents contentHtml={post.blogData} />
          </div>
          {/* Latest Posts */}
<div className="bg-white shadow rounded-2xl p-5">
  <h3 className="text-xl font-semibold text-gray-900 mb-3">📰 Latest Posts</h3>
  {relatedpost.length > 0 ? (
    <LatestPosts posts={relatedpost.slice(0, 3)} />
  ) : (
    <p className="text-center text-gray-500">No latest posts available.</p>
  )}
</div>

{/* Popular Posts */}
<div className="bg-white shadow rounded-2xl p-5">
  <h3 className="text-xl font-semibold text-gray-900 mb-3">🔥 Popular Reads</h3>
  {relatedpost.length > 3 ? (
    <PopularPosts posts={relatedpost.slice(0, 6)} />
  ) : (
    <p className="text-center text-gray-500">No popular posts found.</p>
  )}
</div>

          {/* Featured Post */}
          <div className="bg-white shadow rounded-2xl p-5">
            <h3 className="text-xl font-semibold text-gray-900 mb-3">⭐ Featured Post</h3>
            <FeaturedPost post={post} />
          </div>
        </div>

        <div className="grid md:grid-cols-[65%_35%] gap-4 mt-10">
          
          {/* Main Blog Content */}
          <div className="px-4 py-5">
            <div className="space-x-3 flex items-center pt-1 text-gray-400 text-sm">
              <span>{post.authorName}</span>
              <span>
                {new Date(post.createdAt).toLocaleDateString("en-GB", {
                  day: "2-digit",
                  month: "long",
                  year: "numeric",
                })}
              </span>
            </div>

            <div
              className="text-gray-500 mt-5 post-content"
              dangerouslySetInnerHTML={{ __html: post.blogData }}
            ></div>
          </div>

          {/* Sidebar Widgets */}
          <div>
            <div className="bg-[#EDF3FF] p-10 rounded-3xl divide-y">
              <div className="space-y-[6px] py-7">
                <h4 className="font-bold text-sm text-black">CATEGORY</h4>
                <p className="text-lg text-[#454545]">{post.blogCategory}</p>
              </div>
              <div className="space-y-[6px] py-7">
                <h4 className="font-bold text-sm text-black">DATE</h4>
                <p className="text-lg text-[#454545]">
                  {new Date(post.createdAt).toLocaleDateString("en-GB", {
                    day: "2-digit",
                    month: "long",
                    year: "numeric",
                  })}
                </p>
              </div>
              <div className="space-y-[6px] py-7">
                <h4 className="font-bold text-sm text-black">SHARE ON</h4>
                <div className="flex gap-2">
                  <Link
                    href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(`${websiteUrl}/${slug}`)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 hover:text-[#1877F2]"
                  >
                    <Facebook />
                  </Link>
                  <Link
                    href="https://www.instagram.com/yourusername"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 hover:text-[#B430D7]"
                  >
                    <Instagram />
                  </Link>
                  <Link
                    href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(`${websiteUrl}/${slug}`)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 hover:text-[#0270AD]"
                  >
                    <Linkedin />
                  </Link>
                </div>
              </div>
            </div>

            {/* Tags */}
            {post.focusKeywords?.length > 1 && (
              <div className="tag mt-6">
                <h4 className="font-bold text-sm text-black">TAGS</h4>
                <div className="flex flex-wrap gap-x-2 mt-2">
                  {post.focusKeywords.map((tag, index) => (
                    <span
                      key={index}
                      className="flex items-center gap-x-1 bg-[#EDF3FF] px-4 py-1 text-sm rounded-full text-[#0A1B5C]"
                    >
                      <Image src={hashtag} alt="tag" width={12} height={12} /> {tag}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Full-width Components Section */}
        <div className="space-y-10 mt-20">
          {/* Table of Contents */}
          

        
          

          {/* Newsletter Signup */}
          <div className="bg-[#F0F4FF] border rounded-2xl p-6">
            <NewsletterSignup />
          </div>

          {/* CTA Block */}
          <div className="bg-gradient-to-r from-[#1C85FF] to-[#70A8EA] text-black rounded-2xl p-6">
            <CtaBlock html="<h2>Join the conversation!</h2><p>Subscribe for more insights and updates.</p>" />
          </div>
        </div>

        {/* Separator Line */}
        <div className="relative w-full my-10 xl:my-20">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-gray-200"></div>
          </div>
          <div className="relative flex justify-center">
            <div className="bg-white px-4">
              <svg width="23" height="19" viewBox="0 0 23 19" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M2 17.0566H8.95787L11.0988 13.8453L14.3101 9.02832L20.4651 17.0566H13.7749L11.0988 13.8453Z" stroke="url(#paint0_linear)" strokeWidth="2" />
                <path d="M21 1.00001L14.0421 1.00001L11.9012 4.21133L8.68992 9.02832L2.53488 1.00001L9.22514 1.00001L11.9012 4.21133Z" stroke="url(#paint1_linear)" strokeWidth="2" />
                <defs>
                  <linearGradient id="paint0_linear" x1="17.7" y1="17" x2="11.2" y2="7.4" gradientUnits="userSpaceOnUse">
                    <stop stopColor="#70A8EA" />
                    <stop offset="1" stopColor="#32649F" />
                  </linearGradient>
                  <linearGradient id="paint1_linear" x1="14.8" y1="10.2" x2="7.1" y2="-0.1" gradientUnits="userSpaceOnUse">
                    <stop stopColor="#70A8EA" />
                    <stop offset="1" stopColor="#32649F" />
                  </linearGradient>
                </defs>
              </svg>
            </div>
          </div>
        </div>

        {/* Related Posts */}
        <h4 className="text-center text-[#1E1E1E] text-[44px] font-semibold">Related Reads You Might Like</h4>
        <div className="Related-Post grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2 mt-5">
          {relatedpost.map((item, index) => (
            <div key={index} className="bg-white rounded-md">
              <PostCard
                title={item.blogTitle}
                category={item.blogCategory}
                imageURL={item.blogImage}
                slug={item.slug}
                authorName={item.authorName}
              />
            </div>
          ))}
        </div>
      </div>
    </main>
  );
};

export default PostView;
