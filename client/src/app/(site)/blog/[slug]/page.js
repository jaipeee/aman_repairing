import { headers } from 'next/headers';
import { notFound } from 'next/navigation';
import { BlogPost } from '@/features/blog/BlogPages';

export async function generateMetadata({ params }) {
  const post = await globalThis.blog.getPublished((await params).slug);
  if (!post) return {};
  return {
    title: post.meta_title || `${post.title} | Aman Repairing`,
    description: post.meta_description || post.summary,
    keywords: post.keyword || undefined,
    robots: post.robots || undefined,
    alternates: post.canonical ? { canonical: post.canonical } : undefined,
    openGraph: post.image ? { images: [post.image] } : undefined,
  };
}

export default async function Page({ params }) {
  const post = await globalThis.blog.getPublished((await params).slug);
  if (!post) notFound();
  const host = (await headers()).get('host');
  return <BlogPost post={post} url={post.canonical || `https://${host}/blog/${post.slug}`} />;
}
