'use client';

import { usePathname } from 'next/navigation';
import { EditorialFooter } from './site';

export function RouteFooter() {
  return <EditorialFooter currentPath={usePathname()} />;
}
