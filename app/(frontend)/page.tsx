import { getPayload } from "payload";
import config from "@/payload.config";
import Link from "next/link";
import React from "react";

import "./styles.css";

// Manually define the 'Post' type as a workaround.
// Ideally, this would be imported from the generated `payload-types.ts`.
interface Post {
  id: string;
  title: string;
  slug: string;
  publishedAt: string;
  author?: {
    id: string;
    email: string;
  };
  content: any; // Rich text content
  status: "draft" | "published";
}

export default async function HomePage({
  searchParams,
}: {
  searchParams: { page?: string };
}) {
  const payload = await getPayload({ config });
  const page = Number(searchParams?.page) || 1;

  const {
    docs: posts,
    hasNextPage,
    hasPrevPage,
    nextPage,
    prevPage,
  } = await payload.find({
    collection: "posts",
    depth: 1,
    limit: 10,
    page,
    where: {
      status: {
        equals: "published",
      },
    },
    sort: "-publishedAt",
  });

  return (
    <main className="home">
      <div className="content">
        <h1>Welcome to the Blog</h1>
        <p>Browse the latest articles below.</p>

        <div className="posts-grid">
          {posts && posts.length > 0 ? (
            posts.map((post: Post) => (
              <div key={post.id} className="post-card">
                <h2>
                  <Link href={`/posts/${post.slug}`}>{post.title}</Link>
                </h2>
                <p>
                  Published on{" "}
                  {new Date(post.publishedAt).toLocaleDateString("en-US", {
                    year: "numeric",
                    month: "long",
                    day: "numeric",
                  })}
                </p>
                {/* A short excerpt could go here if available */}
              </div>
            ))
          ) : (
            <p>No published posts found.</p>
          )}
        </div>

        <div className="pagination">
          {hasPrevPage ? (
            <Link href={`/?page=${prevPage}`} className="pagination-link">
              &larr; Newer Posts
            </Link>
          ) : (
            <span />
          )}
          {hasNextPage ? (
            <Link href={`/?page=${nextPage}`} className="pagination-link">
              Older Posts &rarr;
            </Link>
          ) : (
            <span />
          )}
        </div>
      </div>
      <div className="footer">
        <p>
          Manage content in the{" "}
          <a href="/admin" target="_blank" rel="noopener noreferrer">
            admin panel
          </a>
          .
        </p>
      </div>
    </main>
  );
}
