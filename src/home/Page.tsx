import { type FC } from 'react';
import { useTranslation } from 'react-i18next';

// components
import Button from '@/platform/components/Button';
import Card from '@/platform/components/Card';
import Hero from '@/platform/components/Hero';
import Section from '@/platform/components/Section';

// enums
import { BrandEnum } from '@/platform/enums';

// constants
import { ROUTE_PATHS } from '@/platform/constants';

// hooks
import usePageMeta from '@/platform/hooks/usePageMeta';

// styles
import styles from './Page.module.css';

const Page: FC = () => {
  const { t } = useTranslation();

  usePageMeta(null, import.meta.env.VITE_DESCRIPTION);

  return (
    <>
      <Hero illustration lead={t('home:captions.heroLead')} size="home" title={t('home:headings.hero')}>
        <Button to={ROUTE_PATHS.products} variant="onNavy">
          {t('platform:labels.seeOurProducts')}
        </Button>
      </Hero>

      <Section lead={t('home:captions.whatWeBuildLead')} title={t('home:headings.whatWeBuild')} tone="raised">
        <div className={styles.pair}>
          <Card
            linkLabel={t('platform:labels.learnMore')}
            linkName={t('platform:labels.learnMoreAbout', { label: t('platform:labels.markOarbit') })}
            linkTo={ROUTE_PATHS.oarbit}
            logo={BrandEnum.Oarbit}
            subtitle={t('home:captions.oarbitSubtitle')}
            title={t('platform:labels.markOarbit')}
          >
            <p>{t('home:captions.whatWeBuildOarbit')}</p>
          </Card>

          <Card
            linkLabel={t('platform:labels.learnMore')}
            linkName={t('platform:labels.learnMoreAbout', { label: t('platform:labels.markRoro') })}
            linkTo={ROUTE_PATHS.roro}
            logo={BrandEnum.Roro}
            subtitle={t('home:captions.roroSubtitle')}
            title={t('platform:labels.markRoro')}
          >
            <p>{t('home:captions.whatWeBuildRoro')}</p>
          </Card>
        </div>
      </Section>

      <Section lead={t('home:captions.getInTouchLead')} title={t('home:headings.getInTouch')} tone="navy">
        <div>
          <Button to={ROUTE_PATHS.contact} variant="onNavy">
            {t('platform:labels.getInTouch')}
          </Button>
        </div>
      </Section>
    </>
  );
};

Page.displayName = 'HomePage';

export default Page;
