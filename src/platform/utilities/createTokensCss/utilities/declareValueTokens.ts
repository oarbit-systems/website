// types
import type { TFunction } from 'i18next';
import type { ValueToken } from '@/platform/types';

// utilities
import declareToken from './declareToken';

/**
 * Declares a whole group of plain value tokens, such as the spacing scale.
 * @param {ValueToken[]} tokens - the tokens to declare.
 * @param {TFunction} t - reads the usage notes, which the constants hold as translation keys.
 * @returns {string[]} one declaration per token.
 */
const declareValueTokens = (tokens: ValueToken[], t: TFunction): string[] =>
  tokens.map(({ name, usage, value }) => declareToken(name, value, t(usage)));

export default declareValueTokens;
