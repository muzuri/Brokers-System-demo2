import React from 'react';
import { DCLogic, A, css } from '../lib/dc.jsx';

// Generated from the BrokerDesk design mockup (Sidebar.dc.html). Logic below is the screen's state and actions;
// view() is the markup. Replace the in-memory sample data with API calls when wiring a backend.
export default class Sidebar extends DCLogic {

  renderVals() {
    const accent = this.props.accent ?? '#1F5F8B';
    const active = this.props.active ?? 'myday';
    const base = 'display:flex;align-items:center;gap:10px;padding:7px 12px;border-radius:8px;font-size:14px;text-decoration:none;';
    const st = {};
    ['myday', 'waiting', 'clients', 'onboarding', 'needs', 'pipeline', 'tenders', 'quotes', 'policies', 'renewals', 'claims', 'complaints', 'commission', 'offboarding', 'dashboard', 'admin'].forEach(k => { st[k] = base + (k === active ? 'background:#FFFFFF;color:' + accent + ';font-weight:600' : 'color:#1B1F24'); });
    return { accent, st };
  }

  view(V) {
    return (
      <>
      <nav aria-label="Main" className="w-[232px] h-screen shrink-0 bg-[#ECEAE3] border-r border-r-[#DEDBD2] p-[16px_12px] box-border flex flex-col gap-[1px] font-sans text-[#1B1F24]">
        <div className="flex items-center gap-[10px] p-[4px_12px_8px]">
          <div className="w-[30px] h-[30px] rounded-[8px] text-[#FFFFFF] flex items-center justify-center font-semibold text-[14px]" style={css(`background: ${V.accent ?? ''}`)}>
            B
          </div>
          <div className="text-[16px] font-semibold tracking-[-0.01em]">
            BrokerDesk
          </div>
        </div>
        <div className="text-[11px] font-semibold tracking-[0.06em] uppercase text-[#5B616B] p-[12px_12px_4px]">
          Work
        </div>
        <A href="Main.dc.html" style={css(`${V.st?.myday ?? ''}`)}>
          <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <circle cx="12" cy="12" r="4" />
            <path d="M12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.5 1.5M17.5 17.5L19 19M5 19l1.5-1.5M17.5 6.5L19 5" />
          </svg>
          <span>
            My day
          </span>
          <span className="ml-auto text-[11px] font-semibold text-[#A8261B] bg-[#FBE9E7] p-[1px_7px] rounded-[10px]">
            12
          </span>
        </A>
        <A href="WaitingFor.dc.html" style={css(`${V.st?.waiting ?? ''}`)}>
          <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <circle cx="12" cy="12" r="9" />
            <path d="M12 7v5l3 2" />
          </svg>
          <span>
            Waiting for
          </span>
        </A>
        <div className="text-[11px] font-semibold tracking-[0.06em] uppercase text-[#5B616B] p-[12px_12px_4px]">
          Clients and sales
        </div>
        <A href="ClientList.dc.html" style={css(`${V.st?.clients ?? ''}`)}>
          <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <circle cx="9" cy="8" r="3" />
            <path d="M3 20c0-3 3-5 6-5s6 2 6 5M16 5a3 3 0 0 1 0 6M18 15c2 .6 3 2.5 3 5" />
          </svg>
          <span>
            Clients
          </span>
        </A>
        <A href="Onboarding.dc.html" style={css(`${V.st?.onboarding ?? ''}`)}>
          <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z" />
            <path d="M9 12l2 2 4-4" />
          </svg>
          <span>
            Onboarding and KYC
          </span>
          <span className="ml-auto text-[10px] font-semibold text-[#5B616B] border border-[#DEDBD2] p-[0_5px] rounded-[4px]">
            P2
          </span>
        </A>
        <A href="NeedsAssessment.dc.html" style={css(`${V.st?.needs ?? ''}`)}>
          <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <rect x="5" y="4" width="14" height="17" rx="2" />
            <path d="M9 4h6v3H9zM9 12h6M9 16h4" />
          </svg>
          <span>
            Needs assessment
          </span>
          <span className="ml-auto text-[10px] font-semibold text-[#5B616B] border border-[#DEDBD2] p-[0_5px] rounded-[4px]">
            P2
          </span>
        </A>
        <A href="Pipeline.dc.html" style={css(`${V.st?.pipeline ?? ''}`)}>
          <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <circle cx="12" cy="12" r="9" />
            <circle cx="12" cy="12" r="5" />
            <circle cx="12" cy="12" r="1" />
          </svg>
          <span>
            Pipeline
          </span>
          <span className="ml-auto text-[10px] font-semibold text-[#5B616B] border border-[#DEDBD2] p-[0_5px] rounded-[4px]">
            P2
          </span>
        </A>
        <A href="Tender.dc.html" style={css(`${V.st?.tenders ?? ''}`)}>
          <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M7 3h7l5 5v13H7z" />
            <path d="M14 3v5h5" />
          </svg>
          <span>
            Tenders
          </span>
          <span className="ml-auto text-[10px] font-semibold text-[#5B616B] border border-[#DEDBD2] p-[0_5px] rounded-[4px]">
            P2
          </span>
        </A>
        <div className="text-[11px] font-semibold tracking-[0.06em] uppercase text-[#5B616B] p-[12px_12px_4px]">
          Insurance
        </div>
        <A href="QuoteComparison.dc.html" style={css(`${V.st?.quotes ?? ''}`)}>
          <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M12 4v16M5 8h14M8 20h8M5 8l-3 6h6zM19 8l-3 6h6z" />
          </svg>
          <span>
            Quotes
          </span>
        </A>
        <A href="Policies.dc.html" style={css(`${V.st?.policies ?? ''}`)}>
          <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M12 3l9 5-9 5-9-5z" />
            <path d="M3 13l9 5 9-5" />
          </svg>
          <span>
            Policy management
          </span>
        </A>
        <A href="Renewals.dc.html" style={css(`${V.st?.renewals ?? ''}`)}>
          <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M20 11a8 8 0 1 0-2.3 5.7" />
            <path d="M20 4v7h-7" />
          </svg>
          <span>
            Renewals
          </span>
        </A>
        <A href="ClaimDetail.dc.html" style={css(`${V.st?.claims ?? ''}`)}>
          <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M12 3l10 18H2z" />
            <path d="M12 10v4M12 17v.5" />
          </svg>
          <span>
            Claims
          </span>
        </A>
        <div className="text-[11px] font-semibold tracking-[0.06em] uppercase text-[#5B616B] p-[12px_12px_4px]">
          Service and finance
        </div>
        <A href="Complaints.dc.html" style={css(`${V.st?.complaints ?? ''}`)}>
          <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M4 5h16v11H9l-5 4z" />
          </svg>
          <span>
            Complaints
          </span>
          <span className="ml-auto text-[10px] font-semibold text-[#5B616B] border border-[#DEDBD2] p-[0_5px] rounded-[4px]">
            P2
          </span>
        </A>
        <A href="Commission.dc.html" style={css(`${V.st?.commission ?? ''}`)}>
          <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <ellipse cx="12" cy="6" rx="7" ry="3" />
            <path d="M5 6v6c0 1.7 3.1 3 7 3s7-1.3 7-3V6M5 12v6c0 1.7 3.1 3 7 3s7-1.3 7-3v-6" />
          </svg>
          <span>
            Commission
          </span>
          <span className="ml-auto text-[10px] font-semibold text-[#5B616B] border border-[#DEDBD2] p-[0_5px] rounded-[4px]">
            P3
          </span>
        </A>
        <A href="Offboarding.dc.html" style={css(`${V.st?.offboarding ?? ''}`)}>
          <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M14 4h5v16h-5M10 8l-4 4 4 4M6 12h10" />
          </svg>
          <span>
            Offboarding
          </span>
          <span className="ml-auto text-[10px] font-semibold text-[#5B616B] border border-[#DEDBD2] p-[0_5px] rounded-[4px]">
            P3
          </span>
        </A>
        <div className="text-[11px] font-semibold tracking-[0.06em] uppercase text-[#5B616B] p-[12px_12px_4px]">
          Insight and admin
        </div>
        <A href="Dashboard.dc.html" style={css(`${V.st?.dashboard ?? ''}`)}>
          <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M4 20V10M10 20V4M16 20v-7M3 20h18" />
          </svg>
          <span>
            Dashboards
          </span>
        </A>
        <A href="Admin.dc.html" style={css(`${V.st?.admin ?? ''}`)}>
          <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <circle cx="12" cy="12" r="3" />
            <path d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M5 19l2-2M17 7l2-2" />
          </svg>
          <span>
            Admin
          </span>
        </A>
        <A href="Login.dc.html" className="mt-auto flex items-center gap-[10px] p-[8px_12px] rounded-[8px] text-[14px] no-underline text-[#5B616B]">
          <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M9 4H5v16h4M16 8l4 4-4 4M20 12H9" />
          </svg>
          <span>
            Sign out
          </span>
          <span className="ml-auto text-[12px]">
            Kigali
          </span>
        </A>
      </nav>
      </>
    );
  }
}
