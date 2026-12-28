// constants
import { ROUTE_PATHS } from './RoutePaths';

// enums
import { BrandEnum } from '@/platform/enums';

// types
import type { MenuSection } from '@/platform/types';

/**
 * The two dropdowns in the masthead. Each label is itself a link to an overview
 * page, so the menu is a shortcut rather than the only way in. Every word here
 * is a translation key, read through t() where it is rendered.
 */
export const MENU_SECTIONS: MenuSection[] = [
  {
    items: [
      {
        brand: BrandEnum.Oarbit,
        description: 'platform:captions.oarbitDescription',
        highlights: [
          'platform:captions.oarbitHighlightManuals',
          'platform:captions.oarbitHighlightSignal',
          'platform:captions.oarbitHighlightSource',
          'platform:captions.oarbitHighlightLog',
        ],
        label: 'platform:labels.markOarbit',
        summary: 'platform:captions.oarbitSummary',
        to: ROUTE_PATHS.oarbit,
      },
    ],
    label: 'platform:labels.products',
    to: ROUTE_PATHS.products,
  },
  {
    items: [
      {
        brand: BrandEnum.Roro,
        description: 'platform:captions.roroDescription',
        highlights: [
          'platform:captions.roroHighlightDevice',
          'platform:captions.roroHighlightDocuments',
          'platform:captions.roroHighlightUncertain',
          'platform:captions.roroHighlightVocabulary',
        ],
        label: 'platform:labels.markRoro',
        summary: 'platform:captions.roroSummary',
        to: ROUTE_PATHS.roro,
      },
    ],
    label: 'platform:labels.solutions',
    to: ROUTE_PATHS.solutions,
  },
];
