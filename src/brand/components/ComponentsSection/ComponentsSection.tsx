import { type FC } from 'react';
import { useTranslation } from 'react-i18next';

// components
import Button from '@/platform/components/Button';
import Caption from '@/platform/components/Caption';
import Card from '@/platform/components/Card';
import Panel from '@/platform/components/Panel';
import Section from '@/platform/components/Section';
import WaitingListForm from '@/platform/components/WaitingListForm';

// enums
import { GlyphEnum } from '@/platform/enums';

// constants
import { ROUTE_PATHS } from '@/platform/constants';
import LayoutPanel from '@/brand/components/LayoutPanel';
import LogoPanel from '@/brand/components/LogoPanel';
import RoroPanel from '@/brand/components/RoroPanel';

// styles
import styles from './ComponentsSection.module.css';

/**
 * Every component here is the one the rest of the site is built from, rendered
 * live rather than redrawn, so the kit cannot drift away from the product.
 */
const ComponentsSection: FC = () => {
  const { t } = useTranslation();

  return (
    <Section
      divider
      id="components"
      lead={t('brand:captions.componentsLead')}
      size="title"
      title={t('brand:headings.components')}
    >
      <Panel note={t('brand:captions.logoNote')} title={t('brand:headings.logo')}>
        <div className={styles.stage}>
          <LogoPanel />
        </div>
      </Panel>

      <Panel note={t('brand:captions.roroPanelNote')} title={t('brand:headings.roro')}>
        <div className={styles.stage}>
          <RoroPanel />
        </div>
      </Panel>

      <Panel note={t('brand:captions.headerNote')} title={t('brand:headings.header')}>
        <Caption>{t('brand:captions.headerStage')}</Caption>
      </Panel>

      <Panel note={t('brand:captions.buttonNote')} title={t('brand:headings.button')}>
        <div className={styles.buttons}>
          <div className={`${styles.panel} ${styles.light}`}>
            <div className={styles.row}>
              <Button>{t('platform:labels.getEarlyAccess')}</Button>
              <Button variant="secondary">{t('platform:labels.seeHowItWorks')}</Button>
              <Button size="small" variant="secondary">
                {t('platform:labels.small')}
              </Button>
            </div>

            <Caption>{t('brand:captions.buttonOnLight')}</Caption>
          </div>

          <div className={`${styles.panel} ${styles.dark}`}>
            <div className={styles.row}>
              <Button variant="onNavy">{t('platform:labels.getEarlyAccess')}</Button>
              <Button variant="ghost">{t('platform:labels.seeHowItWorks')}</Button>
            </div>

            <Caption onNavy>{t('brand:captions.buttonOnNavy')}</Caption>
          </div>
        </div>
      </Panel>

      <Panel note={t('brand:captions.cardNote')} title={t('brand:headings.card')}>
        <div className={`${styles.stage} ${styles.raised}`}>
          <div className={styles.cards}>
            <Card icon={GlyphEnum.Offline} title={t('oarbit:headings.featureOffline')}>
              <p>{t('brand:captions.cardOffline')}</p>
            </Card>

            <Card eyebrow={t('brand:labels.sampleEyebrow')} title={t('brand:labels.sampleCardTitle')}>
              <p>{t('brand:captions.cardLog')}</p>
            </Card>

            <Card
              icon={GlyphEnum.Book}
              linkLabel={t('platform:labels.seeTheAssistant')}
              linkTo={ROUTE_PATHS.solutions}
              title={t('oarbit:headings.featureManuals')}
            >
              <p>{t('brand:captions.cardManuals')}</p>
            </Card>
          </div>
        </div>
      </Panel>

      <Panel note={t('brand:captions.formNote')} title={t('brand:headings.waitingListForm')}>
        <div className={styles.stage}>
          <WaitingListForm />
          <Caption>{t('brand:captions.formStage')}</Caption>
        </div>
      </Panel>

      <Panel note={t('brand:captions.layoutNote')} title={t('brand:headings.layout')}>
        <div className={styles.stage}>
          <LayoutPanel />
        </div>
      </Panel>

      <Panel note={t('brand:captions.footerNote')} title={t('brand:headings.footer')}>
        <Caption>{t('brand:captions.footerStage')}</Caption>
      </Panel>
    </Section>
  );
};

ComponentsSection.displayName = 'ComponentsSection';

export default ComponentsSection;
