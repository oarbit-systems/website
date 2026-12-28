import { type FC } from 'react';
import { Trans, useTranslation } from 'react-i18next';
import { Link } from 'react-router';

// components
import Button from '@/platform/components/Button';
import Card from '@/platform/components/Card';
import Hero from '@/platform/components/Hero';
import Logo from '@/platform/components/Logo';
import Section from '@/platform/components/Section';

// enums
import { BrandEnum, GlyphEnum } from '@/platform/enums';

// constants
import { ROUTE_PATHS } from '@/platform/constants';

// hooks
import usePageMeta from '@/platform/hooks/usePageMeta';

// styles
import styles from './Page.module.css';

const Page: FC = () => {
  const { t } = useTranslation();

  usePageMeta(t('roro:titles.page'), t('roro:captions.description'));

  return (
    <>
      <Hero eyebrow={t('roro:labels.eyebrow')} lead={t('roro:captions.heroLead')} title={t('roro:headings.hero')} />

      <Section lead={t('roro:captions.whatRoroIsLead')} title={t('roro:headings.whatRoroIs')} tone="raised">
        <div className={styles.points}>
          <Card icon={GlyphEnum.Offline} title={t('roro:headings.pointOnBoard')}>
            <p>{t('roro:captions.pointOnBoard')}</p>
          </Card>

          <Card icon={GlyphEnum.Book} title={t('roro:headings.pointDocuments')}>
            <p>{t('roro:captions.pointDocuments')}</p>
          </Card>

          <Card icon={GlyphEnum.Source} title={t('roro:headings.pointSource')}>
            <p>{t('roro:captions.pointSource')}</p>
          </Card>

          <Card icon={GlyphEnum.Chip} title={t('roro:headings.pointLanguage')}>
            <p>{t('roro:captions.pointLanguage')}</p>
          </Card>
        </div>
      </Section>

      <Section lead={t('roro:captions.namingLead')} title={t('roro:headings.naming')}>
        <div className={styles.naming}>
          <div className={styles.prose}>
            <p>{t('roro:captions.namingProse')}</p>

            <p>
              <Trans components={{ brand: <Link to={ROUTE_PATHS.brand} /> }} i18nKey="roro:captions.namingBrandKit" />
            </p>
          </div>

          {/* Roro appears at no more than three-quarters of Oarbit's height, with clear space between them. */}
          <div className={styles.marks}>
            <Logo height={44} />
            <Logo brand={BrandEnum.Roro} height={32} />
          </div>
        </div>
      </Section>

      <Section lead={t('roro:captions.earlyAccessLead')} title={t('roro:headings.earlyAccess')} tone="navy">
        <div className={styles.actions}>
          <Button to={ROUTE_PATHS.contact} variant="onNavy">
            {t('platform:labels.joinWaitingList')}
          </Button>

          <Button to={ROUTE_PATHS.solutions} variant="ghost">
            {t('platform:labels.seeTheAssistant')}
          </Button>
        </div>
      </Section>
    </>
  );
};

Page.displayName = 'RoroPage';

export default Page;
