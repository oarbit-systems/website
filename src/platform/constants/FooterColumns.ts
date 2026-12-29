// constants
import { ROUTE_PATHS } from './RoutePaths';

// types
import type { NavColumn } from '@/platform/types';

/**
 * The sitemap, which is the one place the brand kit is linked from. Every word
 * here is a translation key, read through t() where it is rendered.
 */
export const FOOTER_COLUMNS: NavColumn[] = [
  {
    items: [{ label: 'platform:labels.markOarbit', to: ROUTE_PATHS.oarbit }],
    name: 'platform:labels.products',
  },
  {
    items: [{ label: 'platform:labels.markRoro', to: ROUTE_PATHS.roro }],
    name: 'platform:labels.solutions',
  },
  {
    items: [
      { label: 'platform:labels.contact', to: ROUTE_PATHS.contact },
      { label: 'platform:labels.brandKit', to: ROUTE_PATHS.brand },
    ],
    name: 'platform:labels.company',
  },
];
