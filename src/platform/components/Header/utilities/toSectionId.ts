/**
 * The id a dropdown pane is given, and what its trigger points at with
 * aria-controls. The section's label is a translation key, so the id is made
 * from its last segment rather than from words that change with the language.
 * @param {string} label - the section's label key, such as "platform:labels.products".
 * @returns {string} the element id for that section's pane.
 */
const toSectionId = (label: string): string => `menu-${label.split('.').pop()?.toLowerCase() ?? label}`;

export default toSectionId;
