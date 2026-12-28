// types
import type { ValueToken } from '@/platform/types';

/** Every usage is a translation key, read through t() on the brand page. */

export const LAYOUT_TOKENS: ValueToken[] = [
  {
    name: 'content-max',
    usage: 'brand:captions.tokenContentMax',
    value: '1200px',
  },
  {
    name: 'text-max',
    usage: 'brand:captions.tokenTextMax',
    value: '680px',
  },
  {
    name: 'gutter',
    usage: 'brand:captions.tokenGutter',
    value: '24px',
  },
  {
    name: 'bp-sm',
    usage: 'brand:captions.tokenBpSm',
    value: '640px',
  },
  {
    name: 'bp-md',
    usage: 'brand:captions.tokenBpMd',
    value: '960px',
  },
  {
    name: 'bp-lg',
    usage: 'brand:captions.tokenBpLg',
    value: '1280px',
  },
];
