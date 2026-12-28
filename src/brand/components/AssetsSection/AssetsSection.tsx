import { type FC } from 'react';
import { useTranslation } from 'react-i18next';

// components
import Panel from '@/platform/components/Panel';
import Section from '@/platform/components/Section';

// constants
import { ASSET_GROUPS } from '@/platform/constants';

// styles
import styles from './AssetsSection.module.css';

// utilities
import readAsset from '@/platform/utilities/readAsset';

const AssetsSection: FC = () => {
  const { t } = useTranslation();

  return (
    <Section divider id="assets" lead={t('brand:captions.assetsLead')} size="title" title={t('brand:headings.assets')}>
      {ASSET_GROUPS.map(({ description, files, ground, name }) => (
        <Panel
          key={name}
          note={t('brand:captions.assetsPanelNote', { count: files.length, description: t(description) })}
          title={t(name)}
        >
          <ul className={styles.grid}>
            {files.map((file) => (
              <li key={file}>
                <div className={`${styles.stage} ${ground === 'dark' ? styles.dark : styles.light}`}>
                  <img alt={file} className={styles.image} loading="lazy" src={readAsset(file)} />
                </div>

                <p className={styles.name}>
                  <a className={styles.link} href={readAsset(file)} rel="noreferrer" target="_blank">
                    {file}
                  </a>
                </p>
              </li>
            ))}
          </ul>
        </Panel>
      ))}
    </Section>
  );
};

AssetsSection.displayName = 'AssetsSection';

export default AssetsSection;
