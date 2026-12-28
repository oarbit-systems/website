import { type FC } from 'react';
import { useTranslation } from 'react-i18next';

// components
import Button from '@/platform/components/Button';
import Hero from '@/platform/components/Hero';

// constants
import { ROUTE_PATHS } from '@/platform/constants';

// hooks
import usePageMeta from '@/platform/hooks/usePageMeta';

const Page: FC = () => {
  const { t } = useTranslation();

  usePageMeta(t('notFound:titles.page'), t('notFound:captions.description'));

  return (
    <Hero lead={t('notFound:captions.heroLead')} title={t('notFound:headings.hero')}>
      <Button to={ROUTE_PATHS.home} variant="onNavy">
        {t('platform:labels.backToHome')}
      </Button>
    </Hero>
  );
};

Page.displayName = 'NotFoundPage';

export default Page;
