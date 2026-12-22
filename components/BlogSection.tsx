import { ArrowUpRight } from "lucide-react";
import type { Post } from "@/lib/blog";
import { homeCopy } from "@/data/redesign";

export default function BlogSection({ posts }: { posts: Post[] }) {
  return (
    <section className="container page-section page-enter">
      <h1 className="page-title">Blog</h1>
      <p className="lead">Writing and updates from my learning and project work.</p>
      {posts.length > 0 ? (
        <div className="post-list">
          {posts.map((post) => (
            <article key={post.url} className="post-row">
              <div>
                <h2 className="item-title">{post.title}</h2>
                {post.date && <p className="post-date">{post.date}</p>}
              </div>
              <a className="text-link" href={post.url} target="_blank" rel="noreferrer">
                Read article <ArrowUpRight size={16} />
              </a>
            </article>
          ))}
        </div>
      ) : (
        <p className="empty-state">Recent posts are unavailable. Visit the blog directly to browse articles.</p>
      )}
      <p className="about-actions">
        <a className="text-link" href={homeCopy.blog.url} target="_blank" rel="noreferrer">
          Visit the blog <ArrowUpRight size={16} />
        </a>
      </p>
    </section>
  );
}
