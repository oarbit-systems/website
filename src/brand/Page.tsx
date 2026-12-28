import { type FC } from 'react';
import { useTranslation } from 'react-i18next';

// components
import Hero from '@/platform/components/Hero';
import AssetsSection from '@/brand/components/AssetsSection';
import ColourSection from '@/brand/components/ColourSection';
import ComponentsSection from '@/brand/components/ComponentsSection';
import GuidelinesSection from '@/brand/components/GuidelinesSection';
import ScaleSection from '@/brand/components/ScaleSection';
import SectionNav from '@/brand/components/SectionNav';
import TypeSection from '@/brand/components/TypeSection';

// hooks
import usePageMeta from '@/platform/hooks/usePageMeta';

/**
 * The kit is the site. There is no separate guidelines document and no
 * checked-in tokens.css: the tokens live in src/platform/constants, this page is drawn
 * with them, and Guidelines offers the same values to copy.
 */
const Page: FC = () => {
  const { t } = useTranslation();

  usePageMeta(t('brand:titles.page'), t('brand:captions.description'));

  return (
    <>
      <Hero eyebrow={t('brand:labels.eyebrow')} lead={t('brand:captions.heroLead')} title={t('brand:headings.hero')} />

      <SectionNav />

      <AssetsSection />
      <ColourSection />
      <TypeSection />
      <ScaleSection />
      <ComponentsSection />
      <GuidelinesSection />
    </>
  );
};

Page.displayName = 'BrandPage';

export default Page;
