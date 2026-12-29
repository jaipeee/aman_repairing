/* eslint-disable @next/next/no-img-element */
import Link from 'next/link';
import { Banner } from '@/shared/layout/Banner';
import Cards, { formatDate } from './Cards';

export async function BlogList({ q = '', category = '', page = 1 }) {
  const [{ posts, more }, categories] = await Promise.all([globalThis.blog.listPublished({ q, category, page }), globalThis.blog.listCategories()]);
  const href = (extra) => ({ pathname: '/blog', query: { ...(q && { q }), ...(category && { category }), ...extra } });
  return (
    <main>
      <Banner title="News & Blog" text="Tips, guides and updates." />
      <section className="sec">
        <div className="wrap">
          <form className="filters" action="/blog">
            <input name="q" defaultValue={q} placeholder="Search articles" aria-label="Search articles" />
            <button className="btn">Search</button>
          </form>
          <p className="filters">
            <Link href="/blog">All</Link>
            {categories.map((c) => (
              <Link key={c.slug} href={{ pathname: '/blog', query: { category: c.slug } }}>{c.name}</Link>
            ))}
          </p>
          {posts.length ? <Cards posts={posts} /> : <p>No articles found.</p>}
          <p className="filters">
            {page > 1 && <Link href={href({ page: page - 1 })}>Newer posts</Link>}
            {more && <Link href={href({ page: page + 1 })}>Older posts</Link>}
          </p>
        </div>
      </section>
    </main>
  );
}

export function BlogPost({ post, url }) {
  const toc = [];
  const html = post.content.replace(/<h2>(.*?)<\/h2>/gs, (_, inner) => {
    const id = `s${toc.length + 1}`;
    toc.push([id, inner.replace(/<[^>]+>/g, '')]);
    return `<h2 id="${id}">${inner}</h2>`;
  });
  const share = encodeURIComponent(url);
  return (
    <main>
      <Banner title={post.title} text={`${formatDate(post.published_at)}, ${post.read_mins} min read`} />
      <article className="sec">
        <div className="wrap prose">
          {post.image && <img src={post.image} alt={post.image_alt || ''} />}
          {toc.length > 1 && (
            <nav>
              <b>Contents</b>
              <ul>
                {toc.map(([id, label]) => (
                  <li key={id}>
                    <a href={`#${id}`} dangerouslySetInnerHTML={{ __html: label }} />
                  </li>
                ))}
              </ul>
            </nav>
          )}
          {/* Sanitized by the server when the post was saved. */}
          <div dangerouslySetInnerHTML={{ __html: html }} />
          {post.faq?.length > 0 && <h2>Questions</h2>}
          {post.faq?.map(([question, answer]) => (
            <details key={question}>
              <summary>{question}</summary>
              <p>{answer}</p>
            </details>
          ))}
          <p className="filters">
            Share:
            <a href={`https://wa.me/?text=${share}`}>WhatsApp</a>
            <a href={`https://www.facebook.com/sharer/sharer.php?u=${share}`}>Facebook</a>
          </p>
        </div>
      </article>
    </main>
  );
}
