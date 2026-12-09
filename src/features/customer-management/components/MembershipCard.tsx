import React, { memo } from 'react';
import { useTranslation } from 'react-i18next';
import { Crown, Calendar, Sparkles, Award } from 'lucide-react';
import type { Customer } from '../types/customer';
import { MEMBER_TYPE_CONFIG } from '../constants/customer-status';
import { cn } from '@/lib/utils';
import dayjs from '@/lib/dayjs';

interface MembershipCardProps {
  customer: Customer;
}

export const MembershipCard: React.FC<MembershipCardProps> = memo(({ customer }) => {
  const { t } = useTranslation();
  const memberCfg = MEMBER_TYPE_CONFIG[customer.memberType];

  const formattedJoinDate = customer.joinDate ? dayjs(customer.joinDate).format('DD/MM/YYYY') : '—';
  const formattedExpireDate = customer.expireDate
    ? dayjs(customer.expireDate).format('DD/MM/YYYY')
    : 'Vô thời hạn';

  return (
    <div
      className={cn(
        'relative flex min-h-[220px] flex-col justify-between overflow-hidden rounded-2xl bg-gradient-to-br p-6 text-white shadow-lg',
        memberCfg.cardGradient,
      )}
    >
      {/* Decorative background badges */}
      <div className="pointer-events-none absolute -right-6 -bottom-6 opacity-15">
        <Crown className="size-44" />
      </div>

      {/* Top Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="grid size-8 place-items-center rounded-lg bg-white/20 backdrop-blur-md">
            <Award className="size-5 text-white" />
          </div>
          <span className="text-xs font-extrabold tracking-wider uppercase opacity-90">
            LN BADMINTON
          </span>
        </div>

        <span className="flex items-center gap-1 rounded-full bg-white/20 px-2.5 py-1 text-xs font-bold tracking-wider uppercase backdrop-blur-md">
          <Sparkles className="size-3 text-yellow-300" />
          {memberCfg.labelVi}
        </span>
      </div>

      {/* Middle Code & Name */}
      <div className="my-4 space-y-1">
        <p className="font-mono text-xs tracking-widest uppercase opacity-75">MÃ THẺ THÀNH VIÊN</p>
        <p className="font-mono text-xl font-black tracking-widest sm:text-2xl">
          {customer.customerCode}
        </p>
        <p className="truncate text-sm font-bold opacity-95 sm:text-base">{customer.fullName}</p>
      </div>

      {/* Bottom Dates */}
      <div className="flex items-center justify-between border-t border-white/20 pt-3 text-xs">
        <div>
          <span className="block text-[10px] font-semibold uppercase opacity-75">
            {t('customer.membership.joinDate', 'Ngày gia nhập')}
          </span>
          <span className="font-mono font-bold">{formattedJoinDate}</span>
        </div>

        <div className="text-right">
          <span className="block text-[10px] font-semibold uppercase opacity-75">
            {t('customer.membership.expireDate', 'Ngày hết hạn')}
          </span>
          <span className="flex items-center justify-end gap-1 font-mono font-bold">
            <Calendar className="size-3 text-white/80" />
            {formattedExpireDate}
          </span>
        </div>
      </div>
    </div>
  );
});

MembershipCard.displayName = 'MembershipCard';
