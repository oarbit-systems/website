import { type FC } from 'react';
import { useTranslation } from 'react-i18next';

// components
import Button from '@/platform/components/Button';
import Card from '@/platform/components/Card';
import Hero from '@/platform/components/Hero';
import Section from '@/platform/components/Section';
import VesselDiagram from './components/VesselDiagram';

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

  usePageMeta(t('home:titles.page'), t('home:captions.description'));

  return (
    <>
      <Hero illustration lead={t('home:captions.heroLead')} size="home" title={t('home:headings.hero')}>
        <Button to={ROUTE_PATHS.contact} variant="onNavy">
          {t('platform:labels.getEarlyAccess')}
        </Button>

        <Button to={ROUTE_PATHS.solutions} variant="ghost">
          {t('platform:labels.seeTheAssistant')}
        </Button>
      </Hero>

      <Section lead={t('home:captions.whatWeBuildLead')} title={t('home:headings.whatWeBuild')} tone="raised">
        <div className={styles.pair}>
          <Card
            linkLabel={t('platform:labels.seeTheAssistant')}
            linkTo={ROUTE_PATHS.oarbit}
            logo={BrandEnum.Oarbit}
            title={t('home:headings.oarbit')}
          >
            <p>{t('home:captions.whatWeBuildOarbit')}</p>
          </Card>

          <Card
            linkLabel={t('platform:labels.readAboutRoro')}
            linkTo={ROUTE_PATHS.roro}
            logo={BrandEnum.Roro}
            title={t('home:headings.intelligence')}
          >
            <p>{t('home:captions.whatWeBuildIntelligence')}</p>
          </Card>
        </div>
      </Section>

      <Section id="systems" lead={t('home:captions.systemsLead')} title={t('home:headings.systems')}>
        <VesselDiagram />
      </Section>

      <Section lead={t('home:captions.howItWorksLead')} title={t('home:headings.howItWorks')} tone="raised">
        <div className={styles.steps}>
          <Card eyebrow={t('home:labels.stepOne')} title={t('home:headings.stepAsk')}>
            <p>{t('home:captions.stepAsk')}</p>
          </Card>

          <Card eyebrow={t('home:labels.stepTwo')} title={t('home:headings.stepRead')}>
            <p>{t('home:captions.stepRead')}</p>
          </Card>

          <Card eyebrow={t('home:labels.stepThree')} title={t('home:headings.stepLog')}>
            <p>{t('home:captions.stepLog')}</p>
          </Card>
        </div>
      </Section>

      <Section lead={t('home:captions.earlyAccessLead')} title={t('home:headings.earlyAccess')} tone="navy">
        <div>
          <Button to={ROUTE_PATHS.contact} variant="onNavy">
            {t('platform:labels.joinWaitingList')}
          </Button>
        </div>
      </Section>
    </>
  );
};

Page.displayName = 'HomePage';

export default Page;
