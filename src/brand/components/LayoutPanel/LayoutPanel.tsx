import { type FC } from 'react';
import { useTranslation } from 'react-i18next';

// components
import Caption from '@/platform/components/Caption';

// styles
import styles from './LayoutPanel.module.css';

const BREAKPOINTS = [
  { detail: 'brand:captions.breakpointPhone', name: 'Under 640' },
  { detail: 'brand:captions.breakpointTablet', name: '640 to 960' },
  { detail: 'brand:captions.breakpointLaptop', name: '960 to 1280' },
  { detail: 'brand:captions.breakpointLarge', name: '1280 up' },
];

const LayoutPanel: FC = () => {
  const { t } = useTranslation();

  return (
    <div className={styles.root}>
      <div aria-hidden="true" className={styles.columns}>
        {Array.from({ length: 12 }, (_value, index) => (
          <div className={styles.column} key={index} />
        ))}
      </div>

      <Caption>{t('brand:captions.layoutGrid')}</Caption>

      <div className={styles.breakpoints}>
        {BREAKPOINTS.map(({ detail, name }) => (
          <div className={styles.breakpoint} key={name}>
            <b className={styles.name}>{name}</b>
            <span className={styles.detail}>{t(detail)}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

LayoutPanel.displayName = 'LayoutPanel';

export default LayoutPanel;
