import { notFound } from 'next/navigation';
import { ServiceDetail } from '@/features/services/ServicePages';
import { details } from '@/features/services/data';
import { services } from '@/shared/config/site';

const find = (slug) => services.find((s) => s.slug === slug);

export async function generateMetadata({ params }) {
  const { slug } = await params;
  if (!find(slug)) return {};
  return { title: `${find(slug).name} in Delhi NCR | Aman Repairing`, description: details[slug][0] };
}

export default async function Page({ params }) {
  const { slug } = await params;
  if (!find(slug)) notFound();
  return <ServiceDetail slug={slug} />;
}
