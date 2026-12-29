// types
import type { Palette } from '../types';

/**
 * The drawing's colours, read off the page as custom properties rather than
 * written here, so the canvas draws with the same tokens as everything else and
 * follows the theme with them.
 * @param {Element} element - anything inside the page, which the properties cascade to.
 * @returns {Palette} the tokens the drawing is made of.
 */
const readPalette = (element: Element): Palette => {
  const styles = getComputedStyle(element);

  return {
    accent: styles.getPropertyValue('--accent-text').trim(),
    detail: styles.getPropertyValue('--harbour').trim(),
    structure: styles.getPropertyValue('--ink').trim(),
  };
};

export default readPalette;
