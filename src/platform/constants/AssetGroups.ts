// types
import type { AssetGroup } from '@/platform/types';

/**
 * The brand artwork, which lives in public/images/ because the pages reference
 * it by address rather than importing it. Nothing globs public/, so a file
 * added there has to be added here too, and this list is what the brand page
 * shows. The groups are how the kit is read, not how it is stored, and every
 * name and description is a translation key.
 */
export const ASSET_GROUPS: AssetGroup[] = [
  {
    description: 'brand:captions.assetGroupBlueprint',
    files: ['oarbit-blueprint-navy-line.svg', 'oarbit-blueprint-solid.svg', 'oarbit-blueprint-white-line.svg'],
    ground: 'light',
    name: 'brand:labels.assetGroupBlueprint',
  },
  {
    description: 'brand:captions.assetGroupOarbitLight',
    files: [
      'oarbit-app-icon.svg',
      'oarbit-horizontal-flat.svg',
      'oarbit-horizontal-full-colour.svg',
      'oarbit-horizontal-mono-black.svg',
      'oarbit-horizontal-mono-navy.svg',
      'oarbit-mark-flat.svg',
      'oarbit-mark-full-colour.svg',
      'oarbit-mark-mono-navy.svg',
      'oarbit-stacked-full-colour.svg',
      'oarbit-wordmark-navy.svg',
    ],
    ground: 'light',
    name: 'brand:labels.assetGroupOarbitLight',
  },
  {
    description: 'brand:captions.assetGroupOarbitDark',
    files: ['oarbit-horizontal-reversed.svg', 'oarbit-mark-mono-white.svg', 'oarbit-mark-reversed.svg'],
    ground: 'dark',
    name: 'brand:labels.assetGroupOarbitDark',
  },
  {
    description: 'brand:captions.assetGroupRoroLight',
    files: [
      'roro-app-icon.svg',
      'roro-horizontal-flat.svg',
      'roro-horizontal-full-colour.svg',
      'roro-horizontal-mono-black.svg',
      'roro-horizontal-mono-navy.svg',
      'roro-mark-flat.svg',
      'roro-mark-full-colour.svg',
      'roro-mark-mono-navy.svg',
      'roro-stacked-full-colour.svg',
      'roro-wordmark-navy.svg',
    ],
    ground: 'light',
    name: 'brand:labels.assetGroupRoroLight',
  },
  {
    description: 'brand:captions.assetGroupRoroDark',
    files: [
      'roro-horizontal-mono-white.svg',
      'roro-horizontal-reversed.svg',
      'roro-mark-mono-white.svg',
      'roro-mark-reversed.svg',
      'roro-stacked-reversed.svg',
    ],
    ground: 'dark',
    name: 'brand:labels.assetGroupRoroDark',
  },
];
