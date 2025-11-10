import { getPayload } from "payload";
import config from "@/payload.config";
import React from "react";
import { notFound } from "next/navigation";
import { type Post } from "payload-types"; // Assuming payload-types is correctly generated or manually updated

interface PostPageProps {
  params: {
    slug: string;
  };
}

export default async function PostPage({ params: { slug } }: PostPageProps) {
  const payload = await getPayload({ config });

  const { docs: posts } = await payload.find({
    collection: "posts",
    where: {
      slug: {
        equals: slug,
      },
      status: {
        equals: "published",
      },
    },
    limit: 1,
  });

  const post = posts[0];

  if (!post) {
    notFound();
  }

  return (
    <main className="post-page">
      <div className="content">
        <h1>{post.title}</h1>
        <p className="post-meta">
          Published on{" "}
          {new Date(post.publishedAt).toLocaleDateString("en-US", {
            year: "numeric",
            month: "long",
            day: "numeric",
          })}
          {post.author && (
            <span>
              {" "}
              by {typeof post.author === "object" ? post.author.email : post.author}
            </span>
          )}
        </p>
        <div className="post-content">
          {/* Render rich text content here. This is a simplified example.
              For a full implementation, you'd use a rich text renderer like @payloadcms/richtext-lexical-renderer */}
          {post.content && (
            <p>
              {/* You'd typically parse and render the rich text JSON here */}
              {JSON.stringify(post.content).substring(0, 200)}...{" "}
              {/* Displaying first 200 chars as a placeholder */}
            </p>
          )}
          {!post.content && <p>No content available for this post.</p>}
        </div>
      </div>
    </main>
  );
}

export async function generateStaticParams() {
  const payload = await getPayload({ config });

  const { docs: posts } = await payload.find({
    collection: "posts",
    where: {
      status: {
        equals: "published",
      },
    },
    limit: 0, // Get all posts
  });

  return posts.map((post) => ({
    slug: post.slug,
  }));
}
