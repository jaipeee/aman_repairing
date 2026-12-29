import { BlogList } from '@/features/blog/BlogPages';

export const metadata = { title: 'Blog | Aman Repairing' };

export default async function Page({ searchParams }) {
  const { q, category, page } = await searchParams;
  const one = (v) => (typeof v === 'string' ? v : '');
  return <BlogList q={one(q)} category={one(category)} page={Math.max(1, parseInt(one(page), 10) || 1)} />;
}
