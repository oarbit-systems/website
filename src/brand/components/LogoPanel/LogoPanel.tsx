import { type FC } from 'react';
import { useTranslation } from 'react-i18next';

// components
import Caption from '@/platform/components/Caption';

// styles
import styles from './LogoPanel.module.css';

// utilities
import readAsset from '@/platform/utilities/readAsset';

const VERSIONS = [
  {
    caption: 'brand:captions.logoFullColour',
    file: 'oarbit-horizontal-full-colour.svg',
    ground: 'light',
  },
  {
    caption: 'brand:captions.logoReversed',
    file: 'oarbit-horizontal-reversed.svg',
    ground: 'dark',
  },
  { caption: 'brand:captions.logoFlat', directory: 'logos', file: 'oarbit-horizontal-flat.svg', ground: 'light' },
  {
    caption: 'brand:captions.logoMono',
    file: 'oarbit-horizontal-mono-navy.svg',
    ground: 'light',
  },
] as const;

/** The mark at its four reference sizes. 24px is the minimum. */
const SIZES = [96, 64, 40, 24];

const LogoPanel: FC = () => {
  const { t } = useTranslation();

  return (
    <div className={styles.root}>
      <div className={styles.row}>
        {VERSIONS.map(({ caption, file, ground }) => (
          <div key={file}>
            <div className={`${styles.tile} ${ground === 'dark' ? styles.dark : styles.light}`}>
              <img alt={t(caption)} className={styles.art} src={readAsset(file)} />
            </div>

            <Caption>{t(caption)}</Caption>
          </div>
        ))}

        <div>
          <div className={`${styles.tile} ${styles.light}`}>
            <img
              alt={t('brand:labels.stacked')}
              className={`${styles.art} ${styles.stacked}`}
              src={readAsset('oarbit-stacked-full-colour.svg')}
            />
          </div>

          <Caption>{t('brand:labels.stacked')}</Caption>
        </div>
      </div>

      <div>
        <div className={styles.clearSpace}>
          <div className={styles.clearSpaceInner}>
            <img
              alt={t('brand:labels.markClearSpace')}
              className={styles.art}
              src={readAsset('oarbit-mark-full-colour.svg')}
            />
          </div>
        </div>

        <Caption>{t('brand:captions.logoClearSpace')}</Caption>
      </div>

      <div>
        <div className={styles.sizes}>
          {SIZES.map((size) => (
            <img
              alt={t('brand:labels.markAtSize', { size })}
              key={size}
              src={readAsset('oarbit-mark-full-colour.svg')}
              style={{ height: size }}
            />
          ))}
        </div>

        <Caption>{t('brand:captions.logoSizes')}</Caption>
      </div>
    </div>
  );
};

LogoPanel.displayName = 'LogoPanel';

export default LogoPanel;
