import { type FC, type ReactNode } from 'react';
import { useTranslation } from 'react-i18next';

// components
import Panel from '@/platform/components/Panel';
import Section from '@/platform/components/Section';

// constants
import { LAYOUT_TOKENS, RADIUS_TOKENS, SHADOW_TOKENS, SPACING_TOKENS } from '@/platform/constants';

// styles
import styles from './ScaleSection.module.css';

// types
import type { TFunction } from 'i18next';
import type { ValueToken } from '@/platform/types';

const renderRows = (tokens: ValueToken[], t: TFunction, demo?: (token: ValueToken) => ReactNode): ReactNode => (
  <ul className={styles.list}>
    {tokens.map((token) => (
      <li className={`${styles.row} ${demo ? '' : styles.rowPlain}`} key={token.name}>
        {demo && <div>{demo(token)}</div>}

        <div>
          <p className={styles.name}>
            <code>{token.name}</code> · {token.value}
          </p>
          <p className={styles.usage}>{t(token.usage)}</p>
        </div>
      </li>
    ))}
  </ul>
);

const ScaleSection: FC = () => {
  const { t } = useTranslation();

  return (
    <Section divider id="scale" lead={t('brand:captions.scaleLead')} size="title" title={t('brand:headings.scale')}>
      <Panel title={t('brand:headings.spacing')}>
        {renderRows(SPACING_TOKENS, t, ({ name }) => (
          <span className={styles.bar} style={{ width: `var(--${name})` }} />
        ))}
      </Panel>

      <Panel title={t('brand:headings.radius')}>
        {renderRows(RADIUS_TOKENS, t, ({ name }) => (
          <span className={styles.radiusChip} style={{ borderRadius: `var(--${name})` }} />
        ))}
      </Panel>

      <Panel title={t('brand:headings.shadow')}>
        {renderRows(SHADOW_TOKENS, t, ({ name }) => (
          <span className={styles.shadowChip} style={{ boxShadow: `var(--${name})` }} />
        ))}
      </Panel>

      <Panel title={t('brand:headings.layout')}>{renderRows(LAYOUT_TOKENS, t)}</Panel>
    </Section>
  );
};

ScaleSection.displayName = 'ScaleSection';

export default ScaleSection;
