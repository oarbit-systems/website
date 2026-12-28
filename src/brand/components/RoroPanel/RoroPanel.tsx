import { type FC } from 'react';
import { useTranslation } from 'react-i18next';

// components
import Caption from '@/platform/components/Caption';

// styles
import styles from './RoroPanel.module.css';

// utilities
import readAsset from '@/platform/utilities/readAsset';

const ALONE = [
  { caption: 'brand:captions.roroFullColour', directory: 'roro', file: 'roro-horizontal-full-colour.svg' },
  { caption: 'brand:captions.roroFlat', directory: 'roro', file: 'roro-horizontal-flat.svg' },
  { caption: 'brand:captions.roroAlone', directory: 'roro', file: 'roro-horizontal-mono-navy.svg' },
] as const;

const RoroPanel: FC = () => {
  const { t } = useTranslation();

  return (
    <div className={styles.root}>
      <div>
        <div className={`${styles.pair} ${styles.light}`}>
          <img
            alt={t('platform:labels.markOarbit')}
            className={styles.oarbit}
            src={readAsset('oarbit-horizontal-full-colour.svg')}
          />
          <img
            alt={t('platform:labels.markRoro')}
            className={styles.roro}
            src={readAsset('roro-horizontal-full-colour.svg')}
          />
        </div>

        <Caption>{t('brand:captions.roroLockup')}</Caption>
      </div>

      <div>
        <div className={`${styles.pair} ${styles.dark}`}>
          <img
            alt={t('platform:labels.markOarbit')}
            className={styles.oarbit}
            src={readAsset('oarbit-horizontal-reversed.svg')}
          />
          <img
            alt={t('platform:labels.markRoro')}
            className={styles.roro}
            src={readAsset('roro-horizontal-reversed.svg')}
          />
        </div>

        <Caption>{t('brand:captions.roroReversed')}</Caption>
      </div>

      <div>
        <div className={styles.row}>
          {ALONE.map(({ caption, file }) => (
            <div key={file}>
              <div className={styles.tile}>
                <img alt={t(caption)} className={styles.art} src={readAsset(file)} />
              </div>

              <Caption>{t(caption)}</Caption>
            </div>
          ))}
        </div>
      </div>

      <div>
        <div className={styles.credit}>
          <span className={styles.creditLabel}>{t('brand:labels.poweredBy')}</span>
          <img
            alt={t('platform:labels.markRoro')}
            className={styles.roro}
            src={readAsset('roro-horizontal-full-colour.svg')}
          />
        </div>

        <Caption>{t('brand:captions.roroCredit')}</Caption>
      </div>
    </div>
  );
};

RoroPanel.displayName = 'RoroPanel';

export default RoroPanel;
