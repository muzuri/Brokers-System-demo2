import React from 'react';
import { css } from '../lib/dc.jsx';
import { useTranslate } from '../i18n/index.jsx';

// Toast notification shown at the bottom of a screen.
export default function Toast({ message }) {
  const t = useTranslate();
  const V = { toast: t(message) };
  if (!message) return null;
  return (
    <>
      <div role="status" className="absolute bottom-[24px] left-1/2 -translate-x-1/2 bg-[#1B1F24] text-[#FFFFFF] p-[12px_18px] rounded-[10px] text-[14px] flex items-center gap-[10px] shadow-[0_8px_24px_rgba(0,0,0,0.18)] z-[30]">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <circle cx="12" cy="12" r="9" />
          <path d="M8 12l3 3 5-6" />
        </svg>
        <span>
          {V.toast}
        </span>
      </div>
    </>
  );
}
