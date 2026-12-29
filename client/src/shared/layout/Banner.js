import Link from 'next/link';
import '@/shared/styles/pages.css';

export function Banner({ title, text }) {
  return (
    <section className="pbanner">
      <div className="wrap">
        <nav className="crumb">
          <Link href="/">Home</Link>
        </nav>
        <h1>{title}</h1>
        {text && <p>{text}</p>}
      </div>
    </section>
  );
}
