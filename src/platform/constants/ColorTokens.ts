// types
import type { ColorToken } from '@/platform/types';

/** Every usage is a translation key, read through t() on the brand page. */

export const COLOR_TOKENS: ColorToken[] = [
  {
    name: 'navy',
    usage: 'brand:captions.tokenNavy',
    value: {
      light: '#0F2236',
    },
  },
  {
    name: 'ocean',
    usage: 'brand:captions.tokenOcean',
    value: {
      light: '#2E6C9E',
    },
  },
  {
    name: 'amber',
    usage: 'brand:captions.tokenAmber',
    value: {
      light: '#FFB055',
    },
  },
  {
    name: 'orange',
    usage: 'brand:captions.tokenOrange',
    value: {
      light: '#E8650F',
    },
  },
  {
    name: 'sky',
    usage: 'brand:captions.tokenSky',
    value: {
      light: '#CFE8FA',
    },
  },
  {
    name: 'harbour',
    usage: 'brand:captions.tokenHarbour',
    value: {
      light: '#5FA3D6',
    },
  },
  {
    name: 'surface',
    usage: 'brand:captions.tokenSurface',
    value: {
      light: '#FFFFFF',
      dark: '#0F2236',
    },
  },
  {
    name: 'surface-raised',
    usage: 'brand:captions.tokenSurfaceRaised',
    value: {
      light: '#EEF3F7',
      dark: '#17304A',
    },
  },
  {
    name: 'ink',
    usage: 'brand:captions.tokenInk',
    value: {
      light: '#0F2236',
      dark: '#F4F8FB',
    },
  },
  {
    name: 'ink-muted',
    usage: 'brand:captions.tokenInkMuted',
    value: {
      light: '#4A6075',
      dark: '#A9BECF',
    },
  },
  {
    name: 'line',
    usage: 'brand:captions.tokenLine',
    value: {
      light: '#C5D3DE',
      dark: '#2C4A66',
    },
  },
  {
    name: 'link',
    usage: 'brand:captions.tokenLink',
    value: {
      light: '#2E6C9E',
      dark: '#8CC4EC',
    },
  },
  {
    name: 'accent-text',
    usage: 'brand:captions.tokenAccentText',
    value: {
      light: '#B34700',
      dark: '#FFB055',
    },
  },
  {
    name: 'error',
    usage: 'brand:captions.tokenError',
    value: {
      light: '#B3261E',
      dark: '#FF8A80',
    },
  },
];
