import Nav from '@/features/admin/Nav';
import './admin.css';

export const metadata = { title: 'Admin | Aman Repairing', robots: 'noindex, nofollow' };

export default function AdminLayout({ children }) {
  return (
    <main>
      <Nav />
      {children}
    </main>
  );
}
