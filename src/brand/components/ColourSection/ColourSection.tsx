import { type FC, type ReactNode } from 'react';
import { useTranslation } from 'react-i18next';

// components
import Panel from '@/platform/components/Panel';
import Section from '@/platform/components/Section';

// constants
import { COLOR_TOKENS } from '@/platform/constants';

// styles
import styles from './ColourSection.module.css';

// types
import type { TFunction } from 'i18next';
import type { ColorToken } from '@/platform/types';

const renderSwatches = (tokens: ColorToken[], t: TFunction): ReactNode => (
  <ul className={styles.grid}>
    {tokens.map(({ name, usage, value }) => (
      <li className={styles.swatch} key={name}>
        <div className={styles.chip} style={{ background: `var(--${name})` }} />

        <div className={styles.meta}>
          <p className={styles.name}>
            <code>{name}</code>
          </p>
          <p className={styles.value}>
            {value.light}
            {value.dark ? ` · dark ${value.dark}` : ''}
          </p>
          <p className={styles.usage}>{t(usage)}</p>
        </div>
      </li>
    ))}
  </ul>
);

const ColourSection: FC = () => {
  const { t } = useTranslation();

  return (
    <Section divider id="colour" lead={t('brand:captions.colourLead')} size="title" title={t('brand:headings.colour')}>
      <Panel note={t('brand:captions.colourBrandNote')} title={t('brand:headings.colourBrand')}>
        {renderSwatches(
          COLOR_TOKENS.filter(({ value }) => !value.dark),
          t
        )}
      </Panel>

      <Panel note={t('brand:captions.colourInterfaceNote')} title={t('brand:headings.colourInterface')}>
        {renderSwatches(
          COLOR_TOKENS.filter(({ value }) => value.dark),
          t
        )}
      </Panel>
    </Section>
  );
};

ColourSection.displayName = 'ColourSection';

export default ColourSection;
