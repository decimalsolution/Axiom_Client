// components/Blog/LatestPosts.tsx
import React from "react";
import PostCard from "./Postcard";

interface Post {
  blogTitle: string;
  blogImage: string;
  slug: string;
  blogCategory: string;
  authorName: string;
}

const LatestPosts = ({ posts }: { posts: Post[] }) => {
  const latest = posts.slice(0, 3); // Show 3 latest

  return (
    <section className="mt-16">
      <h3 className="text-2xl font-bold mb-6 text-center text-[#1E1E1E]">
        Latest Posts
      </h3>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {posts.map((post, idx) => {
  if (!post.blogTitle || !post.blogImage || !post.slug) {
    return <div key={idx}>Invalid Post Data</div>;
  }

  return (
    <PostCard
      key={idx}
      title={post.blogTitle}
      category={post.blogCategory}
      imageURL={post.blogImage}
      slug={post.slug}
      authorName={post.authorName}
    />
  );
})}

      </div>
    </section>
  );
};

export default LatestPosts;
