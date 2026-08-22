import Link from "next/link";
import { formatPostDate, getPublishedPosts } from "@/lib/posts";

export default function Home() {
  const posts = getPublishedPosts();

  return (
    <main className="site-shell">
      {posts.length > 0 ? (
        <ol className="post-list">
          {posts.map((post) => (
            <li className="post-list-item" key={post.slug}>
              <article>
                <time dateTime={post.createdAt}>
                  {formatPostDate(post.createdAt)}
                </time>
                <h2>
                  <Link href={`/posts/${post.slug}`}>{post.title}</Link>
                </h2>
                <p>
                  <Link href={`/posts/${post.slug}`}>{post.excerpt}</Link>
                </p>
              </article>
            </li>
          ))}
        </ol>
      ) : (
        <p className="empty-message">No posts yet.</p>
      )}
    </main>
  );
}
