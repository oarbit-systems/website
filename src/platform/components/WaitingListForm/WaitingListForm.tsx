import { type FC, type FormEvent, useId, useState } from 'react';
import { Trans, useTranslation } from 'react-i18next';
import { LuChevronDown, LuCircleAlert } from 'react-icons/lu';

// components
import Button from '@/platform/components/Button';

// constants
import { COMPANY } from '@/platform/constants';

// styles
import styles from './WaitingListForm.module.css';

// types
import type { Status } from './types';

// utilities
import { isEmailAddress } from './utilities';

const BOAT_TYPE_KEYS = [
  'platform:labels.boatSailingYacht',
  'platform:labels.boatMotorCruiser',
  'platform:labels.boatNarrowboat',
  'platform:labels.boatSomethingElse',
];

const WaitingListForm: FC = () => {
  const { t } = useTranslation();
  const fieldId = useId();
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<Status>('idle');

  const onSubmit = (event: FormEvent<HTMLFormElement>): void => {
    event.preventDefault();

    if (!isEmailAddress(email)) {
      setStatus('invalid');

      return;
    }

    /*
     * TODO: post the address to the waiting list once there is somewhere to
     * post it to. Until then the form says plainly that nothing was sent and
     * points at an address a person reads, rather than claiming a place on a
     * list that does not exist yet.
     */
    setStatus('noted');
  };

  return (
    <form className={styles.root} noValidate onSubmit={onSubmit}>
      <div>
        <label className={styles.label} htmlFor={`${fieldId}-email`}>
          {t('platform:labels.email')}
        </label>

        <input
          aria-describedby={status === 'invalid' ? `${fieldId}-message` : undefined}
          aria-invalid={status === 'invalid'}
          autoComplete="email"
          className={[styles.field, status === 'invalid' && styles.invalid].filter(Boolean).join(' ')}
          id={`${fieldId}-email`}
          name="email"
          onChange={(event) => {
            setEmail(event.target.value);
            setStatus('idle');
          }}
          placeholder={t('platform:placeholders.email')}
          type="email"
          value={email}
        />

        {/* The error says what to do, in words beside the field, never by colour alone. */}
        {status === 'invalid' && (
          <p className={styles.message} id={`${fieldId}-message`}>
            <LuCircleAlert aria-hidden="true" className={styles.errorIcon} focusable="false" size={16} />
            {t('platform:captions.emailInvalid')}
          </p>
        )}
      </div>

      <div>
        <label className={styles.label} htmlFor={`${fieldId}-boat`}>
          {t('platform:labels.boatType')}
        </label>

        {/*
         * The browser's own arrow sits hard against the edge and ignores the
         * field's padding, so the select is stripped back and given one that
         * follows the rest of the icons.
         */}
        <div className={styles.control}>
          <select className={`${styles.field} ${styles.select}`} id={`${fieldId}-boat`} name="boat">
            {BOAT_TYPE_KEYS.map((key) => (
              <option key={key}>{t(key)}</option>
            ))}
          </select>

          <LuChevronDown aria-hidden="true" className={styles.chevron} focusable="false" size={18} />
        </div>
      </div>

      <div className={styles.submit}>
        <Button type="submit">{t('platform:labels.joinWaitingList')}</Button>
      </div>

      <p aria-live="polite" className={styles.confirmation} role="status">
        {status === 'noted' && (
          <Trans
            components={{ email: <a href={`mailto:${COMPANY.email}`} /> }}
            i18nKey="platform:captions.waitingListClosed"
            values={{ email: COMPANY.email }}
          />
        )}
      </p>
    </form>
  );
};

WaitingListForm.displayName = 'WaitingListForm';

export default WaitingListForm;
