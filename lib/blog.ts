export type Post = { title: string; url: string; date: string };
type BlogEntry = {
  title?: { $t?: string };
  link?: { rel?: string; href?: string }[];
  published?: { $t?: string };
};
type BlogFeed = { feed?: { entry?: BlogEntry[] } };

const BLOG = "https://khalilettanamoh.blogspot.com";

export async function getPosts(limit = 3): Promise<Post[]> {
  try {
    const res = await fetch(`${BLOG}/feeds/posts/default?alt=json&max-results=${limit}`, {
      next: { revalidate: 3600 },
    });
    if (!res.ok) return [];
    const data: BlogFeed = await res.json();
    const entries = data?.feed?.entry ?? [];
    return entries.map((e) => ({
      title: e.title?.$t ?? "Untitled",
      url: e.link?.find((link) => link.rel === "alternate")?.href ?? BLOG,
      date: (e.published?.$t ?? "").slice(0, 10),
    }));
  } catch {
    return [];
  }
}
