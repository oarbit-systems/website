import { type FC, useMemo } from 'react';
import { Trans, useTranslation } from 'react-i18next';

// components
import CodeBlock from '@/platform/components/CodeBlock';
import Panel from '@/platform/components/Panel';
import Section from '@/platform/components/Section';

// styles
import styles from './GuidelinesSection.module.css';

// utilities
import createTokensCss from '@/platform/utilities/createTokensCss';
import createTokensJson from '@/platform/utilities/createTokensJson';

const GuidelinesSection: FC = () => {
  const { t } = useTranslation();
  const tokensCss = useMemo(() => createTokensCss(t), [t]);
  const tokensJson = useMemo(() => createTokensJson(t), [t]);

  return (
    <Section
      id="guidelines"
      lead={t('brand:captions.guidelinesLead')}
      size="title"
      title={t('brand:headings.guidelines')}
    >
      <Panel title={t('brand:headings.mark')}>
        <div className={styles.prose}>
          <p>{t('brand:captions.markProse')}</p>

          <ul>
            <li>{t('brand:captions.markBow')}</li>
            <li>{t('brand:captions.markNode')}</li>
            <li>{t('brand:captions.markWordmark')}</li>
          </ul>
        </div>
      </Panel>

      <Panel title={t('brand:headings.choosingALogo')}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th>{t('brand:labels.tableSituation')}</th>
              <th>{t('brand:labels.tableUse')}</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>{t('brand:labels.whenLight')}</td>
              <td>{t('brand:labels.useFullColour')}</td>
            </tr>
            <tr>
              <td>{t('brand:labels.whenDark')}</td>
              <td>{t('brand:labels.useReversed')}</td>
            </tr>
            <tr>
              <td>{t('brand:labels.whenEmbroidery')}</td>
              <td>{t('brand:labels.useFlat')}</td>
            </tr>
            <tr>
              <td>{t('brand:labels.whenOneColour')}</td>
              <td>{t('brand:labels.useMono')}</td>
            </tr>
            <tr>
              <td>{t('brand:labels.whenScreen')}</td>
              <td>{t('brand:labels.useAppIcon')}</td>
            </tr>
          </tbody>
        </table>
      </Panel>

      <Panel title={t('brand:headings.clearSpace')}>
        <div className={styles.prose}>
          <ul>
            <li>{t('brand:captions.clearSpaceNodes')}</li>
            <li>{t('brand:captions.clearSpaceMark')}</li>
            <li>{t('brand:captions.clearSpaceHorizontal')}</li>
            <li>{t('brand:captions.clearSpaceApp')}</li>
            <li>{t('brand:captions.clearSpaceFavicon')}</li>
          </ul>

          <p>{t('brand:captions.clearSpaceCropped')}</p>
        </div>
      </Panel>

      <Panel title={t('brand:headings.voice')}>
        <div className={styles.prose}>
          <p>{t('brand:captions.voiceProse')}</p>

          <ul>
            <li>{t('brand:captions.voiceOrder')}</li>
            <li>{t('brand:captions.voiceWords')}</li>
            <li>{t('brand:captions.voiceSource')}</li>
            <li>{t('brand:captions.voiceSafety')}</li>
          </ul>
        </div>
      </Panel>

      <Panel note={t('brand:captions.roroNote')} title={t('brand:headings.roroInside')}>
        <div className={styles.prose}>
          <ul>
            <li>{t('brand:captions.roroWhoLeads')}</li>
            <li>{t('brand:captions.roroSubject')}</li>
            <li>{t('brand:captions.roroTogether')}</li>
            <li>{t('brand:captions.roroSpace')}</li>
            <li>{t('brand:captions.roroNode')}</li>
            <li>{t('brand:captions.roroClearSpace')}</li>
          </ul>
        </div>
      </Panel>

      <Panel note={t('brand:captions.blueprintNote')} title={t('brand:headings.blueprint')}>
        <div className={styles.prose}>
          <p>{t('brand:captions.blueprintProse')}</p>

          <ul>
            <li>{t('brand:captions.blueprintBlueprint')}</li>
            <li>{t('brand:captions.blueprintOarbit')}</li>
            <li>{t('brand:captions.blueprintRoro')}</li>
          </ul>

          <p>{t('brand:captions.blueprintLineDrawing')}</p>

          <p>{t('brand:captions.blueprintClear')}</p>
        </div>
      </Panel>

      <Panel title={t('brand:headings.icons')}>
        <div className={styles.prose}>
          <p>
            <Trans
              components={{ lucide: <a href="https://lucide.dev" rel="noreferrer" target="_blank" /> }}
              i18nKey="brand:captions.iconsProse"
            />
          </p>
        </div>
      </Panel>

      <Panel title={t('brand:headings.whatToAvoid')}>
        <div className={styles.prose}>
          <ul className={styles.avoid}>
            <li>{t('brand:captions.avoidLogo')}</li>
            <li>{t('brand:captions.avoidNodes')}</li>
            <li>{t('brand:captions.avoidOnDark')}</li>
            <li>{t('brand:captions.avoidRetyping')}</li>
            <li>{t('brand:captions.avoidWhiteOnOrange')}</li>
          </ul>
        </div>
      </Panel>

      <Panel note={t('brand:captions.tokensNote')} title={t('brand:headings.takeTheTokens')}>
        <div className={styles.downloads}>
          <CodeBlock code={tokensCss} filename="tokens.css" />
          <CodeBlock code={tokensJson} filename="tokens.json" />
        </div>
      </Panel>
    </Section>
  );
};

GuidelinesSection.displayName = 'GuidelinesSection';

export default GuidelinesSection;
