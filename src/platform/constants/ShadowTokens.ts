// types
import type { ValueToken } from '@/platform/types';

/** Every usage is a translation key, read through t() on the brand page. */

export const SHADOW_TOKENS: ValueToken[] = [
  {
    name: 'shadow-card',
    usage: 'brand:captions.tokenShadowCard',
    value: '0 1px 2px rgba(15,34,54,0.06), 0 8px 24px rgba(15,34,54,0.08)',
  },
  {
    name: 'shadow-focus',
    usage: 'brand:captions.tokenShadowFocus',
    value: '0 0 0 3px #FFB055',
  },
];
