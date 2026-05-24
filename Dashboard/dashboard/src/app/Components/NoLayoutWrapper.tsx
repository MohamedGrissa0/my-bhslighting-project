'use client';

import { usePathname } from 'next/navigation';
import Layout from './Layout';

export default function NoLayoutWrapper({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  // List of routes that should NOT use the Layout
  const noLayoutRoutes = ['/login', '/register'];

  const shouldSkipLayout = noLayoutRoutes.includes(pathname);

  if (shouldSkipLayout) {
    return <>{children}</>; // No Layout
  }

     return  <Layout>{children}</Layout>
}
