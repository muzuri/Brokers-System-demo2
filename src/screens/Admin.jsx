import React from 'react';
import { DCLogic, A, css } from '../lib/dc.jsx';
import Sidebar from '../components/Sidebar.jsx';
import Topbar from '../components/Topbar.jsx';
import Toast from '../components/Toast.jsx';

// Generated from the BrokerDesk design mockup (Admin.dc.html). Logic below is the screen's state and actions;
// view() is the markup. Replace the in-memory sample data with API calls when wiring a backend.
export default class Admin extends DCLogic {
  static screenKey = 'admin';

  tone(t) { return ({red:'color:#A8261B;background:#FBE9E7',amber:'color:#8A4B08;background:#FCF0DC',green:'color:#1E6B3A;background:#E4F2E8',blue:'color:#174766;background:#E3EDF5',grey:'color:#5B616B;background:#ECEAE3'})[t] || ''; }
  flash(msg) { this.setState({ toast: msg }); clearTimeout(this._t); this._t = setTimeout(() => this.setState({ toast: '' }), 2600); }
  componentWillUnmount() { clearTimeout(this._t); if (this._iv) clearInterval(this._iv); }
  val(e) { return e && e.target ? (e.target.type === 'checkbox' ? e.target.checked : e.target.value) : e; }

  constructor(props) {
    super(props);
    const roles = ['Acct exec', 'Tender', 'Claims', 'Policy admin', 'Finance', 'Supervisor', 'Mgmt', 'Admin'];
    const perms = [['client.view', 'View clients', 0, [1,1,1,1,1,1,1,1]], ['client.edit', 'Create and edit clients', 0, [1,0,0,1,0,1,0,1]], ['policy.edit', 'Edit policies and endorsements', 0, [1,0,0,1,0,1,0,1]], ['claim.update', 'Update claims', 0, [0,0,1,0,0,1,0,1]], ['tender.submit', 'Submit tenders', 0, [0,1,0,0,0,1,0,1]], ['premium.record', 'Record premium payments', 1, [0,0,0,0,1,1,0,1]], ['commission.view', 'View commission', 1, [0,0,0,0,1,1,1,1]], ['kyc.approve', 'Approve KYC', 1, [0,0,0,0,0,1,0,1]], ['user.manage', 'Manage users and roles', 1, [0,0,0,0,0,0,0,1]], ['config.edit', 'Change configuration', 1, [0,0,0,0,0,0,0,1]]];
    const U = (id, name, email, role, branch, mfa, status) => ({ id, name, email, role, branch, mfa, status });
    this.state = { section: 'users', toast: '', showUserForm: false, uf: { name: '', email: '', role: 'Account executive', branch: 'Kigali' },
      users: [U(1, 'Kevin Rumanyika', 'kevin.rumanyika@brokerdesk.example', 'Account executive', 'Kigali', true, 'Active'), U(2, 'Jane Kariuki', 'jane.kariuki@brokerdesk.example', 'Claims officer', 'Kigali', true, 'Active'), U(3, 'Eric Habimana', 'eric.habimana@brokerdesk.example', 'Policy administrator', 'Musanze', true, 'Active'), U(4, 'Marie Uwase', 'marie.uwase@brokerdesk.example', 'Account executive', 'Rubavu', false, 'Active'), U(5, 'Diane Ingabire', 'diane.ingabire@brokerdesk.example', 'Finance', 'Kigali', true, 'Active'), U(6, 'Aline Mukamana', 'aline.mukamana@brokerdesk.example', 'Supervisor', 'Kigali', true, 'Deactivated')],
      roles: roles, perms: perms.map(p => ({ code: p[0], label: p[1], sensitive: !!p[2], on: p[3].map(Boolean) })), rolesChanged: 0,
      list: 'classes', newVal: '',
      lists: { classes: [['Motor fleet', 'MOTOR'], ['Fire and allied perils', 'FIRE'], ['Goods in transit', 'GIT'], ['Marine hull', 'HULL'], ['Public liability', 'PL'], ['Group medical', 'MED']], doctypes: [['Certificate of incorporation', 'CERT_INC'], ['Proof of address', 'PROOF_ADDR'], ['Police report', 'POLICE_RPT'], ['Policy schedule', 'SCHEDULE']], lost: [['Price', 'PRICE'], ['Coverage', 'COVER'], ['Service', 'SERVICE'], ['Relationship', 'RELATION']], sources: [['Referral', 'REFERRAL'], ['Website', 'WEB'], ['Existing client', 'EXISTING'], ['Tender portal', 'PORTAL']] },
      listActive: {},
      wf: 'claims',
      stages: { claims: [['Notified', 1, false], ['Reported to insurer', 2, false], ['Documents', 7, false], ['Assessment', 10, false], ['Offer', 5, false], ['Settled', 0, true]], renewals: [['Open', 30, false], ['Quoting', 20, false], ['Presented', 10, false], ['Client decided', 5, false], ['Placed', 0, true]], tenders: [['Identified', 3, false], ['Bid decision', 2, false], ['Preparing', 10, false], ['Review', 3, false], ['Submitted', 0, false], ['Outcome', 0, true]] },
      rules: [
        { code: 'RENEWAL_CREATE', a: 'When a policy is', n: 90, b: 'days from expiry, create a renewal case for the account manager.', active: true },
        { code: 'TASK_OVERDUE_OWNER', a: 'When a task is', n: 2, b: 'days overdue, raise its priority and notify the owner.', active: true },
        { code: 'TASK_OVERDUE_SUPERVISOR', a: 'When a task is', n: 5, b: 'days overdue, escalate it to the supervisor.', active: true },
        { code: 'CLAIM_INACTIVE', a: 'When a claim has no activity for', n: 7, b: 'days, create a follow-up task for the handler.', active: true },
        { code: 'QUOTE_FOLLOWUP', a: 'When an insurer quote is', n: 1, b: 'day past its response date, create a chase task.', active: true },
        { code: 'RENEWAL_ESCALATE', a: 'When a renewal has no client decision', n: 7, b: 'days before expiry, escalate to the branch manager.', active: true },
        { code: 'OPP_INACTIVE', a: 'When an opportunity has no activity for', n: 5, b: 'days, flag it inactive and notify the broker.', active: true },
        { code: 'OPP_ESCALATE', a: 'When an opportunity is inactive for', n: 30, b: 'days, escalate it to the team manager.', active: true },
        { code: 'INSURER_RESPONSE', a: 'When an insurer has not responded to an RFQ within', n: 5, b: 'days, create a follow-up reminder.', active: true },
        { code: 'DOC_EXPIRY', a: 'When a document expires within', n: 30, b: 'days, notify the account manager.', active: false }
      ],
      failed: [{ rule: 'CLAIM_INACTIVE', rec: 'CLM-0431', err: 'Handler account is deactivated', attempts: 3 }, { rule: 'DOC_EXPIRY', rec: 'CL-00233', err: 'Mail server timeout', attempts: 2 }],
      tplSel: 0,
      tpls: [
        { name: 'Renewal reminder', subject: 'Your [Policy class] policy renews on [Expiry date]', body: 'Dear [Contact name],\n\nYour [Policy class] policy [Policy number] with [Insurer] expires on [Expiry date]. We are reviewing the market and will share options soon.\n\nKind regards,\n[Account manager]', approval: false },
        { name: 'Claim document request', subject: 'Documents needed for claim [Claim number]', body: 'Dear [Contact name],\n\nTo progress claim [Claim number] we still need the documents listed below.\n\nKind regards,\n[Account manager]', approval: false },
        { name: 'Premium overdue notice', subject: 'Premium overdue on [Policy number]', body: 'Dear [Contact name],\n\nOur records show the premium instalment for [Policy number] is overdue. Please arrange payment to keep cover in force.\n\nKind regards,\n[Account manager]', approval: true },
        { name: 'Tender submission cover letter', subject: 'Submission for [Client name]', body: 'Dear procurement team,\n\nPlease find our submission for [Client name] attached.\n\nKind regards,\n[Account manager]', approval: true }
      ] };
  }
  renderVals() {
    const s = this.state, accent = this.props.accent ?? '#1F5F8B';
    const pill = on => on ? 'background:' + accent + ';color:#FFFFFF;border-color:' + accent : '';
    const navOn = on => on ? 'background:#E3EDF5;color:#174766;font-weight:600' : 'background:transparent';
    const sections = [['users', 'Users'], ['roles', 'Roles and permissions'], ['lists', 'Reference lists'], ['stages', 'Workflow stages'], ['rules', 'Automation rules'], ['templates', 'Email templates']]
      .map(x => ({ label: x[1], style: navOn(x[0] === s.section), pick: () => this.setState({ section: x[0] }) }));
    const sec = {}; ['users', 'roles', 'lists', 'stages', 'rules', 'templates'].forEach(k => sec[k] = s.section === k);
    const users = s.users.map(u => Object.assign({}, u, { mfa: u.mfa ? 'On' : 'Off', mfaTone: this.tone(u.mfa ? 'green' : 'amber'), statusTone: this.tone(u.status === 'Active' ? 'green' : u.status === 'Invited' ? 'blue' : 'grey'),
      toggleLabel: u.status === 'Deactivated' ? 'Reactivate' : 'Deactivate',
      toggle: () => { this.setState({ users: this.state.users.map(x => x.id === u.id ? Object.assign({}, x, { status: x.status === 'Deactivated' ? 'Active' : 'Deactivated' }) : x) }); this.flash(u.name + (u.status === 'Deactivated' ? ' reactivated' : ' deactivated. Open tasks moved to their supervisor.')); },
      resetMfa: () => { this.setState({ users: this.state.users.map(x => x.id === u.id ? Object.assign({}, x, { mfa: false }) : x) }); this.flash('MFA reset for ' + u.name + '. They will set it up at next sign-in.'); } }));
    const matrix = s.perms.map((p, pi) => ({ label: p.label, sensitive: p.sensitive, cells: p.on.map((on, ri) => ({ on: on, aria: s.roles[ri] + ': ' + p.label,
      toggle: () => { const perms = this.state.perms.map((x, i) => i === pi ? Object.assign({}, x, { on: x.on.map((v, j) => j === ri ? !v : v) }) : x); this.setState({ perms: perms, rolesChanged: this.state.rolesChanged + 1 }); } })) }));
    const L = s.lists[s.list];
    const listRows = L.map((v, i) => { const key = s.list + ':' + v[1]; const active = s.listActive[key] !== false;
      const move = dir => { const arr = this.state.lists[s.list].slice(); const j = i + dir; if (j < 0 || j >= arr.length) return; const t = arr[i]; arr[i] = arr[j]; arr[j] = t; const lists = Object.assign({}, this.state.lists); lists[s.list] = arr; this.setState({ lists: lists }); };
      return { label: v[0], code: v[1], active: active, labelStyle: active ? '' : 'color:#5B616B;text-decoration:line-through',
        toggle: () => { const la = Object.assign({}, this.state.listActive); la[key] = !active; this.setState({ listActive: la }); this.flash(v[0] + (active ? ' deactivated' : ' reactivated')); },
        up: () => move(-1), down: () => move(1) }; });
    const listTabs = [['classes', 'Policy classes'], ['doctypes', 'Document types'], ['lost', 'Lost reasons'], ['sources', 'Lead sources']].map(x => ({ label: x[1], style: pill(x[0] === s.list), pick: () => this.setState({ list: x[0] }) }));
    const setStages = fn => { const st = Object.assign({}, this.state.stages); const arr = st[s.wf].map(x => x.slice()); fn(arr); st[s.wf] = arr; this.setState({ stages: st }); };
    const stageRows = s.stages[s.wf].map((x, i) => ({ n: i + 1, name: x[0], sla: x[1], terminal: x[2],
      setName: e => setStages(a => a[i][0] = this.val(e)), setSla: e => setStages(a => a[i][1] = Number(this.val(e))), setTerminal: e => setStages(a => a[i][2] = this.val(e)),
      up: () => setStages(a => { if (i > 0) { const t = a[i]; a[i] = a[i - 1]; a[i - 1] = t; } }), down: () => setStages(a => { if (i < a.length - 1) { const t = a[i]; a[i] = a[i + 1]; a[i + 1] = t; } }),
      remove: () => setStages(a => a.splice(i, 1)) }));
    const wfTabs = [['claims', 'Claims'], ['renewals', 'Renewals'], ['tenders', 'Tenders']].map(x => ({ label: x[1], style: pill(x[0] === s.wf), pick: () => this.setState({ wf: x[0] }) }));
    const rules = s.rules.map((r, i) => Object.assign({}, r, { rowStyle: r.active ? '' : 'color:#5B616B',
      toggle: () => this.setState({ rules: this.state.rules.map((x, j) => j === i ? Object.assign({}, x, { active: !x.active }) : x) }),
      setN: e => this.setState({ rules: this.state.rules.map((x, j) => j === i ? Object.assign({}, x, { n: Number(this.val(e)) }) : x) }) }));
    const failed = s.failed.map((f, i) => Object.assign({}, f, { retry: () => { this.setState({ failed: this.state.failed.filter((x, j) => j !== i) }); this.flash(f.rule + ' re-run on ' + f.rec + ' succeeded'); } }));
    const t = s.tpls[s.tplSel];
    const setTpl = (k, v) => this.setState({ tpls: this.state.tpls.map((x, i) => i === s.tplSel ? Object.assign({}, x, { [k]: v }) : x) });
    const sample = { 'Contact name': 'Patrick Mugabo', 'Client name': 'Rwanda Transport Ltd', 'Policy class': 'motor fleet', 'Policy number': 'POL-2026-002', 'Insurer': 'Britam', 'Expiry date': '31 December 2026', 'Claim number': 'CLM-0402', 'Account manager': 'Kevin Rumanyika' };
    const fill = str => str.replace(/\[([^\]]+)\]/g, (m, k) => sample[k] || m);
    const mergeFields = Object.keys(sample).map(k => ({ label: k, insert: () => setTpl('body', t.body + (/\s$/.test(t.body) ? '' : ' ') + '[' + k + ']') }));
    const setU = k => e => this.setState({ uf: Object.assign({}, this.state.uf, { [k]: this.val(e) }) });
    return {
      accent, toast: s.toast, sections, sec, users, showUserForm: s.showUserForm, uf: s.uf,
      on: { uname: setU('name'), uemail: setU('email'), urole: setU('role'), ubranch: setU('branch') },
      toggleUserForm: () => this.setState({ showUserForm: !s.showUserForm }),
      addUser: () => { const f = s.uf; if (!f.name.trim() || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(f.email)) return this.flash('Add a name and a valid work email');
        this.setState({ users: s.users.concat([{ id: Date.now(), name: f.name, email: f.email, role: f.role, branch: f.branch, mfa: false, status: 'Invited' }]), showUserForm: false, uf: { name: '', email: '', role: 'Account executive', branch: 'Kigali' } }); this.flash('Invite sent to ' + f.email); },
      roleNames: s.roles, matrix, rolesChanged: s.rolesChanged, rolesClean: s.rolesChanged === 0,
      saveRoles: () => { this.setState({ rolesChanged: 0 }); this.flash('Permission changes saved and logged'); },
      listTabs, listRows, newVal: s.newVal, setNewVal: e => this.setState({ newVal: this.val(e) }),
      addVal: () => { const v = s.newVal.trim(); if (!v) return; const lists = Object.assign({}, s.lists); lists[s.list] = lists[s.list].concat([[v, v.toUpperCase().replace(/[^A-Z0-9]+/g, '_').slice(0, 12)]]); this.setState({ lists: lists, newVal: '' }); this.flash(v + ' added'); },
      wfTabs, stageRows,
      addStage: () => setStages(a => a.splice(a.length - 1, 0, ['New stage', 5, false])),
      saveStages: () => this.flash('Workflow saved. Open cases keep their current stage.'),
      rules, failed, noFailed: failed.length === 0, saveRules: () => this.flash('Rules saved. Next run at the top of the hour.'),
      tpls: s.tpls.map((x, i) => ({ name: x.name, approvalText: x.approval ? 'Needs approval' : 'Sends directly', style: navOn(i === s.tplSel), pick: () => this.setState({ tplSel: i }) })),
      tpl: t, mergeFields, preview: { subject: fill(t.subject), body: fill(t.body) },
      setSubject: e => setTpl('subject', this.val(e)), setBody: e => setTpl('body', this.val(e)), setApproval: e => setTpl('approval', this.val(e)),
      saveTpl: () => this.flash('Template "' + t.name + '" saved')
    };
  }

  view(V) {
    return (
      <>
      <div className="w-full h-screen flex font-sans text-[#1B1F24] bg-[#F4F3EF] overflow-hidden relative">
        <Sidebar active="admin" accent={V.accent} />
        <div className="grow flex flex-col min-w-0">
          <Topbar accent={V.accent} />
          <main className="grow p-[28px_32px] box-border flex flex-col gap-[20px] min-h-0 overflow-auto">
            <div className="flex flex-col gap-[4px]">
              <h1 className="m-0 text-[26px] font-semibold">
                Administration
              </h1>
              <div className="text-[14px] text-[#5B616B]">
                Change how the system works without a developer. Every change is recorded in the audit trail.
              </div>
            </div>
            <div className="grid grid-cols-[210px_minmax(0,1fr)] gap-[20px] items-start">
              <div className="flex flex-col gap-[2px] bg-[#FFFFFF] border border-[#DEDBD2] rounded-[12px] p-[8px]">
                {(V.sections || []).map((_sc, _sc_i) => (
                  <React.Fragment key={_sc_i}>
                    <button onClick={_sc?.pick} className="justify-start border-0" style={css(`${_sc?.style ?? ''}`)}>
                      {_sc?.label}
                    </button>
                  </React.Fragment>
                ))}
              </div>
              <div className="flex flex-col gap-[16px] min-w-0">
                {V.sec?.users ? (
                  <>
                    <div className="flex justify-between items-center">
                      <h2 className="m-0 text-[18px] font-semibold">
                        Users
                      </h2>
                      <button onClick={V.toggleUserForm} className="text-[#FFFFFF]" style={css(`background: ${V.accent ?? ''}; border-color: ${V.accent ?? ''}`)}>
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                          <path d="M12 5v14M5 12h14" />
                        </svg>
                        Add user
                      </button>
                    </div>
                    {V.showUserForm ? (
                      <>
                        <div className="bg-[#FFFFFF] border border-[#DEDBD2] rounded-[12px] p-[16px_18px] grid grid-cols-[repeat(4,minmax(0,1fr))_auto] gap-[12px] items-end">
                          <label>
                            Full name
                            <input value={V.uf?.name ?? ''} onChange={V.on?.uname} />
                          </label>
                          <label>
                            Work email
                            <input type="email" value={V.uf?.email ?? ''} onChange={V.on?.uemail} />
                          </label>
                          <label>
                            Role
                            <select value={V.uf?.role ?? ''} onChange={V.on?.urole}>
                              <option>
                                Account executive
                              </option>
                              <option>
                                Tender user
                              </option>
                              <option>
                                Claims officer
                              </option>
                              <option>
                                Policy administrator
                              </option>
                              <option>
                                Finance
                              </option>
                              <option>
                                Supervisor
                              </option>
                              <option>
                                Management
                              </option>
                              <option>
                                Administrator
                              </option>
                            </select>
                          </label>
                          <label>
                            Branch
                            <select value={V.uf?.branch ?? ''} onChange={V.on?.ubranch}>
                              <option>
                                Kigali
                              </option>
                              <option>
                                Musanze
                              </option>
                              <option>
                                Rubavu
                              </option>
                            </select>
                          </label>
                          <button onClick={V.addUser} className="text-[#FFFFFF]" style={css(`background: ${V.accent ?? ''}; border-color: ${V.accent ?? ''}`)}>
                            Create and send invite
                          </button>
                        </div>
                      </>
                    ) : null}
                    <div className="bg-[#FFFFFF] border border-[#DEDBD2] rounded-[12px] overflow-hidden">
                      <div className="grid grid-cols-[minmax(0,1.6fr)_150px_110px_90px_100px_240px] gap-[12px] p-[10px_18px] text-[12px] font-medium text-[#5B616B] bg-[#F4F3EF]">
                        <span>
                          User
                        </span>
                        <span>
                          Role
                        </span>
                        <span>
                          Branch
                        </span>
                        <span>
                          MFA
                        </span>
                        <span>
                          Status
                        </span>
                        <span />
                      </div>
                      {(V.users || []).map((_u, _u_i) => (
                        <React.Fragment key={_u_i}>
                          <div className="grid grid-cols-[minmax(0,1.6fr)_150px_110px_90px_100px_240px] gap-[12px] items-center p-[10px_18px] border-t border-t-[#DEDBD2] text-[14px]">
                            <div>
                              <div className="font-medium">
                                {_u?.name}
                              </div>
                              <div className="text-[13px] text-[#5B616B]">
                                {_u?.email}
                              </div>
                            </div>
                            <span>
                              {_u?.role}
                            </span>
                            <span>
                              {_u?.branch}
                            </span>
                            <span>
                              <span className="text-[12px] font-medium p-[3px_9px] rounded-[6px] whitespace-nowrap" style={css(`${_u?.mfaTone ?? ''}`)}>
                                {_u?.mfa}
                              </span>
                            </span>
                            <span>
                              <span className="text-[12px] font-medium p-[3px_9px] rounded-[6px] whitespace-nowrap" style={css(`${_u?.statusTone ?? ''}`)}>
                                {_u?.status}
                              </span>
                            </span>
                            <div className="flex gap-[6px] justify-end">
                              <button onClick={_u?.resetMfa}>
                                Reset MFA
                              </button>
                              <button onClick={_u?.toggle}>
                                {_u?.toggleLabel}
                              </button>
                            </div>
                          </div>
                        </React.Fragment>
                      ))}
                    </div>
                  </>
                ) : null}
                {V.sec?.roles ? (
                  <>
                    <div className="flex justify-between items-center">
                      <div>
                        <h2 className="m-0 text-[18px] font-semibold">
                          Roles and permissions
                        </h2>
                        <div className="text-[13px] text-[#5B616B]">
                          Tick what each role may do. Locked rows are sensitive (finance, KYC, admin).
                        </div>
                      </div>
                      <button onClick={V.saveRoles} disabled={!!(V.rolesClean)} className="text-[#FFFFFF]" style={css(`background: ${V.accent ?? ''}; border-color: ${V.accent ?? ''}`)}>
                        {"Save "}{V.rolesChanged}{" changes"}
                      </button>
                    </div>
                    <div className="bg-[#FFFFFF] border border-[#DEDBD2] rounded-[12px] overflow-auto">
                      <div className="grid grid-cols-[240px_repeat(8,minmax(0,1fr))] gap-0 p-[10px_18px] text-[12px] font-medium text-[#5B616B] bg-[#F4F3EF] items-end">
                        <span>
                          Permission
                        </span>
                        {(V.roleNames || []).map((_rn, _rn_i) => (
                          <React.Fragment key={_rn_i}>
                            <span className="text-center">
                              {_rn}
                            </span>
                          </React.Fragment>
                        ))}
                      </div>
                      {(V.matrix || []).map((_pm, _pm_i) => (
                        <React.Fragment key={_pm_i}>
                          <div className="grid grid-cols-[240px_repeat(8,minmax(0,1fr))] p-[9px_18px] border-t border-t-[#DEDBD2] text-[14px] items-center">
                            <span className="flex items-center gap-[6px]">
                              {_pm?.sensitive ? (
                                <>
                                  <span className="text-[#8A4B08]">
                                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                      <rect x="5" y="11" width="14" height="10" rx="2" />
                                      <path d="M8 11V7a4 4 0 0 1 8 0v4" />
                                    </svg>
                                  </span>
                                </>
                              ) : null}
                              <span>
                                {_pm?.label}
                              </span>
                            </span>
                            {(_pm?.cells || []).map((_cell, _cell_i) => (
                              <React.Fragment key={_cell_i}>
                                <span className="flex justify-center">
                                  <input type="checkbox" checked={!!(_cell?.on)} onChange={_cell?.toggle} aria-label={_cell?.aria} />
                                </span>
                              </React.Fragment>
                            ))}
                          </div>
                        </React.Fragment>
                      ))}
                    </div>
                  </>
                ) : null}
                {V.sec?.lists ? (
                  <>
                    <div className="flex justify-between items-center">
                      <h2 className="m-0 text-[18px] font-semibold">
                        Reference lists
                      </h2>
                      <div className="flex gap-[8px]">
                        {(V.listTabs || []).map((_lt, _lt_i) => (
                          <React.Fragment key={_lt_i}>
                            <button onClick={_lt?.pick} className="rounded-[18px]" style={css(`${_lt?.style ?? ''}`)}>
                              {_lt?.label}
                            </button>
                          </React.Fragment>
                        ))}
                      </div>
                    </div>
                    <div className="bg-[#FFFFFF] border border-[#DEDBD2] rounded-[12px] overflow-hidden">
                      <div className="grid grid-cols-[minmax(0,1fr)_130px_90px_90px] gap-[12px] p-[10px_18px] text-[12px] font-medium text-[#5B616B] bg-[#F4F3EF]">
                        <span>
                          Value
                        </span>
                        <span>
                          Code
                        </span>
                        <span>
                          Active
                        </span>
                        <span>
                          Order
                        </span>
                      </div>
                      {(V.listRows || []).map((_lv, _lv_i) => (
                        <React.Fragment key={_lv_i}>
                          <div className="grid grid-cols-[minmax(0,1fr)_130px_90px_90px] gap-[12px] items-center p-[10px_18px] border-t border-t-[#DEDBD2] text-[14px]">
                            <span style={css(`${_lv?.labelStyle ?? ''}`)}>
                              {_lv?.label}
                            </span>
                            <span className="font-mono text-[13px] text-[#5B616B]">
                              {_lv?.code}
                            </span>
                            <span>
                              <input type="checkbox" checked={!!(_lv?.active)} onChange={_lv?.toggle} aria-label={`Active: ${_lv?.label ?? ''}`} />
                            </span>
                            <span className="flex gap-[4px]">
                              <button onClick={_lv?.up} aria-label="Move up" className="w-[32px] h-[32px] p-0 justify-center">
                                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                  <path d="M6 15l6-6 6 6" />
                                </svg>
                              </button>
                              <button onClick={_lv?.down} aria-label="Move down" className="w-[32px] h-[32px] p-0 justify-center">
                                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                  <path d="M6 9l6 6 6-6" />
                                </svg>
                              </button>
                            </span>
                          </div>
                        </React.Fragment>
                      ))}
                      <div className="flex gap-[10px] p-[12px_18px] border-t border-t-[#DEDBD2] bg-[#F4F3EF]">
                        <input value={V.newVal ?? ''} onChange={V.setNewVal} placeholder="New value" aria-label="New value" className="w-[300px]" />
                        <button onClick={V.addVal}>
                          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                            <path d="M12 5v14M5 12h14" />
                          </svg>
                          Add value
                        </button>
                        <span className="text-[13px] text-[#5B616B] self-center">
                          Values are deactivated, never deleted, so history stays intact.
                        </span>
                      </div>
                    </div>
                  </>
                ) : null}
                {V.sec?.stages ? (
                  <>
                    <div className="flex justify-between items-center">
                      <div>
                        <h2 className="m-0 text-[18px] font-semibold">
                          Workflow stages
                        </h2>
                        <div className="text-[13px] text-[#5B616B]">
                          Order, target days per stage, and which stage closes the case.
                        </div>
                      </div>
                      <div className="flex gap-[8px]">
                        {(V.wfTabs || []).map((_wt, _wt_i) => (
                          <React.Fragment key={_wt_i}>
                            <button onClick={_wt?.pick} className="rounded-[18px]" style={css(`${_wt?.style ?? ''}`)}>
                              {_wt?.label}
                            </button>
                          </React.Fragment>
                        ))}
                      </div>
                    </div>
                    <div className="bg-[#FFFFFF] border border-[#DEDBD2] rounded-[12px] overflow-hidden">
                      <div className="grid grid-cols-[40px_minmax(0,1fr)_110px_90px_130px] gap-[12px] p-[10px_18px] text-[12px] font-medium text-[#5B616B] bg-[#F4F3EF]">
                        <span>
                          #
                        </span>
                        <span>
                          Stage name
                        </span>
                        <span>
                          Target days
                        </span>
                        <span>
                          Final
                        </span>
                        <span />
                      </div>
                      {(V.stageRows || []).map((_st, _st_i) => (
                        <React.Fragment key={_st_i}>
                          <div className="grid grid-cols-[40px_minmax(0,1fr)_110px_90px_130px] gap-[12px] items-center p-[10px_18px] border-t border-t-[#DEDBD2] text-[14px]">
                            <span className="text-[#5B616B]">
                              {_st?.n}
                            </span>
                            <input value={_st?.name ?? ''} onChange={_st?.setName} aria-label="Stage name" />
                            <input type="number" value={_st?.sla ?? ''} onChange={_st?.setSla} aria-label="Target days" className="w-[90px]" />
                            <span>
                              <input type="checkbox" checked={!!(_st?.terminal)} onChange={_st?.setTerminal} aria-label="Final stage" />
                            </span>
                            <span className="flex gap-[4px]">
                              <button onClick={_st?.up} aria-label="Move up" className="w-[32px] h-[32px] p-0 justify-center">
                                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                  <path d="M6 15l6-6 6 6" />
                                </svg>
                              </button>
                              <button onClick={_st?.down} aria-label="Move down" className="w-[32px] h-[32px] p-0 justify-center">
                                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                  <path d="M6 9l6 6 6-6" />
                                </svg>
                              </button>
                              <button onClick={_st?.remove} aria-label="Remove stage" className="w-[32px] h-[32px] p-0 justify-center text-[#A8261B]">
                                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                  <path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13" />
                                </svg>
                              </button>
                            </span>
                          </div>
                        </React.Fragment>
                      ))}
                      <div className="flex gap-[10px] p-[12px_18px] border-t border-t-[#DEDBD2] bg-[#F4F3EF]">
                        <button onClick={V.addStage}>
                          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                            <path d="M12 5v14M5 12h14" />
                          </svg>
                          Add stage
                        </button>
                        <button onClick={V.saveStages} className="text-[#FFFFFF]" style={css(`background: ${V.accent ?? ''}; border-color: ${V.accent ?? ''}`)}>
                          Save workflow
                        </button>
                      </div>
                    </div>
                  </>
                ) : null}
                {V.sec?.rules ? (
                  <>
                    <div className="flex justify-between items-center">
                      <div>
                        <h2 className="m-0 text-[18px] font-semibold">
                          Automation rules
                        </h2>
                        <div className="text-[13px] text-[#5B616B]">
                          Change the numbers to adjust timing. Rules run every hour.
                        </div>
                      </div>
                      <button onClick={V.saveRules} className="text-[#FFFFFF]" style={css(`background: ${V.accent ?? ''}; border-color: ${V.accent ?? ''}`)}>
                        Save rules
                      </button>
                    </div>
                    <div className="bg-[#FFFFFF] border border-[#DEDBD2] rounded-[12px] overflow-hidden">
                      {(V.rules || []).map((_ru, _ru_i) => (
                        <React.Fragment key={_ru_i}>
                          <div className="flex items-center gap-[14px] p-[14px_18px] border-t border-t-[#DEDBD2] text-[14px]" style={css(`${_ru?.rowStyle ?? ''}`)}>
                            <input type="checkbox" checked={!!(_ru?.active)} onChange={_ru?.toggle} aria-label="Rule active" />
                            <span className="grow flex items-center gap-[6px] flex-wrap">
                              {_ru?.a}
                              <input type="number" value={_ru?.n ?? ''} onChange={_ru?.setN} aria-label="Days" className="w-[70px] h-[32px] text-center font-semibold" />
                              {_ru?.b}
                            </span>
                            <span className="font-mono text-[12px] text-[#5B616B]">
                              {_ru?.code}
                            </span>
                          </div>
                        </React.Fragment>
                      ))}
                    </div>
                    <h3 className="m-[4px_0_0] text-[16px] font-semibold">
                      Failed rule runs
                    </h3>
                    <div className="bg-[#FFFFFF] border border-[#DEDBD2] rounded-[12px] overflow-hidden">
                      {(V.failed || []).map((_fe, _fe_i) => (
                        <React.Fragment key={_fe_i}>
                          <div className="flex items-center gap-[14px] p-[12px_18px] border-t border-t-[#DEDBD2] text-[14px]">
                            <span className="text-[#A8261B]">
                              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                <path d="M12 3l10 18H2z" />
                                <path d="M12 10v4M12 17v.5" />
                              </svg>
                            </span>
                            <div className="grow">
                              <div className="font-medium">
                                {_fe?.rule}{" on "}{_fe?.rec}
                              </div>
                              <div className="text-[13px] text-[#5B616B]">
                                {_fe?.err}{" \u00b7 "}{_fe?.attempts}{" attempts"}
                              </div>
                            </div>
                            <button onClick={_fe?.retry}>
                              Retry
                            </button>
                          </div>
                        </React.Fragment>
                      ))}
                      {V.noFailed ? (
                        <>
                          <div className="p-[20px_18px] text-[#1E6B3A] text-[14px]">
                            No failed runs. All rules are processing normally.
                          </div>
                        </>
                      ) : null}
                    </div>
                  </>
                ) : null}
                {V.sec?.templates ? (
                  <>
                    <h2 className="m-0 text-[18px] font-semibold">
                      Email templates
                    </h2>
                    <div className="grid grid-cols-[240px_minmax(0,1fr)_minmax(0,1fr)] gap-[16px] items-start">
                      <div className="bg-[#FFFFFF] border border-[#DEDBD2] rounded-[12px] p-[8px] flex flex-col gap-[2px]">
                        {(V.tpls || []).map((_tp, _tp_i) => (
                          <React.Fragment key={_tp_i}>
                            <button onClick={_tp?.pick} className="justify-start border-0 h-auto p-[10px_12px] flex-col items-start gap-[2px]" style={css(`${_tp?.style ?? ''}`)}>
                              <span>
                                {_tp?.name}
                              </span>
                              <span className="text-[12px] font-normal text-[#5B616B]">
                                {_tp?.approvalText}
                              </span>
                            </button>
                          </React.Fragment>
                        ))}
                      </div>
                      <div className="bg-[#FFFFFF] border border-[#DEDBD2] rounded-[12px] p-[18px] flex flex-col gap-[12px]">
                        <label>
                          Subject
                          <input value={V.tpl?.subject ?? ''} onChange={V.setSubject} />
                        </label>
                        <label>
                          Body
                          <textarea rows="9" value={V.tpl?.body ?? ''} onChange={V.setBody} />
                        </label>
                        <div className="flex flex-wrap gap-[6px] items-center">
                          <span className="text-[12px] text-[#5B616B]">
                            Insert field:
                          </span>
                          {(V.mergeFields || []).map((_mf, _mf_i) => (
                            <React.Fragment key={_mf_i}>
                              <button onClick={_mf?.insert} className="h-[28px] p-[0_10px] text-[12px] rounded-[14px] bg-[#E3EDF5] text-[#174766] border-[#E3EDF5]">
                                {_mf?.label}
                              </button>
                            </React.Fragment>
                          ))}
                        </div>
                        <label className="flex-row items-center gap-[8px] text-[#1B1F24]">
                          <input type="checkbox" checked={!!(V.tpl?.approval)} onChange={V.setApproval} />
                          Emails from this template need approval before sending
                        </label>
                        <button onClick={V.saveTpl} className="text-[#FFFFFF]" style={css(`background: ${V.accent ?? ''}; border-color: ${V.accent ?? ''}`)}>
                          Save template
                        </button>
                      </div>
                      <div className="bg-[#F4F3EF] border border-dashed border-[#DEDBD2] rounded-[12px] p-[18px] flex flex-col gap-[10px]">
                        <div className="text-[12px] font-semibold text-[#5B616B] tracking-[0.04em] uppercase">
                          Preview with sample data
                        </div>
                        <div className="text-[15px] font-semibold">
                          {V.preview?.subject}
                        </div>
                        <div className="text-[14px] leading-[1.6] whitespace-pre-wrap">
                          {V.preview?.body}
                        </div>
                      </div>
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
