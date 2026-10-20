import React from 'react';
import { DCLogic, A, css } from '../lib/dc.jsx';
import Sidebar from '../components/Sidebar.jsx';
import Topbar from '../components/Topbar.jsx';
import Toast from '../components/Toast.jsx';

// Generated from the BrokerDesk design mockup (NeedsAssessment.dc.html). Logic below is the screen's state and actions;
// view() is the markup. Replace the in-memory sample data with API calls when wiring a backend.
export default class NeedsAssessment extends DCLogic {
  static screenKey = 'needs';

  tone(t) { return ({red:'color:#A8261B;background:#FBE9E7',amber:'color:#8A4B08;background:#FCF0DC',green:'color:#1E6B3A;background:#E4F2E8',blue:'color:#174766;background:#E3EDF5',grey:'color:#5B616B;background:#ECEAE3'})[t] || ''; }
  flash(msg) { this.setState({ toast: msg }); clearTimeout(this._t); this._t = setTimeout(() => this.setState({ toast: '' }), 2600); }
  componentWillUnmount() { clearTimeout(this._t); if (this._iv) clearInterval(this._iv); }
  val(e) { return e && e.target ? (e.target.type === 'checkbox' ? e.target.checked : e.target.value) : e; }

  constructor(props) {
    super(props);
    const R = (id, type, cls, desc, insurer, sum, priority) => ({ id, type, cls, desc, insurer, sum, priority });
    this.state = { toast: '', view: 'edit', nextId: 9, rationale: 'Your contractors all risk and liability covers are sound. The main gaps are professional indemnity for your in-house design team and cyber cover for the site-management platform. We recommend quoting both before the December renewal.',
      rows: [R(1, 'Existing cover', 'Contractors all risk', 'All sites, annual policy', 'Britam', 9500000000, 'Medium'), R(2, 'Existing cover', 'Public liability', 'RWF 1B limit', 'Radiant', 1000000000, 'Medium'), R(3, 'Existing cover', 'Motor fleet', '38 vehicles and 6 cranes', 'Sanlam', 1350000000, 'Low'),
        R(4, 'Exposure', 'Property', 'New Kicukiro depot opens Jan 2027', '', 2800000000, 'High'), R(5, 'Gap', 'Professional indemnity', 'In-house design team, no PI cover', '', 500000000, 'High'), R(6, 'Gap', 'Cyber', 'Site-management platform holds client data', '', 300000000, 'High'),
        R(7, 'Recommendation', 'Directors and officers', 'Consider D&O ahead of planned investor round', '', 500000000, 'Medium'), R(8, 'Exposure', 'Employee benefits', '140 staff, no group accident cover', '', 0, 'Low')] };
  }
  renderVals() {
    const s = this.state, accent = this.props.accent ?? '#1F5F8B';
    const tint = { 'Gap': 'background:#FDF6F5', 'Recommendation': 'background:#F5F9FC' };
    const rows = s.rows.map(r => { const set = {}; ['type', 'cls', 'desc', 'insurer', 'sum', 'priority'].forEach(k => set[k] = e => this.setState({ rows: this.state.rows.map(x => x.id === r.id ? Object.assign({}, x, { [k]: this.val(e) }) : x) }));
      return Object.assign({}, r, { set: set, rowStyle: tint[r.type] || '', remove: () => this.setState({ rows: this.state.rows.filter(x => x.id !== r.id) }) }); });
    const c = t => s.rows.filter(r => r.type === t).length;
    const counts = { cover: c('Existing cover'), exposure: c('Exposure'), gap: c('Gap'), rec: c('Recommendation') };
    const eur = n => Number(n) ? 'RWF ' + Number(n).toLocaleString('en-GB') : '';
    const printGroups = [['Existing cover', 'Current insurance'], ['Exposure', 'Exposures identified'], ['Gap', 'Gaps in cover'], ['Recommendation', 'Further recommendations']]
      .map(g => ({ title: g[1], items: s.rows.filter(r => r.type === g[0]).map(r => Object.assign({}, r, { sumF: eur(r.sum) + (r.insurer ? ' · ' + r.insurer : '') })) })).filter(g => g.items.length);
    return {
      accent, toast: s.toast, isEdit: s.view === 'edit', isPrint: s.view === 'print', rows, counts, noGaps: counts.gap === 0, rationale: s.rationale, printGroups,
      setRationale: e => this.setState({ rationale: this.val(e) }),
      addRow: () => this.setState({ rows: s.rows.concat([{ id: s.nextId, type: 'Exposure', cls: 'Property', desc: '', insurer: '', sum: '', priority: 'Medium' }]), nextId: s.nextId + 1 }),
      toPrint: () => this.setState({ view: 'print' }), toEdit: () => this.setState({ view: 'edit' }),
      createOpps: () => this.flash(counts.gap + ' cross-sell opportunities created in the pipeline for Kevin Rumanyika')
    };
  }

  view(V) {
    return (
      <>
      <div className="w-full h-screen flex font-sans text-[#1B1F24] bg-[#F4F3EF] overflow-hidden relative">
        <Sidebar active="needs" accent={V.accent} />
        <div className="grow flex flex-col min-w-0">
          <Topbar accent={V.accent} />
          <main className="grow p-[28px_32px] box-border flex flex-col gap-[20px] min-h-0 overflow-auto">
            {V.isEdit ? (
              <>
                <div className="flex justify-between items-end">
                  <div className="flex flex-col gap-[4px]">
                    <div className="text-[13px] text-[#5B616B]">
                      Clients / Kigali Builders Ltd / Needs assessment
                    </div>
                    <h1 className="m-0 text-[26px] font-semibold">
                      {"Needs and risk assessment \u00b7 Kigali Builders Ltd"}
                    </h1>
                    <div className="text-[14px] text-[#5B616B]">
                      Construction company, 140 employees, 22 active sites. Assessed by Kevin Rumanyika on 24 Sep 2026.
                    </div>
                  </div>
                  <div className="flex gap-[8px]">
                    <button onClick={V.toPrint}>
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M7 3h7l5 5v13H7z" />
                        <path d="M14 3v5h5" />
                      </svg>
                      Print summary
                    </button>
                    <button onClick={V.createOpps} disabled={!!(V.noGaps)} className="text-[#FFFFFF]" style={css(`background: ${V.accent ?? ''}; border-color: ${V.accent ?? ''}`)}>
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <circle cx="12" cy="12" r="9" />
                        <circle cx="12" cy="12" r="5" />
                        <circle cx="12" cy="12" r="1" />
                      </svg>
                      {"Create opportunities from "}{V.counts?.gap}{" gaps"}
                    </button>
                  </div>
                </div>
                <div className="grid grid-cols-[repeat(4,minmax(0,1fr))] gap-[16px]">
                  <div className="bg-[#FFFFFF] border border-[#DEDBD2] rounded-[10px] p-[14px_16px]">
                    <div className="text-[12px] text-[#5B616B] font-medium">
                      Existing covers
                    </div>
                    <div className="text-[26px] font-semibold">
                      {V.counts?.cover}
                    </div>
                  </div>
                  <div className="bg-[#FFFFFF] border border-[#DEDBD2] rounded-[10px] p-[14px_16px]">
                    <div className="text-[12px] text-[#5B616B] font-medium">
                      Exposures
                    </div>
                    <div className="text-[26px] font-semibold">
                      {V.counts?.exposure}
                    </div>
                  </div>
                  <div className="bg-[#FBE9E7] rounded-[10px] p-[14px_16px]">
                    <div className="text-[12px] text-[#A8261B] font-medium">
                      Coverage gaps
                    </div>
                    <div className="text-[26px] font-semibold text-[#A8261B]">
                      {V.counts?.gap}
                    </div>
                  </div>
                  <div className="bg-[#E3EDF5] rounded-[10px] p-[14px_16px]">
                    <div className="text-[12px] text-[#174766] font-medium">
                      Recommendations
                    </div>
                    <div className="text-[26px] font-semibold text-[#174766]">
                      {V.counts?.rec}
                    </div>
                  </div>
                </div>
                <div className="bg-[#FFFFFF] border border-[#DEDBD2] rounded-[12px] overflow-hidden">
                  <div className="grid grid-cols-[150px_170px_minmax(0,1.6fr)_140px_130px_110px_44px] gap-[10px] p-[10px_16px] text-[12px] font-medium text-[#5B616B] bg-[#F4F3EF]">
                    <span>
                      Type
                    </span>
                    <span>
                      Class
                    </span>
                    <span>
                      Description
                    </span>
                    <span>
                      Current insurer
                    </span>
                    <span>
                      Sum insured (RWF)
                    </span>
                    <span>
                      Priority
                    </span>
                    <span />
                  </div>
                  {(V.rows || []).map((_rw, _rw_i) => (
                    <React.Fragment key={_rw_i}>
                      <div className="grid grid-cols-[150px_170px_minmax(0,1.6fr)_140px_130px_110px_44px] gap-[10px] items-center p-[8px_16px] border-t border-t-[#DEDBD2]" style={css(`${_rw?.rowStyle ?? ''}`)}>
                        <select value={_rw?.type ?? ''} onChange={_rw?.set?.type} aria-label="Type">
                          <option>
                            Existing cover
                          </option>
                          <option>
                            Exposure
                          </option>
                          <option>
                            Gap
                          </option>
                          <option>
                            Recommendation
                          </option>
                        </select>
                        <select value={_rw?.cls ?? ''} onChange={_rw?.set?.cls} aria-label="Class">
                          <option>
                            Contractors all risk
                          </option>
                          <option>
                            Public liability
                          </option>
                          <option>
                            Motor fleet
                          </option>
                          <option>
                            Property
                          </option>
                          <option>
                            Professional indemnity
                          </option>
                          <option>
                            Cyber
                          </option>
                          <option>
                            Directors and officers
                          </option>
                          <option>
                            Employee benefits
                          </option>
                        </select>
                        <input value={_rw?.desc ?? ''} onChange={_rw?.set?.desc} aria-label="Description" />
                        <input value={_rw?.insurer ?? ''} onChange={_rw?.set?.insurer} aria-label="Current insurer" />
                        <input type="number" value={_rw?.sum ?? ''} onChange={_rw?.set?.sum} aria-label="Sum insured" />
                        <select value={_rw?.priority ?? ''} onChange={_rw?.set?.priority} aria-label="Priority">
                          <option>
                            High
                          </option>
                          <option>
                            Medium
                          </option>
                          <option>
                            Low
                          </option>
                        </select>
                        <button onClick={_rw?.remove} aria-label="Remove row" className="w-[38px] p-0 justify-center text-[#A8261B]">
                          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                            <path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13" />
                          </svg>
                        </button>
                      </div>
                    </React.Fragment>
                  ))}
                  <div className="p-[12px_16px] border-t border-t-[#DEDBD2] bg-[#F4F3EF]">
                    <button onClick={V.addRow}>
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M12 5v14M5 12h14" />
                      </svg>
                      Add row
                    </button>
                  </div>
                </div>
                <div className="bg-[#FFFFFF] border border-[#DEDBD2] rounded-[12px] p-[18px]">
                  <label>
                    Recommendation rationale (shown to the client)
                    <textarea rows="4" value={V.rationale ?? ''} onChange={V.setRationale} />
                  </label>
                </div>
              </>
            ) : null}
            {V.isPrint ? (
              <>
                <div className="flex justify-between items-center">
                  <button onClick={V.toEdit}>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M15 6l-6 6 6 6" />
                    </svg>
                    Back to editing
                  </button>
                  <span className="text-[13px] text-[#5B616B]">
                    {"Print preview \u00b7 A4"}
                  </span>
                </div>
                <div className="self-center w-[760px] bg-[#FFFFFF] border border-[#DEDBD2] rounded-[4px] p-[48px_56px] box-border flex flex-col gap-[18px]">
                  <div className="flex justify-between pb-[14px]" style={css(`border-bottom: 2px solid ${V.accent ?? ''}`)}>
                    <div>
                      <div className="text-[22px] font-semibold">
                        Insurance review
                      </div>
                      <div className="text-[14px] text-[#5B616B]">
                        {"Kigali Builders Ltd \u00b7 prepared 24 September 2026"}
                      </div>
                    </div>
                    <div className="text-[14px] font-semibold" style={css(`color: ${V.accent ?? ''}`)}>
                      BrokerDesk
                    </div>
                  </div>
                  {(V.printGroups || []).map((_pg, _pg_i) => (
                    <React.Fragment key={_pg_i}>
                      <div>
                        <div className="text-[13px] font-semibold tracking-[0.04em] uppercase text-[#5B616B] mb-[6px]">
                          {_pg?.title}
                        </div>
                        {(_pg?.items || []).map((_pi, _pi_i) => (
                          <React.Fragment key={_pi_i}>
                            <div className="flex justify-between gap-[16px] p-[7px_0] border-b border-b-[#DEDBD2] text-[14px]">
                              <span>
                                <span className="font-medium">
                                  {_pi?.cls}
                                </span>
                                {" \u00b7 "}{_pi?.desc}
                              </span>
                              <span className="text-[#5B616B] whitespace-nowrap">
                                {_pi?.sumF}
                              </span>
                            </div>
                          </React.Fragment>
                        ))}
                      </div>
                    </React.Fragment>
                  ))}
                  <div>
                    <div className="text-[13px] font-semibold tracking-[0.04em] uppercase text-[#5B616B] mb-[6px]">
                      Our recommendation
                    </div>
                    <div className="text-[14px] leading-[1.6]">
                      {V.rationale}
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
