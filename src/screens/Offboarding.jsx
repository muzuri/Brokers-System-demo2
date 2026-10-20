import React from 'react';
import { DCLogic, A, css } from '../lib/dc.jsx';
import Sidebar from '../components/Sidebar.jsx';
import Topbar from '../components/Topbar.jsx';
import Toast from '../components/Toast.jsx';

// Generated from the BrokerDesk design mockup (Offboarding.dc.html). Logic below is the screen's state and actions;
// view() is the markup. Replace the in-memory sample data with API calls when wiring a backend.
export default class Offboarding extends DCLogic {
  static screenKey = 'offboarding';

  tone(t) { return ({red:'color:#A8261B;background:#FBE9E7',amber:'color:#8A4B08;background:#FCF0DC',green:'color:#1E6B3A;background:#E4F2E8',blue:'color:#174766;background:#E3EDF5',grey:'color:#5B616B;background:#ECEAE3'})[t] || ''; }
  flash(msg) { this.setState({ toast: msg }); clearTimeout(this._t); this._t = setTimeout(() => this.setState({ toast: '' }), 2600); }
  componentWillUnmount() { clearTimeout(this._t); if (this._iv) clearInterval(this._iv); }
  val(e) { return e && e.target ? (e.target.type === 'checkbox' ? e.target.checked : e.target.value) : e; }

  constructor(props) {
    super(props);
    const K = (key, label, result, detail, href) => ({ key, label, result, detail, href, status: 'pending', waiveText: '', waiving: false });
    this.state = { toast: '', ran: false, approval: 'draft', reason: 'Client moved to another broker', effective: '2026-10-31', notes: 'Lost at renewal to a competitor on price. Relationship ended on good terms.',
      checks: [K('policies', 'Active policies', 'issue', 'Marine liability SON-ML-77201 runs until 31 Oct. Confirm cancellation or letter of broker transfer.', 'Policies.dc.html'),
        K('premium', 'Outstanding premium', 'clear', 'All instalments paid.', 'Policies.dc.html'), K('commission', 'Outstanding commission', 'issue', 'RWF 2.0M commission from SONARWA not yet received.', 'Commission.dc.html'),
        K('claims', 'Open claims', 'clear', 'No open claims.', 'ClaimDetail.dc.html'), K('complaints', 'Open complaints', 'clear', 'No open complaints.', 'Complaints.dc.html'),
        K('documents', 'Documents and data', 'issue', 'Original policy documents to be returned to the client.', 'Client360.dc.html')] };
  }
  renderVals() {
    const s = this.state, accent = this.props.accent ?? '#1F5F8B';
    const locked = s.approval !== 'draft';
    const upd = (i, patch) => this.setState({ checks: this.state.checks.map((c, j) => j === i ? Object.assign({}, c, patch) : c) });
    const checks = s.checks.map((c, i) => { const st = c.status;
      return Object.assign({}, c, { statusLabel: { pending: 'Not run', clear: 'Clear', issue: 'Issue', waived: 'Waived', resolved: 'Resolved' }[st],
        tone: this.tone({ pending: 'grey', clear: 'green', issue: 'red', waived: 'amber', resolved: 'green' }[st]),
        iconStyle: st === 'issue' ? 'color:#A8261B' : st === 'pending' ? 'color:#C9C5BA' : st === 'waived' ? 'color:#8A4B08' : 'color:#1E6B3A',
        detail: st === 'pending' ? 'Run the checks to see the result' : st === 'waived' ? 'Waived: ' + c.waiveText : st === 'resolved' ? 'Resolved by Kevin Rumanyika' : c.detail,
        isIssue: st === 'issue', waiving: c.waiving && st === 'issue', waiveEmpty: !c.waiveText.trim(),
        resolve: () => { upd(i, { status: 'resolved' }); this.flash(c.label + ' marked resolved'); },
        startWaive: () => upd(i, { waiving: true }), setWaive: e => upd(i, { waiveText: this.val(e) }),
        confirmWaive: () => { upd(i, { status: 'waived', waiving: false }); this.flash(c.label + ' waived. Reason recorded.'); } }); });
    const open = s.checks.filter(c => c.status === 'issue' || c.status === 'pending').length;
    const issues = s.checks.filter(c => c.status === 'issue').length;
    return {
      accent, toast: s.toast, checks, locked, reason: s.reason, effective: s.effective, notes: s.notes,
      setReason: e => this.setState({ reason: this.val(e) }), setEffective: e => this.setState({ effective: this.val(e) }), setNotes: e => this.setState({ notes: this.val(e) }),
      runLabel: s.ran ? 'Re-run checks' : 'Run checks',
      summary: !s.ran ? '6 automated checks across policies, money, claims and documents' : issues ? issues + ' issue' + (issues > 1 ? 's' : '') + ' to clear before approval' : 'All checks clear or waived',
      runChecks: () => { this.setState({ ran: true, checks: s.checks.map(c => Object.assign({}, c, { status: c.status === 'pending' ? c.result : c.status })) }); this.flash('Checks complete'); },
      isDraft: s.approval === 'draft', isPending: s.approval === 'pending', isDone: s.approval === 'approved', cantSubmit: !s.ran || open > 0,
      approvalText: s.approval === 'approved' ? 'Approved by Aline Mukamana on 24 Sep 2026.' : s.approval === 'pending' ? 'Waiting for supervisor approval.' : (!s.ran ? 'Run the checks first.' : open ? 'Clear or waive every issue to submit.' : 'Ready to submit to your supervisor.'),
      statusLabel: { draft: 'In progress', pending: 'Pending approval', approved: 'Offboarded' }[s.approval], statusTone: this.tone({ draft: 'amber', pending: 'blue', approved: 'green' }[s.approval]),
      submit: () => { this.setState({ approval: 'pending' }); this.flash('Sent to Aline Mukamana for approval'); },
      approve: () => { this.setState({ approval: 'approved' }); this.flash('Offboarding approved. Client closed.'); },
      reject: () => { this.setState({ approval: 'draft' }); this.flash('Sent back for changes'); }
    };
  }

  view(V) {
    return (
      <>
      <div className="w-full h-screen flex font-sans text-[#1B1F24] bg-[#F4F3EF] overflow-hidden relative">
        <Sidebar active="offboarding" accent={V.accent} />
        <div className="grow flex flex-col min-w-0">
          <Topbar accent={V.accent} />
          <main className="grow p-[28px_32px] box-border flex flex-col gap-[20px] min-h-0 overflow-auto">
            <div className="flex justify-between items-end">
              <div className="flex flex-col gap-[4px]">
                <div className="text-[13px] text-[#5B616B]">
                  Clients / Kivu Shipping Ltd / Offboarding
                </div>
                <h1 className="m-0 text-[26px] font-semibold">
                  Offboard Kivu Shipping Ltd
                </h1>
                <div className="text-[14px] text-[#5B616B]">
                  Client moved to another broker at the marine liability renewal. Nothing closes until every check is clear or waived.
                </div>
              </div>
              <span className="text-[13px] font-semibold p-[6px_12px] rounded-[8px]" style={css(`${V.statusTone ?? ''}`)}>
                {V.statusLabel}
              </span>
            </div>
            <div className="grid grid-cols-[minmax(0,1fr)_340px] gap-[16px] items-start">
              <div className="bg-[#FFFFFF] border border-[#DEDBD2] rounded-[12px] overflow-hidden">
                <div className="flex justify-between items-center p-[14px_18px]">
                  <div>
                    <h2 className="m-0 text-[16px] font-semibold">
                      Closure checks
                    </h2>
                    <div className="text-[13px] text-[#5B616B]">
                      {V.summary}
                    </div>
                  </div>
                  <button onClick={V.runChecks} disabled={!!(V.locked)}>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M20 11a8 8 0 1 0-2.3 5.7" />
                      <path d="M20 4v7h-7" />
                    </svg>
                    {V.runLabel}
                  </button>
                </div>
                {(V.checks || []).map((_ck, _ck_i) => (
                  <React.Fragment key={_ck_i}>
                    <div className="border-t border-t-[#DEDBD2] p-[14px_18px] flex flex-col gap-[10px]">
                      <div className="flex items-center gap-[12px]">
                        <span style={css(`${_ck?.iconStyle ?? ''}`)}>
                          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                            <circle cx="12" cy="12" r="9" />
                            <path d="M8 12l3 3 5-6" />
                          </svg>
                        </span>
                        <div className="grow">
                          <div className="text-[14px] font-medium">
                            {_ck?.label}
                          </div>
                          <div className="text-[13px] text-[#5B616B]">
                            {_ck?.detail}
                          </div>
                        </div>
                        <span className="text-[12px] font-medium p-[3px_9px] rounded-[6px]" style={css(`${_ck?.tone ?? ''}`)}>
                          {_ck?.statusLabel}
                        </span>
                        {_ck?.isIssue ? (
                          <>
                            <A href={_ck?.href} className="text-[13px] font-medium">
                              Open
                            </A>
                            <button onClick={_ck?.resolve} disabled={!!(V.locked)} className="h-[32px]">
                              Mark resolved
                            </button>
                            <button onClick={_ck?.startWaive} disabled={!!(V.locked)} className="h-[32px]">
                              Waive
                            </button>
                          </>
                        ) : null}
                      </div>
                      {_ck?.waiving ? (
                        <>
                          <div className="flex gap-[8px] pl-[32px]">
                            <input value={_ck?.waiveText ?? ''} onChange={_ck?.setWaive} placeholder="Why is it safe to waive this?" aria-label="Waiver reason" className="grow" />
                            <button onClick={_ck?.confirmWaive} disabled={!!(_ck?.waiveEmpty)}>
                              Confirm waiver
                            </button>
                          </div>
                        </>
                      ) : null}
                    </div>
                  </React.Fragment>
                ))}
              </div>
              <div className="flex flex-col gap-[16px]">
                <div className="bg-[#FFFFFF] border border-[#DEDBD2] rounded-[12px] p-[16px_18px] flex flex-col gap-[12px]">
                  <h2 className="m-0 text-[16px] font-semibold">
                    Offboarding details
                  </h2>
                  <label>
                    Reason
                    <select value={V.reason ?? ''} onChange={V.setReason} disabled={!!(V.locked)}>
                      <option>
                        Client moved to another broker
                      </option>
                      <option>
                        Broker ended the relationship
                      </option>
                      <option>
                        Business closed
                      </option>
                      <option>
                        Compliance reasons
                      </option>
                    </select>
                  </label>
                  <label>
                    Effective date
                    <input type="date" value={V.effective ?? ''} onChange={V.setEffective} disabled={!!(V.locked)} />
                  </label>
                  <label>
                    Notes
                    <textarea rows="3" value={V.notes ?? ''} onChange={V.setNotes} disabled={!!(V.locked)} />
                  </label>
                </div>
                <div className="bg-[#FFFFFF] border border-[#DEDBD2] rounded-[12px] p-[16px_18px] flex flex-col gap-[10px]">
                  <h2 className="m-0 text-[16px] font-semibold">
                    Approval
                  </h2>
                  <div className="text-[13px] text-[#5B616B]">
                    {V.approvalText}
                  </div>
                  {V.isDraft ? (
                    <>
                      <button onClick={V.submit} disabled={!!(V.cantSubmit)} className="text-[#FFFFFF]" style={css(`background: ${V.accent ?? ''}; border-color: ${V.accent ?? ''}`)}>
                        Submit for approval
                      </button>
                    </>
                  ) : null}
                  {V.isPending ? (
                    <>
                      <button onClick={V.approve} className="text-[#FFFFFF]" style={css(`background: ${V.accent ?? ''}; border-color: ${V.accent ?? ''}`)}>
                        Approve as supervisor (demo)
                      </button>
                      <button onClick={V.reject}>
                        Send back
                      </button>
                    </>
                  ) : null}
                  {V.isDone ? (
                    <>
                      <div className="text-[14px] text-[#1E6B3A] font-medium">
                        Client status set to Closed. Records are kept read-only for the retention period.
                      </div>
                    </>
                  ) : null}
                </div>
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
