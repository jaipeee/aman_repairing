/* eslint-disable @next/next/no-img-element */
import Link from 'next/link';
import './blog.css';

export const formatDate = (d) => new Date(d).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });

export default function Cards({ posts }) {
  return (
    <div className="blog-grid">
      {posts.map((p) => (
        <article className="post" key={p.id}>
          <div className="im">
            {p.image && <img src={p.image} alt={p.image_alt || ''} />}
            <span className="date">{formatDate(p.published_at)}</span>
          </div>
          <div className="t">
            <h3>{p.title}</h3>
            <Link className="more" href={`/blog/${p.slug}`}>Read More</Link>
          </div>
        </article>
      ))}
    </div>
  );
}
