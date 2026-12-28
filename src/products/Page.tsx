import { type FC } from 'react';
import { useTranslation } from 'react-i18next';

// components
import Button from '@/platform/components/Button';
import Card from '@/platform/components/Card';
import Hero from '@/platform/components/Hero';
import Section from '@/platform/components/Section';

// constants
import { MENU_SECTIONS, ROUTE_PATHS } from '@/platform/constants';

// hooks
import usePageMeta from '@/platform/hooks/usePageMeta';

// styles
import styles from './Page.module.css';

const Page: FC = () => {
  const { t } = useTranslation();

  usePageMeta(t('products:titles.page'), t('products:captions.description'));

  const section = MENU_SECTIONS.find(({ to }) => to === ROUTE_PATHS.products);

  return (
    <>
      <Hero
        eyebrow={t('products:labels.eyebrow')}
        illustration
        lead={t('products:captions.heroLead')}
        title={t('products:headings.hero')}
      />

      <Section lead={t('products:captions.whatWeMakeLead')} title={t('products:headings.whatWeMake')} tone="raised">
        <div className={styles.grid}>
          {section?.items.map(({ brand, description, highlights, label, summary, to }) => (
            <Card
              key={to}
              logo={brand}
              linkLabel={t('platform:labels.itemInDetail', { label: t(label) })}
              linkTo={to}
              title={t('products:labels.itemTitle', { description: t(description), label: t(label) })}
            >
              <p>{t(summary)}</p>

              <ul className={styles.highlights}>
                {highlights.map((highlight) => (
                  <li key={highlight}>{t(highlight)}</li>
                ))}
              </ul>
            </Card>
          ))}
        </div>
      </Section>

      <Section lead={t('products:captions.earlyAccessLead')} title={t('products:headings.earlyAccess')} tone="navy">
        <div className={styles.actions}>
          <Button to={ROUTE_PATHS.contact} variant="onNavy">
            {t('platform:labels.joinWaitingList')}
          </Button>

          <Button to={ROUTE_PATHS.solutions} variant="ghost">
            {t('platform:labels.intelligenceBehindIt')}
          </Button>
        </div>
      </Section>
    </>
  );
};

Page.displayName = 'ProductsPage';

export default Page;
