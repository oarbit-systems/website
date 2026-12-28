import { useEffect } from 'react';
import { useTranslation } from 'react-i18next';

/**
 * A single page application keeps one document, so the title and description
 * have to be set as each page renders. Without this every address shares the
 * title in index.html, in a browser tab, a bookmark and a search result alike.
 * @param {string} title - the page's title, which is suffixed with the site name.
 * @param {string} description - the page's meta description.
 * @returns {void}
 */
const usePageMeta = (title: string, description: string): void => {
  const { t } = useTranslation();

  useEffect(() => {
    const siteName = t('platform:titles.site');

    document.title = title === siteName ? siteName : t('platform:titles.page', { site: siteName, title });

    document.querySelector('meta[name="description"]')?.setAttribute('content', description);
  }, [description, t, title]);
};

export default usePageMeta;
