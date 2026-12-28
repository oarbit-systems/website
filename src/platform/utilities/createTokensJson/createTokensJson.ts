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
import type { ColorToken, TypeGroup, ValueToken } from '@/platform/types';

/**
 * The same tokens as a machine-readable file, for a consumer that would rather
 * generate its own output than paste CSS.
 * @param {TFunction} t - reads the names, samples and usage notes, which the constants hold as translation keys.
 * @returns {string} the tokens as formatted JSON.
 */
const createTokensJson = (t: TFunction): string => {
  const readValueTokens = (tokens: ValueToken[]): ValueToken[] =>
    tokens.map((token) => ({ ...token, usage: t(token.usage) }));
  const readColorTokens = (tokens: ColorToken[]): ColorToken[] =>
    tokens.map((token) => ({ ...token, usage: t(token.usage) }));
  const readTypeGroups = (groups: TypeGroup[]): TypeGroup[] =>
    groups.map((group) => ({
      ...group,
      name: t(group.name),
      styles: group.styles.map((style) => ({ ...style, sample: t(style.sample), usage: t(style.usage) })),
    }));

  return JSON.stringify(
    {
      color: {
        themes: [
          { id: 'light', name: t('platform:labels.schemeLight') },
          { id: 'dark', name: t('platform:labels.schemeDark') },
        ],
        tokens: readColorTokens(COLOR_TOKENS),
      },
      layout: { tokens: readValueTokens(LAYOUT_TOKENS) },
      name: t('platform:titles.site'),
      radius: { tokens: readValueTokens(RADIUS_TOKENS) },
      shadow: { tokens: readValueTokens(SHADOW_TOKENS) },
      spacing: { tokens: readValueTokens(SPACING_TOKENS) },
      type: { families: FONT_FAMILIES, groups: readTypeGroups(TYPE_GROUPS) },
      version: 1,
    },
    null,
    2
  );
};

export default createTokensJson;
