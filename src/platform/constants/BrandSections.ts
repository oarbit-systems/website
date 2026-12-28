// constants
import { ROUTE_PATHS } from './RoutePaths';

// types
import type { NavItem } from '@/platform/types';

/**
 * The brand kit is one page because it is read as a reference, so its sections
 * are in-page anchors rather than routes. Every label is a translation key,
 * read through t() where it is rendered.
 */
export const BRAND_SECTIONS: NavItem[] = [
  { hash: 'assets', label: 'brand:labels.assets', to: ROUTE_PATHS.brand },
  { hash: 'colour', label: 'brand:labels.colour', to: ROUTE_PATHS.brand },
  { hash: 'type', label: 'brand:labels.type', to: ROUTE_PATHS.brand },
  { hash: 'scale', label: 'brand:labels.scale', to: ROUTE_PATHS.brand },
  { hash: 'components', label: 'brand:labels.components', to: ROUTE_PATHS.brand },
  { hash: 'guidelines', label: 'brand:labels.guidelines', to: ROUTE_PATHS.brand },
];
