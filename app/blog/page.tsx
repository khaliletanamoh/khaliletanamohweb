import type { Metadata } from "next";
import BlogSection from "@/components/BlogSection";
import { getPosts } from "@/lib/blog";

export const metadata: Metadata = {
  title: "Blog",
  description: "Articles and updates from Khalil Etana’s blog.",
};

export default async function BlogPage() {
  const posts = await getPosts(8);
  return <main className="page-main"><BlogSection posts={posts} /></main>;
}
