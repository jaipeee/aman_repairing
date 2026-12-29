import PostEditor from '@/features/admin/PostEditor';

export default async function Page({ params }) {
  return <PostEditor id={(await params).id} />;
}
