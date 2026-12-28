// types
import type { TypeGroup } from '@/platform/types';

/** Every name, sample and usage is a translation key, read through t() on the brand page. */

export const TYPE_GROUPS: TypeGroup[] = [
  {
    family: 'display',
    name: 'brand:labels.typeGroupHeadings',
    styles: [
      {
        fontSize: '56px',
        fontWeight: 600,
        letterSpacing: '-0.02em',
        lineHeight: '60px',
        name: 'display',
        sample: 'brand:labels.sampleDisplay',
        usage: 'brand:captions.tokenTextDisplay',
      },
      {
        fontSize: '32px',
        fontWeight: 600,
        letterSpacing: '-0.01em',
        lineHeight: '40px',
        name: 'title',
        sample: 'brand:labels.sampleTitle',
        usage: 'brand:captions.tokenTextTitle',
      },
      {
        fontSize: '20px',
        fontWeight: 600,
        lineHeight: '28px',
        name: 'heading',
        sample: 'brand:labels.sampleHeading',
        usage: 'brand:captions.tokenTextHeading',
      },
    ],
  },
  {
    family: 'text',
    name: 'brand:labels.typeGroupText',
    styles: [
      {
        fontSize: '18px',
        fontWeight: 400,
        lineHeight: '28px',
        name: 'body-large',
        sample: 'brand:labels.sampleBodyLarge',
        usage: 'brand:captions.tokenTextBodyLarge',
      },
      {
        fontSize: '16px',
        fontWeight: 400,
        lineHeight: '24px',
        name: 'body',
        sample: 'brand:labels.sampleBody',
        usage: 'brand:captions.tokenTextBody',
      },
      {
        fontSize: '14px',
        fontWeight: 600,
        lineHeight: '20px',
        name: 'label',
        sample: 'brand:labels.sampleLabel',
        usage: 'brand:captions.tokenTextLabel',
      },
      {
        fontSize: '13px',
        fontWeight: 400,
        lineHeight: '18px',
        name: 'caption',
        sample: 'brand:labels.sampleCaption',
        usage: 'brand:captions.tokenTextCaption',
      },
    ],
  },
  {
    family: 'display',
    name: 'brand:labels.typeGroupWebsite',
    styles: [
      {
        fontSize: '64px',
        fontWeight: 600,
        letterSpacing: '-0.02em',
        lineHeight: '68px',
        name: 'web-hero',
        sample: 'brand:labels.sampleWebHero',
        smallFontSize: '40px',
        smallLineHeight: '44px',
        usage: 'brand:captions.tokenWebHero',
      },
      {
        fontSize: '40px',
        fontWeight: 600,
        letterSpacing: '-0.01em',
        lineHeight: '48px',
        name: 'web-h2',
        sample: 'brand:labels.sampleWebH2',
        smallFontSize: '30px',
        smallLineHeight: '36px',
        usage: 'brand:captions.tokenWebH2',
      },
      {
        fontSize: '24px',
        fontWeight: 600,
        lineHeight: '32px',
        name: 'web-h3',
        sample: 'brand:labels.sampleWebH3',
        usage: 'brand:captions.tokenWebH3',
      },
      {
        fontSize: '20px',
        fontWeight: 400,
        lineHeight: '30px',
        name: 'web-lead',
        sample: 'brand:labels.sampleWebLead',
        usage: 'brand:captions.tokenWebLead',
      },
    ],
  },
];
