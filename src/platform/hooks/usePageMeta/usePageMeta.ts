import { useEffect } from 'react';
import { useTranslation } from 'react-i18next';

/**
 * A single page application keeps one document, so the title and description
 * have to be set as each page renders. Without this every address shares the
 * title in index.html, in a browser tab, a bookmark and a search result alike.
 * @param {string | null} title - the page's title, set before the site name. The
 * home page passes null: it is the site, so it carries the description instead.
 * @param {string} description - the page's meta description.
 * @returns {void}
 */
const usePageMeta = (title: string | null, description: string): void => {
  const { t } = useTranslation();

  useEffect(() => {
    const site = t('platform:titles.site');

    document.title = title
      ? t('platform:titles.page', { site, title })
      : t('platform:titles.home', { description, site });

    document.querySelector('meta[name="description"]')?.setAttribute('content', description);
  }, [description, t, title]);
};

export default usePageMeta;
