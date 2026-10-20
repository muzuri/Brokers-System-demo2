import React from 'react';
import { DCLogic, A, css } from '../lib/dc.jsx';
import Sidebar from '../components/Sidebar.jsx';
import Topbar from '../components/Topbar.jsx';
import Toast from '../components/Toast.jsx';

// Generated from the BrokerDesk design mockup (Commission.dc.html). Logic below is the screen's state and actions;
// view() is the markup. Replace the in-memory sample data with API calls when wiring a backend.
export default class Commission extends DCLogic {
  static screenKey = 'commission';

  tone(t) { return ({red:'color:#A8261B;background:#FBE9E7',amber:'color:#8A4B08;background:#FCF0DC',green:'color:#1E6B3A;background:#E4F2E8',blue:'color:#174766;background:#E3EDF5',grey:'color:#5B616B;background:#ECEAE3',violet:'color:#5B3F8C;background:#EEE8F6'})[t] || ''; }
  flash(msg) { this.setState({ toast: msg }); clearTimeout(this._t); this._t = setTimeout(() => this.setState({ toast: '' }), 2600); }
  componentWillUnmount() { clearTimeout(this._t); if (this._iv) clearInterval(this._iv); }
  val(e) { return e && e.target ? (e.target.type === 'checkbox' ? e.target.checked : e.target.value) : e; }
  rwf(n) { n = Number(n || 0); const a = Math.abs(n), sg = n < 0 ? '-' : ''; if (a >= 1e9) return sg + 'RWF ' + (Math.round(a / 1e8) / 10) + 'B'; if (a >= 1e6) return sg + 'RWF ' + (Math.round(a / 1e5) / 10) + 'M'; if (a >= 1e3) return sg + 'RWF ' + Math.round(a / 1e3) + 'K'; return sg + 'RWF ' + a; }
  rwfF(n) { n = Number(n || 0); return (n < 0 ? '-' : '') + 'RWF ' + Math.abs(Math.round(n)).toLocaleString('en-GB'); }
  fmtD(d) { if (!d) return 'Not set'; const p = d.split('-'); return Number(p[2]) + ' ' + ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'][Number(p[1]) - 1] + ' ' + p[0]; }
  fmtS(d) { if (!d) return '—'; const p = d.split('-'); return Number(p[2]) + ' ' + ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'][Number(p[1]) - 1]; }
  dd(d) { return Math.round((new Date(d + 'T00:00:00') - new Date('2026-09-24T00:00:00')) / 86400000); }
  pill(on, accent) { return on ? 'background:' + accent + ';color:#FFFFFF;border-color:' + accent : ''; }
  tabSt(on, accent) { return on ? 'font-weight:600;color:' + accent + ';border-bottom:2px solid ' + accent : 'color:#5B616B;border-bottom:2px solid transparent'; }

  constructor(props) {
    super(props);
    const L = (ref, client, decl, exp) => ({ ref, client, decl, exp });
    const S = (id, insurer, ref, uploaded, lines, mode) => ({ id, insurer, ref, uploaded, lines, period: 'Aug 2026', matched: mode ? lines.map((l, i) => i).filter(i => lines[i].decl !== null && lines[i].exp !== null) : [], ran: !!mode, resolved: {}, drafts: {}, done: mode === true });
    this.state = { toast: '', tab: 'over', ltab: 'lines', period: 'August 2026', insF: '', selId: 1, chased: {}, saved: {},
      agreements: [['Sanlam', 'Medical', 12], ['Sanlam', 'Property', 15], ['Britam', 'Motor', 12.5], ['Britam', 'Liability', 15], ['Old Mutual', 'Agriculture', 12], ['Radiant', 'Property', 15], ['Prime Insurance', 'Liability', 13], ['SONARWA', 'Marine', 11]].map(a => ({ ins: a[0], cls: a[1], rate: a[2], from: '1 Jan 2026', terms: '30 days after premium' })),
      stmts: [
        S(1, 'Sanlam', 'SAN-0826-114', '5 Sep 2026', [L('POL-2026-001', 'City Hotels Group', 3.6e6, 3.6e6), L('POL-2026-004', 'Musanze Agro Ltd', 1.15e6, 1.265e6), L('POL-2026-008', 'Sunrise School', 2.22e6, 2.22e6), L('POL-2026-031', 'Kigali City Market', 0.845e6, 0.845e6), L('POL-2026-033', 'Akagera Lodge', 0.312e6, 0.312e6), L('POL-2025-990', 'Unknown policy', 0.096e6, null), L('POL-2026-021', 'Green Hills School', null, 0.58e6)], 'ran'),
        S(2, 'Britam', 'BR-0826-771', '6 Sep 2026', [L('POL-2026-002', 'Rwanda Transport Ltd', 2.36e6, 2.36e6), L('POL-2026-007', 'Prime Retail Ltd', 0.92e6, 0.92e6), L('POL-2026-011', 'Horizon Energy Ltd', 1.55e6, 1.62e6), L('POL-2026-040', 'Kigali Motors', 0.41e6, 0.41e6)], 'ran'),
        S(3, 'Old Mutual', 'OM-2026-08-19', '4 Sep 2026', [L('POL-2026-006', 'Green Farm Ltd', 1.7e6, 1.7e6), L('POL-2026-044', 'Inzozi Bakery', 0.36e6, 0.36e6)], true),
        S(4, 'Radiant', 'RAD-0826-310', '8 Sep 2026', [L('POL-2026-003', 'Akagera Resort', 0.63e6, 0.63e6), L('POL-2026-005', 'Kigali Estates Ltd', 4.71e6, 4.71e6), L('POL-2026-050', 'Nyamata Clinic', 0.45e6, 0.52e6), L('POL-2026-051', 'Rubavu Hotel', null, 0.38e6)], 'ran'),
        S(5, 'Prime Insurance', 'PRM-0826-22', '9 Sep 2026', [L('POL-2026-009', 'Kibagabaga Medical Centre', 4.08e6, 4.08e6)], true),
        S(6, 'SONARWA', 'SON-0826-12', '10 Sep 2026', [L('POL-2026-010', 'East Africa Traders Ltd', 0.83e6, 0.83e6), L('POL-2026-061', 'Kivu Shipping', 1.2e6, 1.2e6)], true)
      ] };
  }
  lineState(st, i) { const l = st.lines[i]; const matched = st.matched.indexOf(i) >= 0; if (!st.ran) return 'Pending'; if (l.decl === null) return st.resolved[i] ? 'Resolved' : 'Missing'; if (l.exp === null) return st.resolved[i] ? 'Resolved' : 'Unmatched'; if (matched && Math.abs(l.decl - l.exp) < 1) return 'Matched'; return st.resolved[i] ? 'Resolved' : 'Mismatch'; }
  renderVals() {
    const s = this.state, accent = this.props.accent ?? '#1F5F8B';
    const stTone = { 'Reconciled': 'green', 'In progress': 'amber', 'In review': 'blue', 'Exceptions': 'red', 'Not started': 'grey' };
    const calc = st => { let tot = 0, mat = 0, un = 0, ex = 0, exAmt = 0; st.lines.forEach((l, i) => { const ls = this.lineState(st, i); if (l.decl !== null) tot += l.decl; if (ls === 'Matched' || ls === 'Resolved') mat += (l.decl || 0); else if (l.decl !== null) un += l.decl; if (ls === 'Mismatch' || ls === 'Unmatched' || ls === 'Missing') { ex++; exAmt += Math.abs((l.decl || 0) - (l.exp || 0)); } });
      const status = st.done ? 'Reconciled' : !st.ran ? 'Not started' : ex ? 'Exceptions' : 'In review'; return { tot, mat, un, ex, exAmt, status, pct: tot ? Math.round(mat / tot * 100) : 0 }; };
    const visible = s.stmts.filter(st => !s.insF || st.insurer === s.insF);
    const stList = visible.map(st => { const c = calc(st); return { period: st.period, insurer: st.insurer, ref: st.ref, totalS: this.rwf(c.tot), matchedS: this.rwf(c.mat), unmatchedS: this.rwf(c.un), ex: c.ex, exStyle: c.ex ? 'color:#A8261B;font-weight:600' : '', status: c.status === 'Exceptions' && st.id === s.selId ? 'In progress' : c.status, tone: this.tone(stTone[c.status === 'Exceptions' && st.id === s.selId ? 'In progress' : c.status]), rowStyle: st.id === s.selId ? 'background:#E3EDF5' : '', pick: () => this.setState({ selId: st.id, ltab: 'lines' }) }; });
    const raw = s.stmts.find(st => st.id === s.selId) || s.stmts[0];
    const updS = fn => this.setState({ stmts: this.state.stmts.map(st => { if (st.id !== raw.id) return st; const x = JSON.parse(JSON.stringify(st)); fn(x); return x; }) });
    const c = calc(raw);
    const lines = raw.lines.map((l, i) => { const ls = this.lineState(raw, i), diff = (l.decl || 0) - (l.exp || 0);
      return { ref: l.ref, client: l.client, declS: l.decl === null ? '—' : this.rwfF(l.decl), expS: l.exp === null ? '—' : this.rwfF(l.exp), diffS: l.decl === null || l.exp === null ? this.rwfF(l.decl === null ? -l.exp : l.decl) : this.rwfF(diff), diffStyle: Math.abs(diff) >= 1 ? 'color:#A8261B;font-weight:600' : 'color:#5B616B', state: ls, tone: this.tone({ Matched: 'green', Resolved: 'green', Mismatch: 'red', Unmatched: 'amber', Missing: 'amber', Pending: 'grey' }[ls]), rowStyle: ls === 'Mismatch' ? 'background:#FDF6F5' : '' }; });
    const exceptions = [];
    raw.lines.forEach((l, i) => { const ls = this.lineState(raw, i); if (ls === 'Mismatch' || ls === 'Unmatched' || ls === 'Missing') { const dr = raw.drafts[i] || { action: '', note: '' };
      exceptions.push({ title: l.ref + ': ' + (ls === 'Mismatch' ? 'underpayment' : ls === 'Missing' ? 'missing from statement' : 'no matching policy'), detail: ls === 'Mismatch' ? 'Declared ' + this.rwfF(l.decl) + ', expected ' + this.rwfF(l.exp) : ls === 'Missing' ? 'Expected ' + this.rwfF(l.exp) + ' for ' + l.client + ' was not paid' : this.rwfF(l.decl) + ' paid for a policy we cannot find', action: dr.action, note: dr.note, cantResolve: !dr.action,
        setAction: e => updS(x => { x.drafts[i] = Object.assign({ action: '', note: '' }, x.drafts[i], { action: this.val(e) }); }), setNote: e => updS(x => { x.drafts[i] = Object.assign({ action: '', note: '' }, x.drafts[i], { note: this.val(e) }); }),
        resolve: () => { updS(x => { x.resolved[i] = dr.action; }); this.flash(l.ref + ': ' + dr.action.toLowerCase()); } }); } });
    const sel = { insurer: raw.insurer, period: raw.period, ref: raw.ref, uploaded: raw.uploaded, status: raw.done ? 'Reconciled' : raw.ran ? 'In progress' : 'Not started', tone: this.tone(raw.done ? 'green' : raw.ran ? 'amber' : 'grey'), totalS: this.rwf(c.tot), matchedS: this.rwf(c.mat), unmatchedS: this.rwf(c.un), ex: c.ex, exAmt: this.rwf(c.exAmt), pct: c.pct, bar: 'width:' + c.pct + '%',
      done: raw.done, cantRecon: raw.done || !raw.ran || exceptions.length > 0, reconHint: raw.done ? '' : !raw.ran ? 'Run auto-match first.' : exceptions.length ? 'Resolve ' + exceptions.length + ' exception(s) to finish.' : '', lines, exceptions, noEx: exceptions.length === 0, exEmpty: raw.ran ? 'No open exceptions on this statement.' : 'Run auto-match to find differences.' };
    // global figures
    let earned = 0, received = 0; s.stmts.forEach(st => st.lines.forEach((l, i) => { earned += l.exp || 0; const ls = this.lineState(st, i); if (st.done || ls === 'Matched' || ls === 'Resolved') received += l.decl || 0; }));
    earned = earned + 98e6; received = received + 63e6;
    const allExRaw = [];
    s.stmts.forEach(st => st.lines.forEach((l, i) => { const ls = this.lineState(st, i); if (ls === 'Mismatch' || ls === 'Unmatched' || ls === 'Missing') allExRaw.push({ ref: 'EXC-2026-0' + (80 + allExRaw.length), client: l.client + ' (' + l.ref + ')', type: ls === 'Mismatch' ? 'Underpayment' : ls === 'Missing' ? 'Missing from statement' : 'Unknown policy', amt: Math.abs((l.decl || 0) - (l.exp || 0)), age: 8 + i * 2, status: st.drafts[i] && st.drafts[i].action ? 'Query drafted' : 'Open', owner: ['Kevin Rumanyika', 'Diane Ingabire', 'Marie Uwase'][i % 3] }); }));
    const seededEx = [{ ref: 'EXC-2026-0071', client: 'Hollard Motor (HOL-10091)', type: 'Incorrect rate', amt: 0.235e6, age: 21, status: 'Query sent', owner: 'Diane Ingabire' }];
    const allEx = seededEx.concat(allExRaw).map(e => Object.assign({}, e, { amtS: this.rwfF(e.amt), typeTone: this.tone(e.type === 'Underpayment' ? 'red' : e.type === 'Incorrect rate' ? 'violet' : 'amber'), stTone: this.tone(e.status === 'Open' ? 'amber' : 'blue'), ageStyle: e.age > 14 ? 'color:#A8261B;font-weight:600' : '' }));
    const exTotal = allEx.reduce((a, e) => a + e.amt, 0);
    const recTot = s.stmts.reduce((a, st) => a + calc(st).tot, 0), recMat = s.stmts.reduce((a, st) => a + calc(st).mat, 0);
    const m = { earned: this.rwf(earned), received: this.rwf(received), out: this.rwf(earned - received), overdue: this.rwf(19.9e6), var: this.rwf(exTotal), varSub: allEx.length + ' open exceptions', rate: Math.round(recMat / recTot * 100) + '%' };
    const tr = [['Jan', 64, 52, 12], ['Feb', 71, 60, 11], ['Mar', 69, 58, 11], ['Apr', 82, 70, 12], ['May', 90, 78, 12], ['Jun', 86, 70, 16], ['Jul', 98, 80, 18], ['Aug', Math.round(earned / 1e6), Math.round(received / 1e6), Math.round((earned - received) / 1e6)]];
    const tmax = Math.max.apply(null, tr.map(x => x[1]));
    const trend = tr.map(x => ({ m: x[0], e: 'height:' + Math.round(x[1] / tmax * 130) + 'px', r: 'height:' + Math.round(x[2] / tmax * 130) + 'px', o: 'height:' + Math.round(x[3] / tmax * 130) + 'px', tip: x[0] + ': earned ' + x[1] + 'M, received ' + x[2] + 'M, outstanding ' + x[3] + 'M' }));
    const agC = ['#1baf7a', '#2a78d6', '#eda100', '#e34948'];
    const agD = [['Sanlam', 9.8, 4.2, 2.1, 1.4], ['Britam', 6.1, 2.9, 1.2, 0.6], ['Radiant', 4.4, 3.8, 2.6, 2.0], ['Old Mutual', 3.2, 1.1, 0.3, 0], ['Prime Insurance', 2.6, 1.4, 0.9, 0.4], ['SONARWA', 2.0, 0.8, 0.5, 1.1]];
    const agMax = Math.max.apply(null, agD.map(a => a[1] + a[2] + a[3] + a[4]));
    const aging = agD.map(a => { const tot = a[1] + a[2] + a[3] + a[4]; return { name: a[0], totS: 'RWF ' + (Math.round(tot * 10) / 10) + 'M', b0: 'RWF ' + a[1] + 'M', b1: 'RWF ' + a[2] + 'M', b2: 'RWF ' + a[3] + 'M', b3: a[4] ? 'RWF ' + a[4] + 'M' : '—', tip: a[0] + ': 0–30 ' + a[1] + 'M, 31–60 ' + a[2] + 'M, 61–90 ' + a[3] + 'M, 90+ ' + a[4] + 'M',
      segs: [a[1], a[2], a[3], a[4]].map((v, i) => 'width:' + (v / agMax * 100) + '%;background:' + agC[i]), chaseLabel: s.chased[a[0]] ? 'Chased' : 'Chase insurer', chase: () => { this.setState({ chased: Object.assign({}, this.state.chased, { [a[0]]: true }) }); this.flash('Statement of account requested from ' + a[0]); } }; });
    const tabDefs = [['over', 'Overview'], ['rec', 'Reconciliation'], ['recv', 'Receivables'], ['exc', 'Exceptions and disputes'], ['agr', 'Agreements'], ['rep', 'Reports']];
    const tab = {}; tabDefs.forEach(t => tab[t[0]] = s.tab === t[0]);
    const lt = { lines: s.ltab === 'lines', exc: s.ltab === 'exc', docs: s.ltab === 'docs' };
    const reports = [['Commission earned by insurer', 'Earned vs received per insurer, any period.'], ['Commission by account executive', 'For targets and incentives.'], ['Receivables aging', 'Outstanding commission by age band.'], ['Reconciliation summary', 'Statements matched, exceptions and write-offs.'], ['Commission by class', 'Revenue split by insurance class.'], ['Audit export', 'Every match, override and write-off with user and time.']].map(r => ({ name: r[0], desc: r[1], run: () => this.flash(r[0] + ' downloaded (Excel)') }));
    return {
      accent, toast: s.toast, m, period: s.period, setPeriod: e => this.setState({ period: this.val(e) }), insF: s.insF, setInsF: e => this.setState({ insF: this.val(e) }),
      tabs: tabDefs.map(t => ({ label: t[1], style: this.tabSt(t[0] === s.tab, accent), pick: () => this.setState({ tab: t[0] }) })), tab,
      go: { recv: () => this.setState({ tab: 'recv' }), exc: () => this.setState({ tab: 'exc' }), agr: () => this.setState({ tab: 'agr' }) },
      stList, sel, ltabs: [['lines', 'Statement lines'], ['exc', 'Exceptions (' + exceptions.length + ')'], ['docs', 'Documents']].map(x => ({ label: x[1], style: this.tabSt(x[0] === s.ltab, accent), pick: () => this.setState({ ltab: x[0] }) })), lt,
      autoMatch: () => { let n = 0; updS(x => { x.ran = true; x.matched = []; x.lines.forEach((l, i) => { if (l.decl !== null && l.exp !== null) { x.matched.push(i); if (Math.abs(l.decl - l.exp) < 1) n++; } }); }); this.flash(n + ' lines matched. Differences moved to exceptions.'); },
      reconcile: () => { updS(x => { x.done = true; }); this.flash(raw.ref + ' reconciled. Received commission posted to each policy.'); },
      upload: () => { const id = s.stmts.length + 1; this.setState({ stmts: s.stmts.concat([{ id: id, insurer: 'MUA', ref: 'MUA-0826-0' + id, uploaded: '24 Sep 2026', period: 'Aug 2026', matched: [], ran: false, resolved: {}, drafts: {}, done: false, lines: [{ ref: 'POL-2026-070', client: 'Kigali City Market', decl: 1.1e6, exp: 1.1e6 }, { ref: 'POL-2026-071', client: 'Huye Bakery Ltd', decl: 0.2e6, exp: 0.25e6 }] }]), selId: id, ltab: 'lines' }); this.flash('MUA statement uploaded. 2 lines read.'); },
      extract: () => this.flash('Lines read from the PDF and added for checking'), inquiry: () => this.flash('Inquiry email drafted to ' + raw.insurer), report: () => this.flash('Commission report downloaded (Excel)'),
      trend, aging, agingLegend: [['0–30 days', agC[0]], ['31–60 days', agC[1]], ['61–90 days', agC[2]], ['Over 90 days', agC[3]]].map(x => ({ l: x[0], c: x[1] })),
      allEx: s.tab === 'over' ? allEx.slice(0, 4) : allEx, noAllEx: allEx.length === 0, excTitle: s.tab === 'over' ? 'Top exceptions' : 'All exceptions and disputes', showExcLink: s.tab === 'over',
      agreements: s.agreements.map((a, i) => Object.assign({}, a, { saved: s.saved[i] ? 'Saved' : '', setRate: e => { const v = Number(this.val(e)); this.setState({ agreements: this.state.agreements.map((x, j) => j === i ? Object.assign({}, x, { rate: v }) : x), saved: Object.assign({}, this.state.saved, { [i]: true }) }); } })),
      reports
    };
  }

  view(V) {
    return (
      <>
      <div className="w-full h-screen flex font-sans text-[#1B1F24] bg-[#F4F3EF] overflow-hidden relative">
        <Sidebar active="commission" accent={V.accent} />
        <div className="grow flex flex-col min-w-0">
          <Topbar accent={V.accent} />
          <main className="grow p-[24px_28px] box-border flex flex-col gap-[18px] min-h-0 overflow-auto">
            <div className="flex items-end justify-between">
              <div className="flex flex-col gap-[4px]">
                <h1 className="m-0 text-[26px] font-semibold tracking-[-0.015em]">
                  Commission management
                </h1>
                <div className="text-[14px] text-[#5B616B]">
                  Reconcile insurer statements, track earnings and collections, and resolve exceptions.
                </div>
              </div>
              <div className="flex gap-[8px]">
                <select value={V.period ?? ''} onChange={V.setPeriod} aria-label="Period" className="h-[36px]">
                  <option>
                    August 2026
                  </option>
                  <option>
                    July 2026
                  </option>
                </select>
                <select value={V.insF ?? ''} onChange={V.setInsF} aria-label="Insurer" className="h-[36px]">
                  <option value="">
                    All insurers
                  </option>
                  <option>
                    Sanlam
                  </option>
                  <option>
                    Britam
                  </option>
                  <option>
                    Old Mutual
                  </option>
                  <option>
                    Radiant
                  </option>
                  <option>
                    Prime Insurance
                  </option>
                  <option>
                    SONARWA
                  </option>
                </select>
              </div>
            </div>
            <div role="tablist" className="flex gap-[22px] border-b border-b-[#DEDBD2]">
              {(V.tabs || []).map((_t, _t_i) => (
                <React.Fragment key={_t_i}>
                  <button role="tab" onClick={_t?.pick} className="h-[40px] p-[0_2px] border-0 rounded-[0] bg-transparent text-[14px]" style={css(`${_t?.style ?? ''}`)}>
                    {_t?.label}
                  </button>
                </React.Fragment>
              ))}
            </div>
            <div className="grid grid-cols-[repeat(6,minmax(0,1fr))] gap-[10px]">
              <div className="p-[14px_16px] bg-[#FFFFFF] border border-[#DEDBD2] rounded-[12px] flex gap-[12px] min-w-0">
                <span className="w-[36px] h-[36px] shrink-0 rounded-[10px] bg-[#E4F2E8] text-[#1E6B3A] flex items-center justify-center">
                  <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <ellipse cx="12" cy="6" rx="7" ry="3" />
                    <path d="M5 6v6c0 1.7 3.1 3 7 3s7-1.3 7-3V6M5 12v6c0 1.7 3.1 3 7 3s7-1.3 7-3v-6" />
                  </svg>
                </span>
                <span className="flex flex-col gap-[2px] min-w-0">
                  <span className="text-[12px] font-medium text-[#5B616B]">
                    Commission earned
                  </span>
                  <span className="text-[21px] font-semibold tracking-[-0.01em] text-[#1B1F24] whitespace-nowrap">
                    {V.m?.earned}
                  </span>
                  <span className="text-[12px] text-[#5B616B]">
                    Current period
                  </span>
                </span>
              </div>
              <div className="p-[14px_16px] bg-[#FFFFFF] border border-[#DEDBD2] rounded-[12px] flex gap-[12px] min-w-0">
                <span className="w-[36px] h-[36px] shrink-0 rounded-[10px] bg-[#E3EDF5] text-[#174766] flex items-center justify-center">
                  <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M12 4v12M7 11l5 5 5-5M4 20h16" />
                  </svg>
                </span>
                <span className="flex flex-col gap-[2px] min-w-0">
                  <span className="text-[12px] font-medium text-[#5B616B]">
                    Commission received
                  </span>
                  <span className="text-[21px] font-semibold tracking-[-0.01em] text-[#1B1F24] whitespace-nowrap">
                    {V.m?.received}
                  </span>
                  <span className="text-[12px] text-[#5B616B]">
                    Cash received
                  </span>
                </span>
              </div>
              <button onClick={V.go?.recv} className="h-auto p-[14px_16px] text-left font-normal whitespace-normal items-start justify-start bg-[#FFFFFF] border border-[#DEDBD2] rounded-[12px] flex gap-[12px] min-w-0">
                <span className="w-[36px] h-[36px] shrink-0 rounded-[10px] bg-[#FCF0DC] text-[#8A4B08] flex items-center justify-center">
                  <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <circle cx="12" cy="12" r="9" />
                    <path d="M12 7v5l3 2" />
                  </svg>
                </span>
                <span className="flex flex-col gap-[2px] min-w-0">
                  <span className="text-[12px] font-medium text-[#5B616B]">
                    Outstanding
                  </span>
                  <span className="text-[21px] font-semibold tracking-[-0.01em] text-[#1B1F24] whitespace-nowrap">
                    {V.m?.out}
                  </span>
                  <span className="text-[12px] text-[#5B616B]">
                    Pending collection
                  </span>
                </span>
              </button>
              <button onClick={V.go?.recv} className="h-auto p-[14px_16px] text-left font-normal whitespace-normal items-start justify-start bg-[#FFFFFF] border border-[#DEDBD2] rounded-[12px] flex gap-[12px] min-w-0">
                <span className="w-[36px] h-[36px] shrink-0 rounded-[10px] bg-[#FBE9E7] text-[#A8261B] flex items-center justify-center">
                  <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M12 3l10 18H2z" />
                    <path d="M12 10v4M12 17v.5" />
                  </svg>
                </span>
                <span className="flex flex-col gap-[2px] min-w-0">
                  <span className="text-[12px] font-medium text-[#5B616B]">
                    Overdue commission
                  </span>
                  <span className="text-[21px] font-semibold tracking-[-0.01em] text-[#1B1F24] whitespace-nowrap">
                    {V.m?.overdue}
                  </span>
                  <span className="text-[12px] text-[#5B616B]">
                    Past due date
                  </span>
                </span>
              </button>
              <button onClick={V.go?.exc} className="h-auto p-[14px_16px] text-left font-normal whitespace-normal items-start justify-start bg-[#FFFFFF] border border-[#DEDBD2] rounded-[12px] flex gap-[12px] min-w-0">
                <span className="w-[36px] h-[36px] shrink-0 rounded-[10px] bg-[#EEE8F6] text-[#5B3F8C] flex items-center justify-center">
                  <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <rect x="5" y="4" width="14" height="17" rx="2" />
                    <path d="M9 4h6v3H9zM9 12h6M9 16h4" />
                  </svg>
                </span>
                <span className="flex flex-col gap-[2px] min-w-0">
                  <span className="text-[12px] font-medium text-[#5B616B]">
                    Unresolved variances
                  </span>
                  <span className="text-[21px] font-semibold tracking-[-0.01em] text-[#1B1F24] whitespace-nowrap">
                    {V.m?.var}
                  </span>
                  <span className="text-[12px] text-[#5B616B]">
                    {V.m?.varSub}
                  </span>
                </span>
              </button>
              <div className="p-[14px_16px] bg-[#FFFFFF] border border-[#DEDBD2] rounded-[12px] flex gap-[12px] min-w-0">
                <span className="w-[36px] h-[36px] shrink-0 rounded-[10px] bg-[#E4F2E8] text-[#1E6B3A] flex items-center justify-center">
                  <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <circle cx="12" cy="12" r="9" />
                    <path d="M8 12l3 3 5-6" />
                  </svg>
                </span>
                <span className="flex flex-col gap-[2px] min-w-0">
                  <span className="text-[12px] font-medium text-[#5B616B]">
                    Reconciliation rate
                  </span>
                  <span className="text-[21px] font-semibold tracking-[-0.01em] text-[#1B1F24] whitespace-nowrap">
                    {V.m?.rate}
                  </span>
                  <span className="text-[12px] text-[#5B616B]">
                    By statement value
                  </span>
                </span>
              </div>
            </div>
            {V.tab?.over ? (
              <>
                <div className="grid grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)] gap-[14px] items-start">
                  <div className="flex flex-col gap-[14px] min-w-0">
                    <div className="bg-[#FFFFFF] border border-[#DEDBD2] rounded-[12px] overflow-hidden">
                      <div className="flex justify-between items-center p-[12px_16px]">
                        <div>
                          <h2 className="m-0 text-[15px] font-semibold">
                            Insurer statements
                          </h2>
                          <div className="text-[12px] text-[#5B616B]">
                            Upload, match and reconcile commission statements
                          </div>
                        </div>
                        <div className="flex gap-[8px]">
                          <button onClick={V.upload}>
                            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                              <path d="M12 16V4M7 9l5-5 5 5M4 20h16" />
                            </svg>
                            Upload statement
                          </button>
                          <button onClick={V.extract}>
                            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                              <path d="M13 3L5 13h6l-1 8 8-10h-6z" />
                            </svg>
                            Read lines from PDF
                          </button>
                        </div>
                      </div>
                      <div className="grid grid-cols-[90px_120px_minmax(0,1fr)_120px_120px_110px_70px_110px] gap-[8px] p-[8px_16px] text-[12px] font-medium text-[#5B616B] bg-[#F4F3EF]">
                        <span>
                          Period
                        </span>
                        <span>
                          Insurer
                        </span>
                        <span>
                          Statement ref.
                        </span>
                        <span>
                          Total
                        </span>
                        <span>
                          Matched
                        </span>
                        <span>
                          Unmatched
                        </span>
                        <span>
                          Except.
                        </span>
                        <span>
                          Status
                        </span>
                      </div>
                      {(V.stList || []).map((_st, _st_i) => (
                        <React.Fragment key={_st_i}>
                          <button onClick={_st?.pick} className="w-full h-auto border-0 border-t border-t-[#DEDBD2] rounded-[0] p-[9px_16px] grid grid-cols-[90px_120px_minmax(0,1fr)_120px_120px_110px_70px_110px] gap-[8px] items-center text-left font-normal text-[13px]" style={css(`${_st?.rowStyle ?? ''}`)}>
                            <span>
                              {_st?.period}
                            </span>
                            <span className="text-[#1F5F8B] font-medium">
                              {_st?.insurer}
                            </span>
                            <span className="font-mono text-[12px]">
                              {_st?.ref}
                            </span>
                            <span>
                              {_st?.totalS}
                            </span>
                            <span>
                              {_st?.matchedS}
                            </span>
                            <span>
                              {_st?.unmatchedS}
                            </span>
                            <span style={css(`${_st?.exStyle ?? ''}`)}>
                              {_st?.ex}
                            </span>
                            <span>
                              <span className="text-[11px] font-semibold p-[2px_8px] rounded-[6px] whitespace-nowrap" style={css(`${_st?.tone ?? ''}`)}>
                                {_st?.status}
                              </span>
                            </span>
                          </button>
                        </React.Fragment>
                      ))}
                    </div>
                    <div className="grid grid-cols-[repeat(2,minmax(0,1fr))] gap-[14px]">
                      <div className="bg-[#FFFFFF] border border-[#DEDBD2] rounded-[12px] p-[14px_16px] flex flex-col gap-[8px]">
                        <h2 className="m-0 text-[15px] font-semibold">
                          Commission trend
                        </h2>
                        <div className="flex gap-[14px] text-[12px] text-[#5B616B]">
                          <span className="flex items-center gap-[5px]">
                            <span className="w-[10px] h-[10px] rounded-[2px] bg-[#2a78d6]" />
                            Earned
                          </span>
                          <span className="flex items-center gap-[5px]">
                            <span className="w-[10px] h-[10px] rounded-[2px] bg-[#1baf7a]" />
                            Received
                          </span>
                          <span className="flex items-center gap-[5px]">
                            <span className="w-[10px] h-[10px] rounded-[2px] bg-[#eb6834]" />
                            Outstanding
                          </span>
                          <span className="ml-auto">
                            RWF M
                          </span>
                        </div>
                        <div className="flex items-end gap-[10px] h-[140px] border-b border-b-[#DEDBD2]">
                          {(V.trend || []).map((_tr, _tr_i) => (
                            <React.Fragment key={_tr_i}>
                              <div title={_tr?.tip} className="grow basis-0 h-full flex items-end justify-center gap-[2px]">
                                <span className="w-[8px] rounded-[3px_3px_0_0] bg-[#2a78d6]" style={css(`${_tr?.e ?? ''}`)} />
                                <span className="w-[8px] rounded-[3px_3px_0_0] bg-[#1baf7a]" style={css(`${_tr?.r ?? ''}`)} />
                                <span className="w-[8px] rounded-[3px_3px_0_0] bg-[#eb6834]" style={css(`${_tr?.o ?? ''}`)} />
                              </div>
                            </React.Fragment>
                          ))}
                        </div>
                        <div className="flex gap-[10px]">
                          {(V.trend || []).map((_tr, _tr_i) => (
                            <React.Fragment key={_tr_i}>
                              <span className="grow basis-0 text-center text-[11px] text-[#5B616B]">
                                {_tr?.m}
                              </span>
                            </React.Fragment>
                          ))}
                        </div>
                      </div>
                      <div className="bg-[#FFFFFF] border border-[#DEDBD2] rounded-[12px] p-[14px_16px] flex flex-col gap-[8px]">
                        <h2 className="m-0 text-[15px] font-semibold">
                          Receivables aging by insurer
                        </h2>
                        <div className="flex gap-[12px] text-[12px] text-[#5B616B]">
                          {(V.agingLegend || []).map((_al, _al_i) => (
                            <React.Fragment key={_al_i}>
                              <span className="flex items-center gap-[5px]">
                                <span className="w-[10px] h-[10px] rounded-[2px]" style={css(`background: ${_al?.c ?? ''}`)} />
                                {_al?.l}
                              </span>
                            </React.Fragment>
                          ))}
                        </div>
                        {(V.aging || []).map((_ag, _ag_i) => (
                          <React.Fragment key={_ag_i}>
                            <div title={_ag?.tip} className="grid grid-cols-[110px_minmax(0,1fr)_70px] gap-[8px] items-center text-[12px]">
                              <span className="text-[#1F5F8B]">
                                {_ag?.name}
                              </span>
                              <span className="flex gap-[2px] h-[14px]">
                                {(_ag?.segs || []).map((_sg, _sg_i) => (
                                  <React.Fragment key={_sg_i}>
                                    <span className="h-[14px] rounded-[2px]" style={css(`${_sg ?? ''}`)} />
                                  </React.Fragment>
                                ))}
                              </span>
                              <span className="text-right font-medium">
                                {_ag?.totS}
                              </span>
                            </div>
                          </React.Fragment>
                        ))}
                      </div>
                    </div>
                    <div className="bg-[#FFFFFF] border border-[#DEDBD2] rounded-[12px] overflow-hidden">
                      <div className="flex justify-between items-center p-[12px_16px]">
                        <h2 className="m-0 text-[15px] font-semibold">
                          {V.excTitle}
                        </h2>
                        {V.showExcLink ? (
                          <>
                            <button onClick={V.go?.exc} className="h-[30px] border-0 text-[#1F5F8B]">
                              {"View all exceptions "}
                              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                <path d="M9 6l6 6-6 6" />
                              </svg>
                            </button>
                          </>
                        ) : null}
                      </div>
                      <div className="grid grid-cols-[120px_minmax(0,1.4fr)_150px_110px_70px_120px_140px] gap-[8px] p-[8px_16px] text-[12px] font-medium text-[#5B616B] bg-[#F4F3EF]">
                        <span>
                          Ref.
                        </span>
                        <span>
                          Client and policy
                        </span>
                        <span>
                          Type
                        </span>
                        <span>
                          Amount
                        </span>
                        <span>
                          Age
                        </span>
                        <span>
                          Status
                        </span>
                        <span>
                          Owner
                        </span>
                      </div>
                      {(V.allEx || []).map((_ae, _ae_i) => (
                        <React.Fragment key={_ae_i}>
                          <div className="grid grid-cols-[120px_minmax(0,1.4fr)_150px_110px_70px_120px_140px] gap-[8px] items-center p-[9px_16px] border-t border-t-[#DEDBD2] text-[13px]">
                            <span className="font-mono text-[#1F5F8B] text-[12px]">
                              {_ae?.ref}
                            </span>
                            <span>
                              {_ae?.client}
                            </span>
                            <span>
                              <span className="text-[11px] font-semibold p-[2px_8px] rounded-[6px] whitespace-nowrap" style={css(`${_ae?.typeTone ?? ''}`)}>
                                {_ae?.type}
                              </span>
                            </span>
                            <span>
                              {_ae?.amtS}
                            </span>
                            <span style={css(`${_ae?.ageStyle ?? ''}`)}>
                              {_ae?.age}{" days"}
                            </span>
                            <span>
                              <span className="text-[11px] font-semibold p-[2px_8px] rounded-[6px] whitespace-nowrap" style={css(`${_ae?.stTone ?? ''}`)}>
                                {_ae?.status}
                              </span>
                            </span>
                            <span>
                              {_ae?.owner}
                            </span>
                          </div>
                        </React.Fragment>
                      ))}
                      {V.noAllEx ? (
                        <>
                          <div className="p-[20px_16px] text-[#1E6B3A] border-t border-t-[#DEDBD2] text-[14px]">
                            No open exceptions.
                          </div>
                        </>
                      ) : null}
                    </div>
                  </div>
                  <div className="flex flex-col gap-[14px] min-w-0">
                    <div className="bg-[#FFFFFF] border border-[#DEDBD2] rounded-[12px] p-[14px_16px] flex flex-col gap-[10px]">
                      <div className="flex justify-between items-start">
                        <div>
                          <h2 className="m-0 text-[16px] font-semibold">
                            {V.sel?.insurer}{" statement \u00b7 "}{V.sel?.period}
                          </h2>
                          <div className="text-[12px] text-[#5B616B]">
                            {V.sel?.ref}{" \u00b7 uploaded "}{V.sel?.uploaded}{" by Diane Ingabire"}
                          </div>
                        </div>
                        <span className="text-[11px] font-semibold p-[2px_8px] rounded-[6px] whitespace-nowrap" style={css(`${V.sel?.tone ?? ''}`)}>
                          {V.sel?.status}
                        </span>
                      </div>
                      <div className="grid grid-cols-[repeat(4,minmax(0,1fr))] gap-[8px]">
                        <div className="bg-[#F4F3EF] rounded-[10px] p-[10px]">
                          <div className="text-[12px] text-[#5B616B]">
                            Statement total
                          </div>
                          <div className="font-semibold">
                            {V.sel?.totalS}
                          </div>
                        </div>
                        <div className="bg-[#E4F2E8] text-[#1E6B3A] rounded-[10px] p-[10px]">
                          <div className="text-[12px]">
                            Matched
                          </div>
                          <div className="font-semibold">
                            {V.sel?.matchedS}
                          </div>
                        </div>
                        <div className="bg-[#FCF0DC] text-[#8A4B08] rounded-[10px] p-[10px]">
                          <div className="text-[12px]">
                            Unmatched
                          </div>
                          <div className="font-semibold">
                            {V.sel?.unmatchedS}
                          </div>
                        </div>
                        <div className="bg-[#FBE9E7] text-[#A8261B] rounded-[10px] p-[10px]">
                          <div className="text-[12px]">
                            Exceptions
                          </div>
                          <div className="font-semibold">
                            {V.sel?.ex}{" \u00b7 "}{V.sel?.exAmt}
                          </div>
                        </div>
                      </div>
                      <div>
                        <div className="flex justify-between text-[12px] text-[#5B616B]">
                          <span>
                            Reconciliation progress (by value)
                          </span>
                          <span className="font-semibold text-[#1B1F24]">
                            {V.sel?.pct}{"%"}
                          </span>
                        </div>
                        <div className="h-[8px] bg-[#ECEAE3] rounded-[4px] mt-[4px]">
                          <div className="h-[8px] rounded-[4px] bg-[#1E6B3A]" style={css(`${V.sel?.bar ?? ''}`)} />
                        </div>
                      </div>
                      <div className="grid grid-cols-[repeat(2,minmax(0,1fr))] gap-[8px]">
                        <button onClick={V.autoMatch} disabled={!!(V.sel?.done)} className="justify-center">
                          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                            <path d="M20 11a8 8 0 1 0-2.3 5.7" />
                            <path d="M20 4v7h-7" />
                          </svg>
                          Auto-match
                        </button>
                        <button onClick={V.reconcile} disabled={!!(V.sel?.cantRecon)} className="justify-center text-[#FFFFFF]" style={css(`background: ${V.accent ?? ''}; border-color: ${V.accent ?? ''}`)}>
                          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                            <circle cx="12" cy="12" r="9" />
                            <path d="M8 12l3 3 5-6" />
                          </svg>
                          Mark as reconciled
                        </button>
                      </div>
                      {V.sel?.reconHint ? (
                        <>
                          <div className="text-[12px] text-[#5B616B]">
                            {V.sel?.reconHint}
                          </div>
                        </>
                      ) : null}
                      <div className="flex gap-[16px] border-b border-b-[#DEDBD2]">
                        {(V.ltabs || []).map((_lt, _lt_i) => (
                          <React.Fragment key={_lt_i}>
                            <button onClick={_lt?.pick} className="h-[34px] p-[0_2px] border-0 rounded-[0] bg-transparent text-[13px]" style={css(`${_lt?.style ?? ''}`)}>
                              {_lt?.label}
                            </button>
                          </React.Fragment>
                        ))}
                      </div>
                      {V.lt?.lines ? (
                        <>
                          <div className="grid grid-cols-[minmax(0,1fr)_minmax(0,1fr)_100px_100px_90px_100px] gap-[8px] text-[12px] font-medium text-[#5B616B]">
                            <span>
                              Policy
                            </span>
                            <span>
                              Client
                            </span>
                            <span>
                              Declared
                            </span>
                            <span>
                              Expected
                            </span>
                            <span>
                              Difference
                            </span>
                            <span>
                              Match
                            </span>
                          </div>
                          {(V.sel?.lines || []).map((_ln, _ln_i) => (
                            <React.Fragment key={_ln_i}>
                              <div className="grid grid-cols-[minmax(0,1fr)_minmax(0,1fr)_100px_100px_90px_100px] gap-[8px] items-center p-[6px_0] border-t border-t-[#DEDBD2] text-[12px]" style={css(`${_ln?.rowStyle ?? ''}`)}>
                                <span className="font-mono">
                                  {_ln?.ref}
                                </span>
                                <span>
                                  {_ln?.client}
                                </span>
                                <span>
                                  {_ln?.declS}
                                </span>
                                <span>
                                  {_ln?.expS}
                                </span>
                                <span style={css(`${_ln?.diffStyle ?? ''}`)}>
                                  {_ln?.diffS}
                                </span>
                                <span>
                                  <span className="text-[11px] font-semibold p-[2px_8px] rounded-[6px] whitespace-nowrap" style={css(`${_ln?.tone ?? ''}`)}>
                                    {_ln?.state}
                                  </span>
                                </span>
                              </div>
                            </React.Fragment>
                          ))}
                        </>
                      ) : null}
                      {V.lt?.exc ? (
                        <>
                          {(V.sel?.exceptions || []).map((_ex, _ex_i) => (
                            <React.Fragment key={_ex_i}>
                              <div className="border-t border-t-[#DEDBD2] p-[8px_0] flex flex-col gap-[6px] text-[13px]">
                                <div>
                                  <b>
                                    {_ex?.title}
                                  </b>
                                  <div className="text-[12px] text-[#5B616B]">
                                    {_ex?.detail}
                                  </div>
                                </div>
                                <div className="grid grid-cols-[minmax(0,1fr)_minmax(0,1fr)_auto] gap-[6px]">
                                  <select value={_ex?.action ?? ''} onChange={_ex?.setAction} aria-label="Resolution">
                                    <option value="">
                                      Choose a resolution
                                    </option>
                                    <option>
                                      Accept difference
                                    </option>
                                    <option>
                                      Query with insurer
                                    </option>
                                    <option>
                                      Correct our rate
                                    </option>
                                    <option>
                                      Write off
                                    </option>
                                  </select>
                                  <input value={_ex?.note ?? ''} onChange={_ex?.setNote} placeholder="Note" aria-label="Note" />
                                  <button onClick={_ex?.resolve} disabled={!!(_ex?.cantResolve)}>
                                    Resolve
                                  </button>
                                </div>
                              </div>
                            </React.Fragment>
                          ))}
                          {V.sel?.noEx ? (
                            <>
                              <div className="text-[13px] text-[#5B616B]">
                                {V.sel?.exEmpty}
                              </div>
                            </>
                          ) : null}
                        </>
                      ) : null}
                      {V.lt?.docs ? (
                        <>
                          <div className="flex gap-[8px] items-center text-[13px] border-t border-t-[#DEDBD2] pt-[8px]">
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                              <path d="M7 3h7l5 5v13H7z" />
                              <path d="M14 3v5h5" />
                            </svg>
                            <span className="grow">
                              {V.sel?.ref}{".pdf"}
                            </span>
                            <span className="text-[#5B616B]">
                              {V.sel?.uploaded}
                            </span>
                          </div>
                        </>
                      ) : null}
                    </div>
                    <div className="bg-[#FFFFFF] border border-[#DEDBD2] rounded-[12px] p-[12px_16px] flex gap-[10px] items-center">
                      <span className="text-[14px] font-semibold mr-[6px]">
                        Quick actions
                      </span>
                      <button onClick={V.upload}>
                        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                          <path d="M12 16V4M7 9l5-5 5 5M4 20h16" />
                        </svg>
                        Upload statement
                      </button>
                      <button onClick={V.go?.agr}>
                        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                          <path d="M7 3h7l5 5v13H7z" />
                          <path d="M14 3v5h5" />
                        </svg>
                        View insurer agreement
                      </button>
                      <button onClick={V.inquiry}>
                        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                          <rect x="3" y="5" width="18" height="14" rx="2" />
                          <path d="M3 7l9 6 9-6" />
                        </svg>
                        Raise inquiry
                      </button>
                      <button onClick={V.report}>
                        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                          <path d="M12 4v12M7 11l5 5 5-5M4 20h16" />
                        </svg>
                        Download report
                      </button>
                    </div>
                  </div>
                </div>
              </>
            ) : null}
            {V.tab?.rec ? (
              <>
                <div className="grid grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] gap-[14px] items-start">
                  <div className="bg-[#FFFFFF] border border-[#DEDBD2] rounded-[12px] overflow-hidden">
                    <div className="flex justify-between items-center p-[12px_16px]">
                      <div>
                        <h2 className="m-0 text-[15px] font-semibold">
                          Insurer statements
                        </h2>
                        <div className="text-[12px] text-[#5B616B]">
                          Upload, match and reconcile commission statements
                        </div>
                      </div>
                      <div className="flex gap-[8px]">
                        <button onClick={V.upload}>
                          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                            <path d="M12 16V4M7 9l5-5 5 5M4 20h16" />
                          </svg>
                          Upload statement
                        </button>
                        <button onClick={V.extract}>
                          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                            <path d="M13 3L5 13h6l-1 8 8-10h-6z" />
                          </svg>
                          Read lines from PDF
                        </button>
                      </div>
                    </div>
                    <div className="grid grid-cols-[90px_120px_minmax(0,1fr)_120px_120px_110px_70px_110px] gap-[8px] p-[8px_16px] text-[12px] font-medium text-[#5B616B] bg-[#F4F3EF]">
                      <span>
                        Period
                      </span>
                      <span>
                        Insurer
                      </span>
                      <span>
                        Statement ref.
                      </span>
                      <span>
                        Total
                      </span>
                      <span>
                        Matched
                      </span>
                      <span>
                        Unmatched
                      </span>
                      <span>
                        Except.
                      </span>
                      <span>
                        Status
                      </span>
                    </div>
                    {(V.stList || []).map((_st, _st_i) => (
                      <React.Fragment key={_st_i}>
                        <button onClick={_st?.pick} className="w-full h-auto border-0 border-t border-t-[#DEDBD2] rounded-[0] p-[9px_16px] grid grid-cols-[90px_120px_minmax(0,1fr)_120px_120px_110px_70px_110px] gap-[8px] items-center text-left font-normal text-[13px]" style={css(`${_st?.rowStyle ?? ''}`)}>
                          <span>
                            {_st?.period}
                          </span>
                          <span className="text-[#1F5F8B] font-medium">
                            {_st?.insurer}
                          </span>
                          <span className="font-mono text-[12px]">
                            {_st?.ref}
                          </span>
                          <span>
                            {_st?.totalS}
                          </span>
                          <span>
                            {_st?.matchedS}
                          </span>
                          <span>
                            {_st?.unmatchedS}
                          </span>
                          <span style={css(`${_st?.exStyle ?? ''}`)}>
                            {_st?.ex}
                          </span>
                          <span>
                            <span className="text-[11px] font-semibold p-[2px_8px] rounded-[6px] whitespace-nowrap" style={css(`${_st?.tone ?? ''}`)}>
                              {_st?.status}
                            </span>
                          </span>
                        </button>
                      </React.Fragment>
                    ))}
                  </div>
                  <div className="bg-[#FFFFFF] border border-[#DEDBD2] rounded-[12px] p-[14px_16px] flex flex-col gap-[10px]">
                    <div className="flex justify-between items-start">
                      <div>
                        <h2 className="m-0 text-[16px] font-semibold">
                          {V.sel?.insurer}{" statement \u00b7 "}{V.sel?.period}
                        </h2>
                        <div className="text-[12px] text-[#5B616B]">
                          {V.sel?.ref}{" \u00b7 uploaded "}{V.sel?.uploaded}{" by Diane Ingabire"}
                        </div>
                      </div>
                      <span className="text-[11px] font-semibold p-[2px_8px] rounded-[6px] whitespace-nowrap" style={css(`${V.sel?.tone ?? ''}`)}>
                        {V.sel?.status}
                      </span>
                    </div>
                    <div className="grid grid-cols-[repeat(4,minmax(0,1fr))] gap-[8px]">
                      <div className="bg-[#F4F3EF] rounded-[10px] p-[10px]">
                        <div className="text-[12px] text-[#5B616B]">
                          Statement total
                        </div>
                        <div className="font-semibold">
                          {V.sel?.totalS}
                        </div>
                      </div>
                      <div className="bg-[#E4F2E8] text-[#1E6B3A] rounded-[10px] p-[10px]">
                        <div className="text-[12px]">
                          Matched
                        </div>
                        <div className="font-semibold">
                          {V.sel?.matchedS}
                        </div>
                      </div>
                      <div className="bg-[#FCF0DC] text-[#8A4B08] rounded-[10px] p-[10px]">
                        <div className="text-[12px]">
                          Unmatched
                        </div>
                        <div className="font-semibold">
                          {V.sel?.unmatchedS}
                        </div>
                      </div>
                      <div className="bg-[#FBE9E7] text-[#A8261B] rounded-[10px] p-[10px]">
                        <div className="text-[12px]">
                          Exceptions
                        </div>
                        <div className="font-semibold">
                          {V.sel?.ex}{" \u00b7 "}{V.sel?.exAmt}
                        </div>
                      </div>
                    </div>
                    <div>
                      <div className="flex justify-between text-[12px] text-[#5B616B]">
                        <span>
                          Reconciliation progress (by value)
                        </span>
                        <span className="font-semibold text-[#1B1F24]">
                          {V.sel?.pct}{"%"}
                        </span>
                      </div>
                      <div className="h-[8px] bg-[#ECEAE3] rounded-[4px] mt-[4px]">
                        <div className="h-[8px] rounded-[4px] bg-[#1E6B3A]" style={css(`${V.sel?.bar ?? ''}`)} />
                      </div>
                    </div>
                    <div className="grid grid-cols-[repeat(2,minmax(0,1fr))] gap-[8px]">
                      <button onClick={V.autoMatch} disabled={!!(V.sel?.done)} className="justify-center">
                        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                          <path d="M20 11a8 8 0 1 0-2.3 5.7" />
                          <path d="M20 4v7h-7" />
                        </svg>
                        Auto-match
                      </button>
                      <button onClick={V.reconcile} disabled={!!(V.sel?.cantRecon)} className="justify-center text-[#FFFFFF]" style={css(`background: ${V.accent ?? ''}; border-color: ${V.accent ?? ''}`)}>
                        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                          <circle cx="12" cy="12" r="9" />
                          <path d="M8 12l3 3 5-6" />
                        </svg>
                        Mark as reconciled
                      </button>
                    </div>
                    {V.sel?.reconHint ? (
                      <>
                        <div className="text-[12px] text-[#5B616B]">
                          {V.sel?.reconHint}
                        </div>
                      </>
                    ) : null}
                    <div className="flex gap-[16px] border-b border-b-[#DEDBD2]">
                      {(V.ltabs || []).map((_lt, _lt_i) => (
                        <React.Fragment key={_lt_i}>
                          <button onClick={_lt?.pick} className="h-[34px] p-[0_2px] border-0 rounded-[0] bg-transparent text-[13px]" style={css(`${_lt?.style ?? ''}`)}>
                            {_lt?.label}
                          </button>
                        </React.Fragment>
                      ))}
                    </div>
                    {V.lt?.lines ? (
                      <>
                        <div className="grid grid-cols-[minmax(0,1fr)_minmax(0,1fr)_100px_100px_90px_100px] gap-[8px] text-[12px] font-medium text-[#5B616B]">
                          <span>
                            Policy
                          </span>
                          <span>
                            Client
                          </span>
                          <span>
                            Declared
                          </span>
                          <span>
                            Expected
                          </span>
                          <span>
                            Difference
                          </span>
                          <span>
                            Match
                          </span>
                        </div>
                        {(V.sel?.lines || []).map((_ln, _ln_i) => (
                          <React.Fragment key={_ln_i}>
                            <div className="grid grid-cols-[minmax(0,1fr)_minmax(0,1fr)_100px_100px_90px_100px] gap-[8px] items-center p-[6px_0] border-t border-t-[#DEDBD2] text-[12px]" style={css(`${_ln?.rowStyle ?? ''}`)}>
                              <span className="font-mono">
                                {_ln?.ref}
                              </span>
                              <span>
                                {_ln?.client}
                              </span>
                              <span>
                                {_ln?.declS}
                              </span>
                              <span>
                                {_ln?.expS}
                              </span>
                              <span style={css(`${_ln?.diffStyle ?? ''}`)}>
                                {_ln?.diffS}
                              </span>
                              <span>
                                <span className="text-[11px] font-semibold p-[2px_8px] rounded-[6px] whitespace-nowrap" style={css(`${_ln?.tone ?? ''}`)}>
                                  {_ln?.state}
                                </span>
                              </span>
                            </div>
                          </React.Fragment>
                        ))}
                      </>
                    ) : null}
                    {V.lt?.exc ? (
                      <>
                        {(V.sel?.exceptions || []).map((_ex, _ex_i) => (
                          <React.Fragment key={_ex_i}>
                            <div className="border-t border-t-[#DEDBD2] p-[8px_0] flex flex-col gap-[6px] text-[13px]">
                              <div>
                                <b>
                                  {_ex?.title}
                                </b>
                                <div className="text-[12px] text-[#5B616B]">
                                  {_ex?.detail}
                                </div>
                              </div>
                              <div className="grid grid-cols-[minmax(0,1fr)_minmax(0,1fr)_auto] gap-[6px]">
                                <select value={_ex?.action ?? ''} onChange={_ex?.setAction} aria-label="Resolution">
                                  <option value="">
                                    Choose a resolution
                                  </option>
                                  <option>
                                    Accept difference
                                  </option>
                                  <option>
                                    Query with insurer
                                  </option>
                                  <option>
                                    Correct our rate
                                  </option>
                                  <option>
                                    Write off
                                  </option>
                                </select>
                                <input value={_ex?.note ?? ''} onChange={_ex?.setNote} placeholder="Note" aria-label="Note" />
                                <button onClick={_ex?.resolve} disabled={!!(_ex?.cantResolve)}>
                                  Resolve
                                </button>
                              </div>
                            </div>
                          </React.Fragment>
                        ))}
                        {V.sel?.noEx ? (
                          <>
                            <div className="text-[13px] text-[#5B616B]">
                              {V.sel?.exEmpty}
                            </div>
                          </>
                        ) : null}
                      </>
                    ) : null}
                    {V.lt?.docs ? (
                      <>
                        <div className="flex gap-[8px] items-center text-[13px] border-t border-t-[#DEDBD2] pt-[8px]">
                          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                            <path d="M7 3h7l5 5v13H7z" />
                            <path d="M14 3v5h5" />
                          </svg>
                          <span className="grow">
                            {V.sel?.ref}{".pdf"}
                          </span>
                          <span className="text-[#5B616B]">
                            {V.sel?.uploaded}
                          </span>
                        </div>
                      </>
                    ) : null}
                  </div>
                </div>
              </>
            ) : null}
            {V.tab?.recv ? (
              <>
                <div className="bg-[#FFFFFF] border border-[#DEDBD2] rounded-[12px] overflow-hidden">
                  <div className="p-[12px_16px]">
                    <h2 className="m-0 text-[15px] font-semibold">
                      Commission receivables by insurer
                    </h2>
                    <div className="text-[12px] text-[#5B616B]">
                      Commission earned but not yet paid, by days outstanding
                    </div>
                  </div>
                  <div className="grid grid-cols-[130px_repeat(4,minmax(0,1fr))_120px_120px] gap-[8px] p-[8px_16px] text-[12px] font-medium text-[#5B616B] bg-[#F4F3EF]">
                    <span>
                      Insurer
                    </span>
                    <span>
                      {"0\u201330 days"}
                    </span>
                    <span>
                      {"31\u201360 days"}
                    </span>
                    <span>
                      {"61\u201390 days"}
                    </span>
                    <span>
                      Over 90 days
                    </span>
                    <span>
                      Total
                    </span>
                    <span />
                  </div>
                  {(V.aging || []).map((_ag, _ag_i) => (
                    <React.Fragment key={_ag_i}>
                      <div className="grid grid-cols-[130px_repeat(4,minmax(0,1fr))_120px_120px] gap-[8px] items-center p-[10px_16px] border-t border-t-[#DEDBD2] text-[13px]">
                        <span className="font-semibold">
                          {_ag?.name}
                        </span>
                        <span>
                          {_ag?.b0}
                        </span>
                        <span>
                          {_ag?.b1}
                        </span>
                        <span className="text-[#8A4B08]">
                          {_ag?.b2}
                        </span>
                        <span className="text-[#A8261B] font-semibold">
                          {_ag?.b3}
                        </span>
                        <span className="font-semibold">
                          {_ag?.totS}
                        </span>
                        <button onClick={_ag?.chase} className="h-[30px]">
                          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                            <rect x="3" y="5" width="18" height="14" rx="2" />
                            <path d="M3 7l9 6 9-6" />
                          </svg>
                          {_ag?.chaseLabel}
                        </button>
                      </div>
                    </React.Fragment>
                  ))}
                </div>
              </>
            ) : null}
            {V.tab?.exc ? (
              <>
                <div className="bg-[#FFFFFF] border border-[#DEDBD2] rounded-[12px] overflow-hidden">
                  <div className="flex justify-between items-center p-[12px_16px]">
                    <h2 className="m-0 text-[15px] font-semibold">
                      {V.excTitle}
                    </h2>
                    {V.showExcLink ? (
                      <>
                        <button onClick={V.go?.exc} className="h-[30px] border-0 text-[#1F5F8B]">
                          {"View all exceptions "}
                          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                            <path d="M9 6l6 6-6 6" />
                          </svg>
                        </button>
                      </>
                    ) : null}
                  </div>
                  <div className="grid grid-cols-[120px_minmax(0,1.4fr)_150px_110px_70px_120px_140px] gap-[8px] p-[8px_16px] text-[12px] font-medium text-[#5B616B] bg-[#F4F3EF]">
                    <span>
                      Ref.
                    </span>
                    <span>
                      Client and policy
                    </span>
                    <span>
                      Type
                    </span>
                    <span>
                      Amount
                    </span>
                    <span>
                      Age
                    </span>
                    <span>
                      Status
                    </span>
                    <span>
                      Owner
                    </span>
                  </div>
                  {(V.allEx || []).map((_ae, _ae_i) => (
                    <React.Fragment key={_ae_i}>
                      <div className="grid grid-cols-[120px_minmax(0,1.4fr)_150px_110px_70px_120px_140px] gap-[8px] items-center p-[9px_16px] border-t border-t-[#DEDBD2] text-[13px]">
                        <span className="font-mono text-[#1F5F8B] text-[12px]">
                          {_ae?.ref}
                        </span>
                        <span>
                          {_ae?.client}
                        </span>
                        <span>
                          <span className="text-[11px] font-semibold p-[2px_8px] rounded-[6px] whitespace-nowrap" style={css(`${_ae?.typeTone ?? ''}`)}>
                            {_ae?.type}
                          </span>
                        </span>
                        <span>
                          {_ae?.amtS}
                        </span>
                        <span style={css(`${_ae?.ageStyle ?? ''}`)}>
                          {_ae?.age}{" days"}
                        </span>
                        <span>
                          <span className="text-[11px] font-semibold p-[2px_8px] rounded-[6px] whitespace-nowrap" style={css(`${_ae?.stTone ?? ''}`)}>
                            {_ae?.status}
                          </span>
                        </span>
                        <span>
                          {_ae?.owner}
                        </span>
                      </div>
                    </React.Fragment>
                  ))}
                  {V.noAllEx ? (
                    <>
                      <div className="p-[20px_16px] text-[#1E6B3A] border-t border-t-[#DEDBD2] text-[14px]">
                        No open exceptions.
                      </div>
                    </>
                  ) : null}
                </div>
                <div className="text-[13px] text-[#5B616B]">
                  Resolve exceptions from the statement they belong to: open it under Reconciliation.
                </div>
              </>
            ) : null}
            {V.tab?.agr ? (
              <>
                <div className="bg-[#FFFFFF] border border-[#DEDBD2] rounded-[12px] overflow-hidden">
                  <div className="p-[12px_16px]">
                    <h2 className="m-0 text-[15px] font-semibold">
                      Insurer commission agreements
                    </h2>
                    <div className="text-[12px] text-[#5B616B]">
                      Expected commission on every policy is calculated from these rates. Changes apply to new policies.
                    </div>
                  </div>
                  <div className="grid grid-cols-[140px_minmax(0,1fr)_110px_130px_130px_90px] gap-[8px] p-[8px_16px] text-[12px] font-medium text-[#5B616B] bg-[#F4F3EF]">
                    <span>
                      Insurer
                    </span>
                    <span>
                      Class
                    </span>
                    <span>
                      Rate (%)
                    </span>
                    <span>
                      Effective from
                    </span>
                    <span>
                      Payment terms
                    </span>
                    <span />
                  </div>
                  {(V.agreements || []).map((_a, _a_i) => (
                    <React.Fragment key={_a_i}>
                      <div className="grid grid-cols-[140px_minmax(0,1fr)_110px_130px_130px_90px] gap-[8px] items-center p-[8px_16px] border-t border-t-[#DEDBD2] text-[13px]">
                        <span className="font-semibold">
                          {_a?.ins}
                        </span>
                        <span>
                          {_a?.cls}
                        </span>
                        <input type="number" value={_a?.rate ?? ''} onChange={_a?.setRate} aria-label="Rate" className="h-[32px] w-[80px]" />
                        <span>
                          {_a?.from}
                        </span>
                        <span>
                          {_a?.terms}
                        </span>
                        <span className="text-[12px] text-[#1E6B3A]">
                          {_a?.saved}
                        </span>
                      </div>
                    </React.Fragment>
                  ))}
                </div>
              </>
            ) : null}
            {V.tab?.rep ? (
              <>
                <div className="grid grid-cols-[repeat(3,minmax(0,1fr))] gap-[12px]">
                  {(V.reports || []).map((_rp, _rp_i) => (
                    <React.Fragment key={_rp_i}>
                      <div className="bg-[#FFFFFF] border border-[#DEDBD2] rounded-[12px] p-[16px] flex flex-col gap-[8px]">
                        <span className="text-[#174766]">
                          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                            <path d="M4 20V10M10 20V4M16 20v-7M3 20h18" />
                          </svg>
                        </span>
                        <div className="text-[15px] font-semibold">
                          {_rp?.name}
                        </div>
                        <div className="text-[13px] text-[#5B616B] grow">
                          {_rp?.desc}
                        </div>
                        <button onClick={_rp?.run} className="self-start">
                          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                            <path d="M12 4v12M7 11l5 5 5-5M4 20h16" />
                          </svg>
                          Download
                        </button>
                      </div>
                    </React.Fragment>
                  ))}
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
