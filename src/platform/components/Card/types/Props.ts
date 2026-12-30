// enums
import type { BrandEnum, GlyphEnum } from '@/platform/enums';

// types
import type { ReactNode } from 'react';

interface Props {
  children: ReactNode;
  /** A one-word mark above the title, in accent-text. Used for step numbers. */
  eyebrow?: string;
  icon?: GlyphEnum;
  linkLabel?: string;
  /** Says where the link goes, for when its visible label is too short to. */
  linkName?: string;
  linkTo?: string;
  /** A product or model's own logo, set beside the title in place of an icon. */
  logo?: BrandEnum;
  /** A descriptor under the title, for what the thing named in it is. */
  subtitle?: string;
  title: string;
}

export default Props;
