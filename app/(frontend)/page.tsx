import { getPayload } from "payload";
import config from "@/payload.config";
import Link from "next/link";
import { Post } from "@/payload-types";

import "@/styles/styles.css";

// Manually define the 'Post' type as a workaround.
// Ideally, this would be imported from the generated `payload-types.ts`.

const PostsComponent = async ({ page }: { page: number }) => {
  "use cache";
  const payload = await getPayload({ config });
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

  console.log(JSON.stringify(posts));
  return (
    <>
      <div className="posts-grid">
        {posts && posts.length > 0 ? (
          posts.map((post: Post) => (
            <div key={post.id} className="post-card ">
              <h2>
                <Link href={`/posts/${post.slug}`} prefetch>
                  {post.title}
                </Link>
              </h2>
              <p>
                Published on{" "}
                {new Date(post?.publishedAt).toLocaleDateString("en-US", {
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
    </>
  );
};

export default async function HomePage({
  searchParams,
}: {
  searchParams: Promise<{ page?: string }>;
}) {
  const params = await searchParams;

  const page = Number(params.page) || 1;

  return (
    <div className="home">
      <div className="content">
        <h1>Welcome to the Blog</h1>
        <p>Browse the latest articles below.</p>
        <PostsComponent page={page} />
      </div>
      <div className="footer">
        <p>
          Manage content in the{" "}
          <Link href="/admin" target="_blank" rel="noopener noreferrer">
            admin panel
          </Link>
          .
        </p>
      </div>
    </div>
  );
}
