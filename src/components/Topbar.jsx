import React from 'react';
import { css } from '../lib/dc.jsx';
import { LanguageSwitcher, useTranslate } from '../i18n/index.jsx';

// Top bar with global search, approvals, notifications and the signed-in user.
export default function Topbar({ accent = '#1F5F8B' }) {
  const V = { accent };
  const t = useTranslate();
  return t(
    <header className="h-[64px] shrink-0 flex items-center gap-[16px] p-[0_32px] border-b border-b-[#DEDBD2] bg-[#FFFFFF]">
      <div className="grow max-w-[560px] flex items-center gap-[8px] h-[38px] p-[0_12px] border border-[#DEDBD2] rounded-[8px] text-[#5B616B] bg-[#F4F3EF]">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <circle cx="11" cy="11" r="6" />
          <path d="M20 20l-4.5-4.5" />
        </svg>
        <input type="search" placeholder="Search clients, policies, claims or plate number" aria-label="Global search" className="grow border-0 bg-transparent h-[34px] p-0" />
      </div>
      <div className="ml-auto flex items-center gap-[8px]">
        <LanguageSwitcher accent={V.accent} className="mr-[4px]" />
        <button aria-label="Approvals, 2 pending" className="relative w-[40px] h-[40px] p-0 border-0 bg-transparent justify-center">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <circle cx="12" cy="12" r="9" />
            <path d="M8 12l3 3 5-6" />
          </svg>
          <span className="absolute top-[6px] right-[5px] text-[10px] font-semibold text-[#FFFFFF] rounded-[8px] p-[0_5px]" style={css(`background: ${V.accent ?? ''}`)}>
            2
          </span>
        </button>
        <button aria-label="Notifications, 3 unread" className="relative w-[40px] h-[40px] p-0 border-0 bg-transparent justify-center">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M6 16v-5a6 6 0 0 1 12 0v5l2 2H4z" />
            <path d="M10 20a2 2 0 0 0 4 0" />
          </svg>
          <span className="absolute top-[6px] right-[5px] text-[10px] font-semibold bg-[#A8261B] text-[#FFFFFF] rounded-[8px] p-[0_5px]">
            3
          </span>
        </button>
        <div className="flex items-center gap-[10px] pl-[12px] border-l border-l-[#DEDBD2]">
          <div className="w-[34px] h-[34px] rounded-full bg-[#E3EDF5] text-[#174766] flex items-center justify-center text-[13px] font-semibold">
            KR
          </div>
          <div>
            <div className="text-[13px] font-medium">
              Kevin Rumanyika
            </div>
            <div className="text-[12px] text-[#5B616B]">
              Account executive
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
