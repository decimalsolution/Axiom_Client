
"use client";
import React from "react";
import PostCard from "./Postcard";


const PopularPosts = ({ posts }: { posts: any[] }) => {
  if (!posts || posts.length === 0) return null;

  return (
    <section className="my-12">
      <h2 className="text-3xl font-bold mb-6">Popular Reads</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
       
        
        {/* Render PostCards for each post */}
        {posts.map((post, index) => (
          <PostCard
            key={index}
            imageURL={post.blogImage}
            category={post.blogCategory || post.categoryID?.categoryTitle || "Category"}
            title={post.blogTitle}
            slug={post.slug}
            authorName={post.authorName}
          />
        ))}
      </div>
    </section>
  );
};

export default PopularPosts;
