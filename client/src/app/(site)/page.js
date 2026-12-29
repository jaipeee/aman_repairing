import Link from 'next/link';
import Cards from '@/features/blog/Cards';
import { HomePage } from '@/features/home';

export const dynamic = 'force-dynamic';

async function LatestPosts() {
  // The home page must still load if the database is down.
  const posts = await globalThis.blog.listPublished({ size: 3 }).then((r) => r.posts, () => []);
  if (!posts.length) return null;
  return (
    <section className="sec" id="blog">
      <div className="wrap">
        <div className="head">
          <h2>Latest News &amp; Blog</h2>
        </div>
        <Cards posts={posts} />
        <p style={{ textAlign: 'center', marginTop: 24 }}>
          <Link className="btn" href="/blog">View All Posts</Link>
        </p>
      </div>
    </section>
  );
}

export default function Page() {
  return <HomePage blog={<LatestPosts />} />;
}
