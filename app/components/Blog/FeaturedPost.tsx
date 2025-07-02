"use client";
import React from "react";
import PostCard from "./Postcard";


const FeaturedPost = ({ post }: { post: any }) => {
  if (!post) return null;

  return (
    <section className="my-12">
      <h2 className="text-3xl font-bold mb-6">Featured</h2>
      <PostCard
        imageURL={post.blogImage}
        category={post.blogCategory || post.categoryID?.categoryTitle || "Category"}
        title={post.blogTitle}
        slug={post.slug}
        authorName={post.authorName}
        isFeatured={true}
      />
    </section>
  );
};

export default FeaturedPost;
