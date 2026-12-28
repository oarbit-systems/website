import { type FC } from 'react';
import { useTranslation } from 'react-i18next';

// components
import Panel from '@/platform/components/Panel';
import Section from '@/platform/components/Section';

// constants
import { TYPE_GROUPS } from '@/platform/constants';

// styles
import styles from './TypeSection.module.css';

const TypeSection: FC = () => {
  const { t } = useTranslation();

  return (
    <Section divider id="type" lead={t('brand:captions.typeLead')} size="title" title={t('brand:headings.type')}>
      {TYPE_GROUPS.map(({ family, name, styles: typeStyles }) => (
        <Panel key={name} note={t('brand:captions.typePanelNote', { family })} title={t(name)}>
          <ul className={styles.list}>
            {typeStyles.map(
              ({ fontSize, fontWeight, letterSpacing, lineHeight, name: style, sample, smallFontSize, usage }) => (
                <li className={styles.row} key={style}>
                  <p className={styles.sample} style={{ font: `var(--text-${style})`, letterSpacing }}>
                    {t(sample)}
                  </p>

                  <p className={styles.name}>
                    <code>--text-{style}</code>
                  </p>
                  <p className={styles.spec}>
                    {fontSize} / {lineHeight} · {fontWeight}
                    {letterSpacing ? ` · ${letterSpacing}` : ''}
                    {smallFontSize ? ` · ${smallFontSize} below bp-sm` : ''}
                  </p>
                  <p className={styles.usage}>{t(usage)}</p>
                </li>
              )
            )}
          </ul>
        </Panel>
      ))}
    </Section>
  );
};

TypeSection.displayName = 'TypeSection';

export default TypeSection;
