import { type FC } from 'react';
import { useTranslation } from 'react-i18next';

// enums
import { BrandEnum } from '@/platform/enums';

// styles
import styles from './Logo.module.css';

// types
import type { Props } from './types';

// utilities
import { readLogo } from './utilities';

const LABEL_KEYS: Record<BrandEnum, string> = {
  [BrandEnum.Blueprint]: 'platform:labels.markBlueprint',
  [BrandEnum.Oarbit]: 'platform:labels.markOarbit',
  [BrandEnum.Roro]: 'platform:labels.markRoro',
};

const Logo: FC<Props> = ({ brand = BrandEnum.Oarbit, height = 36, onNavy = false, variant = 'horizontal' }) => {
  const { t } = useTranslation();
  const label = t(LABEL_KEYS[brand]);

  if (onNavy) {
    return <img alt={label} src={readLogo(brand, variant, true)} style={{ height }} />;
  }

  return (
    <>
      <img alt={label} className={styles.onLight} src={readLogo(brand, variant, false)} style={{ height }} />
      <img alt={label} className={styles.onDark} src={readLogo(brand, variant, true)} style={{ height }} />
    </>
  );
};

Logo.displayName = 'Logo';

export default Logo;
