import { type FC } from 'react';
import { useTranslation } from 'react-i18next';
import { LuBuilding2, LuMail } from 'react-icons/lu';

// components
import Hero from '@/platform/components/Hero';
import Section from '@/platform/components/Section';
import WaitingListForm from '@/platform/components/WaitingListForm';

// constants
import { COMPANY } from '@/platform/constants';

// hooks
import usePageMeta from '@/platform/hooks/usePageMeta';

// styles
import styles from './Page.module.css';

const Page: FC = () => {
  const { t } = useTranslation();

  usePageMeta(t('contact:titles.page'), t('contact:captions.description'));

  return (
    <>
      <Hero
        eyebrow={t('contact:labels.eyebrow')}
        lead={t('contact:captions.heroLead')}
        title={t('contact:headings.hero')}
      />

      <Section lead={t('contact:captions.waitingListLead')} title={t('contact:headings.waitingList')} tone="raised">
        <WaitingListForm />
      </Section>

      <Section lead={t('contact:captions.writeToUsLead')} title={t('contact:headings.writeToUs')}>
        <dl className={styles.details}>
          <div className={styles.detail}>
            <dt className={styles.term}>
              <LuMail aria-hidden="true" focusable="false" size={16} />
              {t('contact:labels.email')}
            </dt>
            <dd className={styles.value}>
              <a href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a>
            </dd>
          </div>

          <div className={styles.detail}>
            <dt className={styles.term}>
              <LuBuilding2 aria-hidden="true" focusable="false" size={16} />
              {t('contact:labels.company')}
            </dt>
            <dd className={styles.value}>{COMPANY.name}</dd>
          </div>
        </dl>
      </Section>
    </>
  );
};

Page.displayName = 'ContactPage';

export default Page;
