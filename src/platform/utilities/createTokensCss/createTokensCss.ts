// constants
import {
  COLOR_TOKENS,
  FONT_FAMILIES,
  LAYOUT_TOKENS,
  RADIUS_TOKENS,
  SHADOW_TOKENS,
  SPACING_TOKENS,
  TYPE_GROUPS,
} from '@/platform/constants';

// types
import type { TFunction } from 'i18next';

// utilities
import { declareSmallTypeStyle, declareToken, declareTypeStyle, declareValueTokens } from './utilities';

/**
 * The single source of the brand's custom properties. The site renders this
 * into a style element and the brand page offers the same text to copy, so what
 * the pages draw with and what a consumer pastes can never drift apart.
 * @param {TFunction} t - reads the usage notes, which the constants hold as translation keys.
 * @returns {string} the tokens as a stylesheet.
 */
const createTokensCss = (t: TFunction): string => {
  const base = [
    ...declareValueTokens(SPACING_TOKENS, t),
    ...declareValueTokens(RADIUS_TOKENS, t),
    ...declareValueTokens(LAYOUT_TOKENS, t),
    ...Object.entries(FONT_FAMILIES).map(([name, value]) => declareToken(`font-${name}`, value)),
    /*
     * A brand colour holds one value in both themes, so it belongs with the
     * rest of the constants rather than in a theme block, where a navy button
     * label on a navy band would lose its colour the moment the theme changed.
     */
    ...COLOR_TOKENS.filter(({ value }) => !value.dark).map(({ name, usage, value }) =>
      declareToken(name, (value.light ?? '').toLowerCase(), t(usage))
    ),
    ...TYPE_GROUPS.flatMap(({ family, styles }) => styles.flatMap((style) => declareTypeStyle(family, style, t))),
  ];

  const small = TYPE_GROUPS.flatMap(({ family, styles }) =>
    styles.flatMap((style) => declareSmallTypeStyle(family, style))
  );

  const light = [
    ...COLOR_TOKENS.filter(({ value }) => value.dark).map(({ name, usage, value }) =>
      declareToken(name, (value.light ?? '').toLowerCase(), t(usage))
    ),
    ...declareValueTokens(SHADOW_TOKENS, t),
  ];

  const dark = COLOR_TOKENS.filter(({ value }) => value.dark).map(({ name, value }) =>
    declareToken(name, (value.dark ?? '').toLowerCase())
  );

  return [
    `:root {\n${base.join('\n')}\n}`,
    `@media (max-width: 639px) {\n  :root {\n  ${small.join('\n  ')}\n  }\n}`,
    `[data-theme='light'] {\n${light.join('\n')}\n}`,
    `[data-theme='dark'] {\n${dark.join('\n')}\n}`,
  ].join('\n\n');
};

export default createTokensCss;
