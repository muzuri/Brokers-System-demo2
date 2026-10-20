import React from 'react';
import { DCLogic, A, css } from '../lib/dc.jsx';
import Sidebar from '../components/Sidebar.jsx';
import Topbar from '../components/Topbar.jsx';
import Toast from '../components/Toast.jsx';

// Generated from the BrokerDesk design mockup (Complaints.dc.html). Logic below is the screen's state and actions;
// view() is the markup. Replace the in-memory sample data with API calls when wiring a backend.
export default class Complaints extends DCLogic {
  static screenKey = 'complaints';

  tone(t) { return ({red:'color:#A8261B;background:#FBE9E7',amber:'color:#8A4B08;background:#FCF0DC',green:'color:#1E6B3A;background:#E4F2E8',blue:'color:#174766;background:#E3EDF5',grey:'color:#5B616B;background:#ECEAE3'})[t] || ''; }
  flash(msg) { this.setState({ toast: msg }); clearTimeout(this._t); this._t = setTimeout(() => this.setState({ toast: '' }), 2600); }
  componentWillUnmount() { clearTimeout(this._t); if (this._iv) clearInterval(this._iv); }
  val(e) { return e && e.target ? (e.target.type === 'checkbox' ? e.target.checked : e.target.value) : e; }

  constructor(props) {
    super(props);
    const C = (id, client, subject, against, category, severity, receivedAgo, sla, status) => ({ id, ref: 'CMP-' + (40 + id), client, subject, against, category, severity, receivedAgo, sla, status, resolution: '', root: '', evidence: false, escalated: status === 'Escalated' });
    this.state = { toast: '', selId: 1, filter: 'Open', showForm: false, nf: { client: 'Rwanda Transport Ltd', against: 'Insurer', category: 'Claim delay', severity: 'Medium', subject: '' },
      items: [C(1, 'Rwanda Transport Ltd', 'Motor claim approval taking too long', 'Insurer', 'Claim delay', 'High', 4, 5, 'Investigating'), C(2, 'Musanze Agro Ltd', 'Renewal terms sent late', 'Our service', 'Communication', 'Medium', 7, 10, 'Open'),
        C(3, 'Akagera Resort', 'Instalment charged twice', 'Our service', 'Billing', 'Critical', 2, 2, 'Escalated'), C(4, 'Karibu Hotels Ltd', 'Wrong address on policy schedule', 'Insurer', 'Policy error', 'Low', 3, 15, 'Open'),
        Object.assign(C(5, 'Kibagabaga Medical Centre', 'No update on transit claim', 'Insurer', 'Claim delay', 'Medium', 20, 10, 'Closed'), { resolution: 'Insurer escalated internally; claim paid 12 Sep.', root: 'Insurer delay', evidence: true })] };
  }
  renderVals() {
    const s = this.state, accent = this.props.accent ?? '#1F5F8B';
    const today = new Date('2026-09-24T00:00:00');
    const d = n => { const x = new Date(today); x.setDate(x.getDate() + n); return x.toLocaleDateString('en-GB', { day: 'numeric', month: 'short' }); };
    const decorate = c => { const left = c.sla - c.receivedAgo; const closed = c.status === 'Closed';
      return Object.assign({}, c, { received: d(-c.receivedAgo), due: d(left), sevTone: this.tone({ Critical: 'red', High: 'amber', Medium: 'blue', Low: 'grey' }[c.severity]),
        slaText: closed ? 'Closed' : left < 0 ? Math.abs(left) + ' days over SLA' : left === 0 ? 'Due today' : left + ' days left',
        slaStyle: closed ? 'color:#1E6B3A' : left < 0 ? 'color:#A8261B;font-weight:600' : left <= 1 ? 'color:#8A4B08;font-weight:600' : 'color:#5B616B',
        slaBox: closed ? 'background:#E4F2E8;color:#1E6B3A' : left < 0 ? 'background:#FBE9E7;color:#A8261B' : left <= 1 ? 'background:#FCF0DC;color:#8A4B08' : 'background:#ECEAE3;color:#1B1F24',
        isOpen: !closed, isClosed: closed, canInvestigate: c.status === 'Open', canEscalate: !c.escalated && !closed,
        evidenceText: c.evidence ? 'Resolution_letter.pdf uploaded' : 'none uploaded', evidenceAction: c.evidence ? 'Replace' : 'Upload evidence',
        closedNote: left >= 0 ? 'within SLA' : 'after SLA', selStyle: c.id === s.selId ? 'background:#E3EDF5' : '', select: () => this.setState({ selId: c.id, showForm: false }) }); };
    const list = s.items.filter(c => s.filter === 'All' || (s.filter === 'Open' ? c.status !== 'Closed' : c.status === 'Closed')).map(decorate);
    const filters = ['Open', 'Closed', 'All'].map(f => ({ label: f, style: f === s.filter ? 'background:' + accent + ';color:#FFFFFF;border-color:' + accent : '', pick: () => this.setState({ filter: f }) }));
    const raw = s.items.find(c => c.id === s.selId);
    const sel = raw ? decorate(raw) : {};
    const upd = patch => this.setState({ items: this.state.items.map(c => c.id === s.selId ? Object.assign({}, c, patch) : c) });
    const flow = ['Open', 'Investigating', 'Escalated', 'Resolved', 'Closed'];
    const cur = raw ? flow.indexOf(raw.status) : 0;
    const stages = flow.map((f, i) => ({ label: f, style: i < cur ? 'background:#E4F2E8;color:#1E6B3A' : i === cur ? 'background:' + accent + ';color:#FFFFFF' : 'background:#ECEAE3;color:#5B616B' }));
    const ok = v => v ? 'color:#1E6B3A' : 'color:#C9C5BA';
    const setNf = k => e => this.setState({ nf: Object.assign({}, this.state.nf, { [k]: this.val(e) }) });
    return {
      accent, toast: s.toast, list, filters, hasSel: !!raw && !s.showForm, sel, stages, showForm: s.showForm, nf: s.nf,
      chk: { res: ok(raw && raw.resolution.trim()), root: ok(raw && raw.root), ev: ok(raw && raw.evidence) },
      cantClose: !(raw && raw.resolution.trim() && raw.root && raw.evidence),
      on: { client: setNf('client'), against: setNf('against'), category: setNf('category'), severity: setNf('severity'), subject: setNf('subject') },
      setResolution: e => upd({ resolution: this.val(e) }), setRoot: e => upd({ root: this.val(e) }),
      toggleEvidence: () => { upd({ evidence: true }); this.flash('Evidence uploaded'); },
      investigate: () => { upd({ status: 'Investigating' }); this.flash('Investigation started'); },
      escalate: () => { upd({ status: 'Escalated', escalated: true }); this.flash('Escalated to Aline Mukamana (supervisor)'); },
      closeC: () => { upd({ status: 'Closed' }); this.flash(raw.ref + ' closed. Client notified by email.'); },
      newC: () => this.setState({ showForm: true }), cancelForm: () => this.setState({ showForm: false }),
      createC: () => { const f = s.nf; if (!f.subject.trim()) return this.flash('Add a short summary');
        const id = Math.max.apply(null, s.items.map(c => c.id)) + 1; const sla = { Critical: 2, High: 5, Medium: 10, Low: 15 }[f.severity];
        this.setState({ items: [{ id: id, ref: 'CMP-' + (40 + id), client: f.client, subject: f.subject, against: f.against, category: f.category, severity: f.severity, receivedAgo: 0, sla: sla, status: 'Open', resolution: '', root: '', evidence: false, escalated: false }].concat(s.items), selId: id, showForm: false, filter: 'Open', nf: Object.assign({}, f, { subject: '' }) });
        this.flash('Complaint logged with a ' + sla + '-day SLA'); }
    };
  }

  view(V) {
    return (
      <>
      <div className="w-full h-screen flex font-sans text-[#1B1F24] bg-[#F4F3EF] overflow-hidden relative">
        <Sidebar active="complaints" accent={V.accent} />
        <div className="grow flex flex-col min-w-0">
          <Topbar accent={V.accent} />
          <main className="grow p-[28px_32px] box-border flex flex-col gap-[20px] min-h-0 overflow-auto">
            <div className="flex justify-between items-end">
              <div className="flex flex-col gap-[4px]">
                <h1 className="m-0 text-[26px] font-semibold">
                  Complaints
                </h1>
                <div className="text-[14px] text-[#5B616B]">
                  Service target: resolve within the SLA for each severity. Closing needs a resolution, a root cause and evidence.
                </div>
              </div>
              <button onClick={V.newC} className="text-[#FFFFFF]" style={css(`background: ${V.accent ?? ''}; border-color: ${V.accent ?? ''}`)}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M12 5v14M5 12h14" />
                </svg>
                Log complaint
              </button>
            </div>
            <div className="grid grid-cols-[380px_minmax(0,1fr)] gap-[16px] items-start">
              <div className="bg-[#FFFFFF] border border-[#DEDBD2] rounded-[12px] overflow-hidden">
                <div className="flex gap-[6px] p-[12px_14px] border-b border-b-[#DEDBD2]">
                  {(V.filters || []).map((_fl, _fl_i) => (
                    <React.Fragment key={_fl_i}>
                      <button onClick={_fl?.pick} className="h-[30px] rounded-[16px]" style={css(`${_fl?.style ?? ''}`)}>
                        {_fl?.label}
                      </button>
                    </React.Fragment>
                  ))}
                </div>
                {(V.list || []).map((_c, _c_i) => (
                  <React.Fragment key={_c_i}>
                    <button onClick={_c?.select} className="w-full h-auto border-0 rounded-[0] border-b border-b-[#DEDBD2] p-[12px_14px] flex-col items-stretch gap-[4px] text-left whitespace-normal" style={css(`${_c?.selStyle ?? ''}`)}>
                      <span className="flex justify-between gap-[8px]">
                        <span className="text-[14px] font-semibold">
                          {_c?.client}
                        </span>
                        <span className="text-[12px] font-medium p-[2px_8px] rounded-[6px]" style={css(`${_c?.sevTone ?? ''}`)}>
                          {_c?.severity}
                        </span>
                      </span>
                      <span className="text-[13px] font-normal text-[#5B616B]">
                        {_c?.subject}
                      </span>
                      <span className="flex justify-between text-[12px] font-normal">
                        <span className="font-mono text-[#5B616B]">
                          {_c?.ref}
                        </span>
                        <span style={css(`${_c?.slaStyle ?? ''}`)}>
                          {_c?.slaText}
                        </span>
                      </span>
                    </button>
                  </React.Fragment>
                ))}
              </div>
              <div className="flex flex-col gap-[16px]">
                {V.showForm ? (
                  <>
                    <div className="bg-[#FFFFFF] border border-[#DEDBD2] rounded-[12px] p-[20px] flex flex-col gap-[14px]">
                      <h2 className="m-0 text-[18px] font-semibold">
                        Log a complaint
                      </h2>
                      <div className="grid grid-cols-[repeat(2,minmax(0,1fr))] gap-[14px]">
                        <label>
                          Client
                          <select value={V.nf?.client ?? ''} onChange={V.on?.client}>
                            <option>
                              Rwanda Transport Ltd
                            </option>
                            <option>
                              Musanze Agro Ltd
                            </option>
                            <option>
                              Akagera Resort
                            </option>
                            <option>
                              Karibu Hotels Ltd
                            </option>
                          </select>
                        </label>
                        <label>
                          About
                          <select value={V.nf?.against ?? ''} onChange={V.on?.against}>
                            <option>
                              Our service
                            </option>
                            <option>
                              Insurer
                            </option>
                            <option>
                              Service provider
                            </option>
                          </select>
                        </label>
                        <label>
                          Category
                          <select value={V.nf?.category ?? ''} onChange={V.on?.category}>
                            <option>
                              Claim delay
                            </option>
                            <option>
                              Communication
                            </option>
                            <option>
                              Billing
                            </option>
                            <option>
                              Policy error
                            </option>
                          </select>
                        </label>
                        <label>
                          Severity
                          <select value={V.nf?.severity ?? ''} onChange={V.on?.severity}>
                            <option>
                              Low
                            </option>
                            <option>
                              Medium
                            </option>
                            <option>
                              High
                            </option>
                            <option>
                              Critical
                            </option>
                          </select>
                        </label>
                      </div>
                      <label>
                        Summary
                        <input value={V.nf?.subject ?? ''} onChange={V.on?.subject} placeholder="What is the client unhappy about?" />
                      </label>
                      <div className="text-[13px] text-[#5B616B]">
                        SLA due date is set from severity: Critical 2 days, High 5, Medium 10, Low 15.
                      </div>
                      <div className="flex gap-[8px]">
                        <button onClick={V.cancelForm}>
                          Cancel
                        </button>
                        <button onClick={V.createC} className="text-[#FFFFFF]" style={css(`background: ${V.accent ?? ''}; border-color: ${V.accent ?? ''}`)}>
                          Log complaint
                        </button>
                      </div>
                    </div>
                  </>
                ) : null}
                {V.hasSel ? (
                  <>
                    <div className="bg-[#FFFFFF] border border-[#DEDBD2] rounded-[12px] p-[20px] flex flex-col gap-[14px]">
                      <div className="flex justify-between gap-[12px]">
                        <div>
                          <div className="text-[13px] font-mono text-[#5B616B]">
                            {V.sel?.ref}
                          </div>
                          <h2 className="m-[2px_0_0] text-[20px] font-semibold">
                            {V.sel?.subject}
                          </h2>
                          <div className="text-[14px] text-[#5B616B]">
                            {V.sel?.client}{" \u00b7 about "}{V.sel?.against}{" \u00b7 "}{V.sel?.category}{" \u00b7 received "}{V.sel?.received}
                          </div>
                        </div>
                        <div className="rounded-[10px] p-[10px_14px] text-right" style={css(`${V.sel?.slaBox ?? ''}`)}>
                          <div className="text-[12px]">
                            {"SLA due "}{V.sel?.due}
                          </div>
                          <div className="text-[18px] font-semibold">
                            {V.sel?.slaText}
                          </div>
                        </div>
                      </div>
                      <div className="flex gap-[3px] rounded-[8px] overflow-hidden">
                        {(V.stages || []).map((_sg, _sg_i) => (
                          <React.Fragment key={_sg_i}>
                            <div className="grow basis-0 text-center p-[8px] text-[13px] font-medium" style={css(`${_sg?.style ?? ''}`)}>
                              {_sg?.label}
                            </div>
                          </React.Fragment>
                        ))}
                      </div>
                      {V.sel?.isOpen ? (
                        <>
                          <div className="flex gap-[8px]">
                            {V.sel?.canInvestigate ? (
                              <>
                                <button onClick={V.investigate}>
                                  Start investigation
                                </button>
                              </>
                            ) : null}
                            {V.sel?.canEscalate ? (
                              <>
                                <button onClick={V.escalate} className="text-[#A8261B]">
                                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                    <path d="M12 3l10 18H2z" />
                                    <path d="M12 10v4M12 17v.5" />
                                  </svg>
                                  Escalate to supervisor
                                </button>
                              </>
                            ) : null}
                          </div>
                        </>
                      ) : null}
                      {V.sel?.isOpen ? (
                        <>
                          <div className="border-t border-t-[#DEDBD2] pt-[14px] flex flex-col gap-[12px]">
                            <h3 className="m-0 text-[16px] font-semibold">
                              Closure checklist
                            </h3>
                            <label>
                              <span className="flex gap-[6px] items-center">
                                <span style={css(`${V.chk?.res ?? ''}`)}>
                                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                    <circle cx="12" cy="12" r="9" />
                                    <path d="M8 12l3 3 5-6" />
                                  </svg>
                                </span>
                                Resolution given to the client
                              </span>
                              <textarea rows="3" value={V.sel?.resolution ?? ''} onChange={V.setResolution} />
                            </label>
                            <label>
                              <span className="flex gap-[6px] items-center">
                                <span style={css(`${V.chk?.root ?? ''}`)}>
                                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                    <circle cx="12" cy="12" r="9" />
                                    <path d="M8 12l3 3 5-6" />
                                  </svg>
                                </span>
                                Root cause
                              </span>
                              <select value={V.sel?.root ?? ''} onChange={V.setRoot}>
                                <option value="">
                                  Choose a root cause
                                </option>
                                <option>
                                  Insurer delay
                                </option>
                                <option>
                                  Internal handover
                                </option>
                                <option>
                                  Missing documents
                                </option>
                                <option>
                                  System error
                                </option>
                                <option>
                                  Client expectation
                                </option>
                              </select>
                            </label>
                            <div className="flex gap-[10px] items-center text-[13px] text-[#5B616B]">
                              <span style={css(`${V.chk?.ev ?? ''}`)}>
                                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                  <circle cx="12" cy="12" r="9" />
                                  <path d="M8 12l3 3 5-6" />
                                </svg>
                              </span>
                              <span className="grow">
                                {"Closure evidence: "}{V.sel?.evidenceText}
                              </span>
                              <button onClick={V.toggleEvidence}>
                                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                  <path d="M12 16V4M7 9l5-5 5 5M4 20h16" />
                                </svg>
                                {V.sel?.evidenceAction}
                              </button>
                            </div>
                            <button onClick={V.closeC} disabled={!!(V.cantClose)} className="text-[#FFFFFF]" style={css(`background: ${V.accent ?? ''}; border-color: ${V.accent ?? ''}`)}>
                              Close complaint
                            </button>
                          </div>
                        </>
                      ) : null}
                      {V.sel?.isClosed ? (
                        <>
                          <div className="bg-[#E4F2E8] text-[#1E6B3A] rounded-[10px] p-[14px] text-[14px]">
                            {"Closed "}{V.sel?.closedNote}{". Root cause: "}{V.sel?.root}{". Resolution: "}{V.sel?.resolution}
                          </div>
                        </>
                      ) : null}
                    </div>
                  </>
                ) : null}
              </div>
            </div>
          </main>
        </div>
        <Toast message={V.toast} />
      </div>
      </>
    );
  }
}
