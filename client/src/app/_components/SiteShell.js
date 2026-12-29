import { QuickCallPanel } from '@/features/leads';
import { FloatingButtons, Footer, Header, TopBar } from '@/shared/layout';

export default function SiteShell({ children }) {
  return (
    <>
      <TopBar />
      <Header />
      {children}
      <Footer />
      <FloatingButtons />
      <QuickCallPanel />
    </>
  );
}
