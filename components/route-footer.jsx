'use client';

import { usePathname } from 'next/navigation';
import { normalizePath } from '../lib/paths';
import { EditorialFooter } from './site';

export function RouteFooter() {
  return <EditorialFooter currentPath={normalizePath(usePathname())} />;
}
