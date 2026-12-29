import { type FC } from 'react';
import { useTranslation } from 'react-i18next';

// components
import Button from '@/platform/components/Button';
import Card from '@/platform/components/Card';
import Hero from '@/platform/components/Hero';
import Section from '@/platform/components/Section';
import VesselDiagram from './components/VesselDiagram';

// enums
import { GlyphEnum } from '@/platform/enums';

// constants
import { ROUTE_PATHS } from '@/platform/constants';

// hooks
import usePageMeta from '@/platform/hooks/usePageMeta';

// styles
import styles from './Page.module.css';

const Page: FC = () => {
  const { t } = useTranslation();

  usePageMeta(t('oarbit:titles.page'), t('oarbit:captions.description'));

  return (
    <>
      <Hero
        eyebrow={t('oarbit:labels.eyebrow')}
        illustration
        lead={t('oarbit:captions.heroLead')}
        title={t('oarbit:headings.hero')}
      >
        <Button to={ROUTE_PATHS.contact} variant="onNavy">
          {t('platform:labels.getEarlyAccess')}
        </Button>
      </Hero>

      <Section lead={t('oarbit:captions.whatItIsLead')} title={t('oarbit:headings.whatItIs')} tone="raised">
        <div className={styles.features}>
          <Card icon={GlyphEnum.Book} title={t('oarbit:headings.featureManuals')}>
            <p>{t('oarbit:captions.featureManuals')}</p>
          </Card>

          <Card icon={GlyphEnum.Offline} title={t('oarbit:headings.featureOffline')}>
            <p>{t('oarbit:captions.featureOffline')}</p>
          </Card>

          <Card icon={GlyphEnum.Source} title={t('oarbit:headings.featureSource')}>
            <p>{t('oarbit:captions.featureSource')}</p>
          </Card>

          <Card icon={GlyphEnum.Log} title={t('oarbit:headings.featureLog')}>
            <p>{t('oarbit:captions.featureLog')}</p>
          </Card>

          <Card
            icon={GlyphEnum.Chip}
            linkLabel={t('platform:labels.readAboutRoro')}
            linkTo={ROUTE_PATHS.roro}
            title={t('oarbit:headings.featureRoro')}
          >
            <p>{t('oarbit:captions.featureRoro')}</p>
          </Card>
        </div>
      </Section>

      <Section id="systems" lead={t('oarbit:captions.systemsLead')} title={t('oarbit:headings.systems')}>
        <VesselDiagram />
      </Section>

      <Section lead={t('oarbit:captions.moreToComeLead')} title={t('oarbit:headings.moreToCome')} tone="navy">
        <div className={styles.actions}>
          <Button to={ROUTE_PATHS.contact} variant="onNavy">
            {t('platform:labels.joinWaitingList')}
          </Button>

          <Button to={ROUTE_PATHS.roro} variant="ghost">
            {t('platform:labels.intelligenceBehindIt')}
          </Button>
        </div>
      </Section>
    </>
  );
};

Page.displayName = 'OarbitPage';

export default Page;
