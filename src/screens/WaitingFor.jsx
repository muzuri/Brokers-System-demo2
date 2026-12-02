import React from 'react';
import { DCLogic, A, css } from '../lib/dc.jsx';
import Sidebar from '../components/Sidebar.jsx';
import Topbar from '../components/Topbar.jsx';
import Toast from '../components/Toast.jsx';

// Generated from the BrokerDesk design mockup (WaitingFor.dc.html). Logic below is the screen's state and actions;
// view() is the markup. Replace the in-memory sample data with API calls when wiring a backend.
export default class WaitingFor extends DCLogic {
  static screenKey = 'waiting';

  tone(t) { return ({red:'color:#A8261B;background:#FBE9E7',amber:'color:#8A4B08;background:#FCF0DC',green:'color:#1E6B3A;background:#E4F2E8',blue:'color:#174766;background:#E3EDF5',grey:'color:#5B616B;background:#ECEAE3'})[t] || ''; }
  flash(msg) { this.setState({ toast: msg }); clearTimeout(this._t); this._t = setTimeout(() => this.setState({ toast: '' }), 2600); }
  componentWillUnmount() { clearTimeout(this._t); if (this._iv) clearInterval(this._iv); }
  val(e) { return e && e.target ? (e.target.type === 'checkbox' ? e.target.checked : e.target.value) : e; }

  constructor(props) {
    super(props);
    const I = (id, party, who, item, rec, client, days, target, email) => ({ id, party, who, item, rec, client, days, target, email, chased: false });
    this.state = { tab: 'All', q: '', resolved: 0, toast: '', draft: null, items: [
      I(1, 'Insurer', 'Sanlam', 'Approval of repair estimate', 'CLM-0402', 'Rwanda Transport Ltd', 9, 5, 'claims@sanlam.example'),
      I(2, 'Insurer', 'Sanlam', 'Renewal terms for motor fleet', 'REN-1047', 'Rwanda Transport Ltd', 4, 7, 'underwriting@sanlam.example'),
      I(3, 'Insurer', 'Sanlam', 'Endorsement: add vehicle RAD 230 B', 'POL-2026-002', 'Rwanda Transport Ltd', 12, 5, 'underwriting@sanlam.example'),
      I(4, 'Insurer', 'Old Mutual', 'Property renewal quote', 'QR-0987', 'Prime Retail Ltd', 6, 5, 'quotes@britam.example'),
      I(5, 'Insurer', 'Sanlam', 'Commission statement for August', 'SAN-0826-114', 'All clients', 3, 10, 'finance@oldmutual.example'),
      I(6, 'Client', 'Musanze Agro Ltd', 'Signed renewal decision', 'REN-1042', 'Musanze Agro Ltd', 8, 3, 'finance@musanzeagro.example'),
      I(7, 'Client', 'Prime Retail Ltd', 'Proof of address for KYC', 'CL-00305', 'Prime Retail Ltd', 5, 3, 'office@primeretail.example'),
      I(8, 'Client', 'Akagera Resort', 'Instalment 2 payment', 'POL-2026-003', 'Akagera Resort', 2, 7, 'accounts@akageraresort.example'),
      I(9, 'Assessor', 'Kigali Loss Adjusters', 'Assessor report', 'CLM-0402', 'Rwanda Transport Ltd', 5, 7, 'reports@kigalilossadjusters.example'),
      I(10, 'Assessor', 'Kigali Loss Adjusters', 'Fire damage survey', 'CLM-0431', 'Musanze Agro Ltd', 11, 7, 'reports@kigalilossadjusters.example'),
      I(11, 'Service provider', 'Gikondo Motors', 'Final repair invoice', 'CLM-0399', 'Kibagabaga Medical Centre', 4, 5, 'service@gikondomotors.example'),
      I(12, 'Internal', 'Finance team', 'Confirm premium receipt', 'POL-2026-012', 'Karibu Hotels Ltd', 1, 2, 'finance@brokerdesk.example')
    ] };
  }
  openDraft(list) {
    const who = list[0].who;
    const lines = list.map(i => this.t('- ' + i.item + ' (' + i.rec + ', ' + i.client + ') - waiting ' + i.days + ' days')).join('\n');
    this.setState({ draft: { open: true, who: who, ids: list.map(i => i.id), to: list[0].email, subject: this.t('Outstanding items - ' + who), body: this.t('Dear colleagues,\n\nWe are still waiting for the following:\n\n' + lines + '\n\nPlease let us know when we can expect these.\n\nKind regards,\nKevin Rumanyika') } });
  }
  renderVals() {
    const s = this.state;
    const q = s.q.trim().toLowerCase();
    const parties = ['All', 'Insurer', 'Client', 'Assessor', 'Service provider', 'Internal'];
    const matchQ = i => !q || (i.item + ' ' + i.rec + ' ' + i.client + ' ' + i.who).toLowerCase().includes(q);
    const vis = s.items.filter(i => (s.tab === 'All' || i.party === s.tab) && matchQ(i));
    const byWho = {};
    vis.forEach(i => { (byWho[i.who] = byWho[i.who] || []).push(i); });
    const groups = Object.keys(byWho).map(w => {
      const its = byWho[w].sort((a, b) => b.days - a.days);
      return { who: w, party: its[0].party, count: its.length, oldest: its[0].days, chaseAll: () => this.openDraft(its),
        items: its.map(i => Object.assign({}, i, {
          tone: this.tone(i.days > i.target ? 'red' : i.days >= i.target * 0.7 ? 'amber' : 'grey'),
          chase: () => this.openDraft([i]),
          receive: () => { this.setState({ items: this.state.items.filter(x => x.id !== i.id), resolved: this.state.resolved + 1 }); this.flash('Marked as received. The task is back with its owner.'); }
        })) };
    }).sort((a, b) => b.oldest - a.oldest);
    const accent = this.props.accent ?? '#1F5F8B';
    const tabs = parties.map(p => ({ label: p, count: p === 'All' ? s.items.length : s.items.filter(i => i.party === p).length,
      style: p === s.tab ? 'background:' + accent + ';color:#FFFFFF;border-color:' + accent : '',
      pick: () => this.setState({ tab: p }) }));
    const d = s.draft;
    return {
      accent, toast: s.toast, q: s.q, tabs, groups, empty: groups.length === 0,
      m: { total: s.items.length, over: s.items.filter(i => i.days > i.target).length, oldest: s.items.reduce((m, i) => Math.max(m, i.days), 0), resolved: s.resolved },
      draft: d || { open: false },
      setQ: e => this.setState({ q: this.val(e) }),
      setTo: e => this.setState({ draft: Object.assign({}, d, { to: this.val(e) }) }),
      setSubject: e => this.setState({ draft: Object.assign({}, d, { subject: this.val(e) }) }),
      setBody: e => this.setState({ draft: Object.assign({}, d, { body: this.val(e) }) }),
      closeDraft: () => this.setState({ draft: null }),
      sendDraft: () => { this.setState({ draft: null, items: this.state.items.map(i => d.ids.indexOf(i.id) >= 0 ? Object.assign({}, i, { chased: true }) : i) }); this.flash('Chase sent to ' + d.who + ' and logged on ' + d.ids.length + ' record' + (d.ids.length > 1 ? 's' : '')); }
    };
  }

  view(V) {
    return (
      <>
      <div className="w-full h-screen flex font-sans text-[#1B1F24] bg-[#F4F3EF] overflow-hidden relative">
        <Sidebar active="waiting" accent={V.accent} />
        <div className="grow flex flex-col min-w-0">
          <Topbar accent={V.accent} />
          <main className="grow p-[28px_32px] box-border flex flex-col gap-[20px] min-h-0 overflow-auto">
            <div className="flex items-end justify-between gap-[16px]">
              <div className="flex flex-col gap-[4px]">
                <h1 className="m-0 text-[26px] font-semibold tracking-[-0.015em]">
                  Waiting for
                </h1>
                <div className="text-[14px] text-[#5B616B]">
                  Work that is blocked until someone else acts, grouped by who needs to act.
                </div>
              </div>
              <div className="flex gap-[8px] items-center">
                <input type="search" value={V.q ?? ''} onChange={V.setQ} placeholder="Filter by client, record or item" aria-label="Filter waiting items" className="w-[280px]" />
              </div>
            </div>
            <div className="grid grid-cols-[repeat(4,minmax(0,1fr))] gap-[16px]">
              <div className="bg-[#FFFFFF] border border-[#DEDBD2] rounded-[10px] p-[14px_16px]">
                <div className="text-[12px] text-[#5B616B] font-medium">
                  Items waiting
                </div>
                <div className="text-[26px] font-semibold">
                  {V.m?.total}
                </div>
              </div>
              <div className="bg-[#FBE9E7] rounded-[10px] p-[14px_16px]">
                <div className="text-[12px] text-[#A8261B] font-medium">
                  Past service target
                </div>
                <div className="text-[26px] font-semibold text-[#A8261B]">
                  {V.m?.over}
                </div>
              </div>
              <div className="bg-[#FFFFFF] border border-[#DEDBD2] rounded-[10px] p-[14px_16px]">
                <div className="text-[12px] text-[#5B616B] font-medium">
                  Oldest item
                </div>
                <div className="text-[26px] font-semibold">
                  {V.m?.oldest}{" days"}
                </div>
              </div>
              <div className="bg-[#E4F2E8] rounded-[10px] p-[14px_16px]">
                <div className="text-[12px] text-[#1E6B3A] font-medium">
                  Received today
                </div>
                <div className="text-[26px] font-semibold text-[#1E6B3A]">
                  {V.m?.resolved}
                </div>
              </div>
            </div>
            <div role="tablist" aria-label="Waiting on" className="flex gap-[8px]">
              {(V.tabs || []).map((_t, _t_i) => (
                <React.Fragment key={_t_i}>
                  <button role="tab" onClick={_t?.pick} className="rounded-[18px]" style={css(`${_t?.style ?? ''}`)}>
                    {_t?.label}
                    <span className="text-[12px] opacity-[0.8]">
                      {_t?.count}
                    </span>
                  </button>
                </React.Fragment>
              ))}
            </div>
            {V.empty ? (
              <>
                <div className="bg-[#FFFFFF] border border-dashed border-[#DEDBD2] rounded-[12px] p-[48px] text-center text-[#5B616B] text-[15px]">
                  Nothing is waiting here. Good work.
                </div>
              </>
            ) : null}
            <div className="grid grid-cols-[repeat(2,minmax(0,1fr))] gap-[16px] items-start">
              {(V.groups || []).map((_g, _g_i) => (
                <React.Fragment key={_g_i}>
                  <div className="bg-[#FFFFFF] border border-[#DEDBD2] rounded-[12px] overflow-hidden">
                    <div className="flex items-center gap-[10px] p-[14px_18px] border-b border-b-[#DEDBD2]">
                      <div className="grow">
                        <div className="text-[16px] font-semibold">
                          {_g?.who}
                        </div>
                        <div className="text-[13px] text-[#5B616B]">
                          {_g?.party}{" \u00b7 "}{_g?.count}{" items \u00b7 oldest "}{_g?.oldest}{" days"}
                        </div>
                      </div>
                      <button onClick={_g?.chaseAll}>
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                          <rect x="3" y="5" width="18" height="14" rx="2" />
                          <path d="M3 7l9 6 9-6" />
                        </svg>
                        Chase all
                      </button>
                    </div>
                    {(_g?.items || []).map((_it, _it_i) => (
                      <React.Fragment key={_it_i}>
                        <div className="flex items-center gap-[12px] p-[12px_18px] border-t border-t-[#DEDBD2]">
                          <div className="grow min-w-0">
                            <div className="text-[14px] font-medium">
                              {_it?.item}
                            </div>
                            <div className="text-[13px] text-[#5B616B]">
                              <span className="font-mono">
                                {_it?.rec}
                              </span>
                              {" \u00b7 "}{_it?.client}
                            </div>
                            {_it?.chased ? (
                              <>
                                <div className="text-[12px] text-[#1E6B3A] mt-[3px]">
                                  Chased today
                                </div>
                              </>
                            ) : null}
                          </div>
                          <span className="text-[12px] font-medium p-[3px_9px] rounded-[6px] whitespace-nowrap" style={css(`${_it?.tone ?? ''}`)}>
                            {_it?.days}{" days \u00b7 target "}{_it?.target}
                          </span>
                          <button onClick={_it?.chase} aria-label={`Chase ${_it?.who ?? ''} about ${_it?.item ?? ''}`} className="w-[36px] p-0 justify-center">
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                              <rect x="3" y="5" width="18" height="14" rx="2" />
                              <path d="M3 7l9 6 9-6" />
                            </svg>
                          </button>
                          <button onClick={_it?.receive} className="text-[#1E6B3A]">
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                              <circle cx="12" cy="12" r="9" />
                              <path d="M8 12l3 3 5-6" />
                            </svg>
                            Received
                          </button>
                        </div>
                      </React.Fragment>
                    ))}
                  </div>
                </React.Fragment>
              ))}
            </div>
            {V.draft?.open ? (
              <>
                <div className="absolute inset-0 bg-[rgba(27,31,36,0.45)] flex items-center justify-center z-[10]">
                  <div role="dialog" aria-label="Chase email" className="w-[620px] bg-[#FFFFFF] rounded-[16px] p-[24px] flex flex-col gap-[14px]">
                    <div className="flex justify-between items-center">
                      <h2 className="m-0 text-[20px] font-semibold">
                        {"Chase "}{V.draft?.who}
                      </h2>
                      <button onClick={V.closeDraft} aria-label="Close" className="w-[36px] p-0 justify-center">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                          <path d="M6 6l12 12M18 6L6 18" />
                        </svg>
                      </button>
                    </div>
                    <label>
                      To
                      <input value={V.draft?.to ?? ''} onChange={V.setTo} />
                    </label>
                    <label>
                      Subject
                      <input value={V.draft?.subject ?? ''} onChange={V.setSubject} />
                    </label>
                    <label>
                      Message
                      <textarea rows="10" value={V.draft?.body ?? ''} onChange={V.setBody} />
                    </label>
                    <div className="text-[12px] text-[#5B616B]">
                      Sending logs the email on each record and resets its inactivity clock.
                    </div>
                    <div className="flex justify-end gap-[8px]">
                      <button onClick={V.closeDraft}>
                        Cancel
                      </button>
                      <button onClick={V.sendDraft} className="text-[#FFFFFF]" style={css(`background: ${V.accent ?? ''}; border-color: ${V.accent ?? ''}`)}>
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                          <rect x="3" y="5" width="18" height="14" rx="2" />
                          <path d="M3 7l9 6 9-6" />
                        </svg>
                        Send chase
                      </button>
                    </div>
                  </div>
                </div>
              </>
            ) : null}
          </main>
        </div>
        <Toast message={V.toast} />
      </div>
      </>
    );
  }
}
