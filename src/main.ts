import { createInstance, type Resource } from 'i18next';
import { createElement } from 'react';
import { createRoot } from 'react-dom/client';
import { initReactI18next } from 'react-i18next';

// components
import App from '@/platform/containers/App';

// enums
import { LogLevelEnum } from '@/platform/enums';

// styles
import '@/global.css';

// translations
import brandTranslations from '@/brand/translations';
import contactTranslations from '@/contact/translations';
import homeTranslations from '@/home/translations';
import notFoundTranslations from '@/notFound/translations';
import oarbitTranslations from '@/oarbit/translations';
import platformTranslations from '@/platform/translations';
import productsTranslations from '@/products/translations';
import roroTranslations from '@/roro/translations';
import solutionsTranslations from '@/solutions/translations';

// types
import type { Translation } from '@/platform/types';

// utilities
import createLogger from '@/platform/utilities/createLogger';

export async function onDOMContentLoaded(): Promise<void> {
  const logger = createLogger((import.meta.env.VITE_LOG_LEVEL as LogLevelEnum) ?? LogLevelEnum.Error);
  const rootElement = document.getElementById('root');

  if (!rootElement) {
    logger.error(`failed to find "root" element to render react app`);

    return;
  }

  const i18n = createInstance();
  const translations: Translation = {
    brand: brandTranslations,
    contact: contactTranslations,
    home: homeTranslations,
    notFound: notFoundTranslations,
    oarbit: oarbitTranslations,
    platform: platformTranslations,
    products: productsTranslations,
    roro: roroTranslations,
    solutions: solutionsTranslations,
  };

  await i18n.use(initReactI18next).init({
    defaultNS: 'platform',
    fallbackLng: 'en',
    debug: true,
    interpolation: {
      escapeValue: false,
    },
    ns: Object.keys(translations),
    resources: Object.entries(translations).reduce<Resource>((resources, [namespace, languages]) => {
      return {
        ...resources,
        ...Object.entries(languages).reduce(
          (_, [language, resource]) => ({
            [language]: {
              ...resources[language],
              [namespace]: resource, // creates {"en":{"brand":{…},"home":{…}}}
            },
          }),
          {}
        ),
      };
    }, {}),
  });

  createRoot(rootElement).render(
    createElement(App, {
      i18n,
      logger,
    })
  );
}

window.addEventListener('DOMContentLoaded', () => void onDOMContentLoaded());
