import { useTranslation } from 'react-i18next';
import { env } from '@/lib/env';

/** Gold-cornered promo pointing court owners and staff to the LN BADMINTON app. */
export const OwnerAppBanner = () => {
  const { t } = useTranslation();
  return (
    <a
      href={env.ownerAppUrl}
      target="_blank"
      rel="noreferrer"
      className="bg-surface relative block w-full overflow-hidden rounded-[var(--radius-card)] px-6 py-5 text-center shadow-[var(--shadow-card)]"
    >
      <span
        aria-hidden
        className="bg-accent-gold/90 absolute top-0 left-0 h-full w-14 [clip-path:polygon(0_0,100%_0,0_100%)]"
      />
      <span
        aria-hidden
        className="bg-accent-gold/90 absolute right-0 bottom-0 h-full w-14 [clip-path:polygon(100%_100%,100%_0,0_100%)]"
      />
      <span className="text-brand-600 relative text-[15px] leading-6 font-semibold underline decoration-1 underline-offset-4">
        {t('auth.login.ownerBanner')}
      </span>
    </a>
  );
};
