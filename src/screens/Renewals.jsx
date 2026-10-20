import React from 'react';
import { DCLogic, A, css } from '../lib/dc.jsx';
import Sidebar from '../components/Sidebar.jsx';
import Topbar from '../components/Topbar.jsx';
import Toast from '../components/Toast.jsx';

// Generated from the BrokerDesk design mockup (Renewals.dc.html). Logic below is the screen's state and actions;
// view() is the markup. Replace the in-memory sample data with API calls when wiring a backend.
export default class Renewals extends DCLogic {
  static screenKey = 'renewals';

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
    const R = (id, client, cls, product, insurer, expiry, premium, stage, am, risk, extra) => Object.assign({ id, client, cls, product, insurer, expiry, premium, stage, am, risk, ctype: 'Corporate', policy: 'POL-2026-' + String(id).padStart(3, '0'), expected: Math.round(premium * 1.06), outcome: 'Open', lr: 35, claims: 1, paid: premium * 0.2, quotes: [], acts: [], next: { text: 'Review claims experience', due: '2026-09-30' } }, extra || {});
    this.state = { toast: '', view: 'kanban', win: 'all', q: '', f: { cls: '', insurer: '', am: '', risk: '' }, selId: null, dtab: 'over', nextEdit: false, nx: { text: '', due: '' }, dec: { outcome: 'Renewed', premium: '', reason: '' }, qf: { name: 'Sanlam', prem: '' }, note: '', newOpen: false, nf: {}, nfErr: '',
      decided: { renewed: 34, lost: 6, renewedPrem: 1840e6, lostPrem: 160e6 },
      rens: [
        R(1042, 'Musanze Agro Ltd', 'Property', 'Fire and allied perils', 'Sanlam', '2026-09-30', 74.9e6, 'Quote evaluation', 'Jean Bosco Niyonzima', 'Critical', { expected: 82e6, lr: 68, claims: 3, paid: 51e6, next: { text: 'Follow up with client on final decision', due: '2026-09-25' }, quotes: [{ name: 'Sanlam', prem: 82e6, status: 'Received' }, { name: 'Radiant', prem: 0, status: 'Awaiting' }, { name: 'Prime Insurance', prem: 79e6, status: 'Received' }], acts: [{ text: 'Escalated to Aline Mukamana (7 days before expiry)', who: 'System', when: '23 Sep' }] }),
        R(1047, 'Rwanda Transport Ltd', 'Motor', 'Motor fleet', 'Britam', '2026-10-08', 96e6, 'Review and prepare', 'Jean Bosco Niyonzima', 'High', { next: { text: 'Request updated fleet list', due: '2026-09-23' }, lr: 72, claims: 6 }),
        R(1049, 'Kigali Estates Ltd', 'Property', 'Commercial property', 'Radiant', '2026-10-23', 62.8e6, 'Quoting and remarketing', 'Kevin Rumanyika', 'Medium', { next: { text: 'Send RFQ to Britam and Old Mutual', due: '2026-09-26' } }),
        R(1050, 'Prime Retail Ltd', 'Liability', 'General liability', 'Britam', '2026-10-21', 55e6, 'Presented to client', 'Kevin Rumanyika', 'Medium', { next: { text: 'Get client sign-off', due: '2026-09-29' } }),
        R(1051, 'Hafen Marine Rwanda', 'Marine', 'Hull and machinery', 'SONARWA', '2026-10-24', 96e6, 'Quoting and remarketing', 'Marie Uwase', 'Medium'),
        R(1052, 'Borkum Hotels Rwanda', 'Property', 'Hotel property', 'Prime Insurance', '2026-10-12', 41.3e6, 'Quote evaluation', 'Marie Uwase', 'High', { next: { text: 'Compare three quotes', due: '2026-09-24' } }),
        R(1053, 'Green Farm Ltd', 'Agriculture', 'Agriculture package', 'Old Mutual', '2026-11-15', 28.4e6, 'Review and prepare', 'Marie Uwase', 'Medium'),
        R(1054, 'Kibagabaga Medical Centre', 'Medical', 'Group medical', 'Sanlam', '2026-12-01', 112e6, 'Renewal due', 'Marie Uwase', 'Low'),
        R(1055, 'Sunrise School', 'Medical', 'Pupil medical', 'Sanlam', '2026-12-05', 45.6e6, 'Renewal due', 'Kevin Rumanyika', 'Medium'),
        R(1056, 'Prime Logistics Ltd', 'Motor', 'Motor fleet', 'Britam', '2026-11-03', 38e6, 'Renewal due', 'Kevin Rumanyika', 'Low'),
        R(1057, 'City Traders Ltd', 'Liability', 'Public liability', 'Radiant', '2026-11-08', 22.1e6, 'Review and prepare', 'Jean Bosco Niyonzima', 'Low'),
        R(1058, 'East Africa Traders Ltd', 'Marine', 'Marine cargo', 'SONARWA', '2026-10-29', 30e6, 'Quoting and remarketing', 'Marie Uwase', 'High'),
        R(1059, 'Kigali City Market', 'Medical', 'Group medical', 'MUA', '2026-10-20', 52.9e6, 'Quote evaluation', 'Kevin Rumanyika', 'Medium'),
        R(1060, 'Norden Agro Rwanda', 'Agriculture', 'Farm package', 'Old Mutual', '2026-10-27', 15.2e6, 'Presented to client', 'Jean Bosco Niyonzima', 'Medium'),
        R(1061, 'ABC Logistics Ltd', 'Medical', 'Group medical', 'Britam', '2026-10-10', 62.8e6, 'Presented to client', 'Kevin Rumanyika', 'High', { next: { text: 'Client decision meeting', due: '2026-09-28' } }),
        R(1062, 'Global Tech Ltd', 'Liability', 'Professional indemnity', 'Prime Insurance', '2026-10-15', 42.4e6, 'Presented to client', 'Kevin Rumanyika', 'Medium')
      ] };
  }
  stages() { return ['Renewal due', 'Review and prepare', 'Quoting and remarketing', 'Quote evaluation', 'Presented to client']; }
  addDays(n) { const x = new Date(2026, 8, 24 + n); return x.getFullYear() + '-' + String(x.getMonth() + 1).padStart(2, '0') + '-' + String(x.getDate()).padStart(2, '0'); }
  renderVals() {
    const s = this.state, accent = this.props.accent ?? '#1F5F8B', STG = this.stages();
    const riskT = { Critical: 'red', High: 'amber', Medium: 'blue', Low: 'green' };
    const q = s.q.trim().toLowerCase(), f = s.f;
    const wins = [['all', 'All', 9999], ['7', '7 days', 7], ['14', '14 days', 14], ['30', '30 days', 30], ['60', '60 days', 60], ['90', '90 days', 90]];
    const base = s.rens.filter(r => (!f.cls || r.cls === f.cls) && (!f.insurer || r.insurer === f.insurer) && (!f.am || r.am === f.am) && (!f.risk || r.risk === f.risk) && (!q || (r.client + ' REN-' + r.id + ' ' + r.product).toLowerCase().includes(q)));
    const wmax = (wins.find(w => w[0] === s.win) || wins[0])[2];
    const inWin = r => this.dd(r.expiry) <= wmax;
    const openB = base.filter(r => r.outcome === 'Open');
    const effRisk = r => this.dd(r.expiry) <= 7 && r.outcome === 'Open' ? 'Critical' : r.risk;
    const deco = r => { const d = this.dd(r.expiry), rk = effRisk(r);
      return Object.assign({}, r, { ref: 'REN-' + r.id, days: d, premS: this.rwf(r.premium), daysStyle: d <= 14 ? 'color:#A8261B;font-weight:600' : d <= 30 ? 'color:#8A4B08;font-weight:600' : 'color:#5B616B', risk: rk, riskTone: this.tone(riskT[rk]), ini: r.am.split(' ').map(x => x[0]).slice(0, 2).join(''),
        outTone: this.tone(r.outcome === 'Renewed' ? 'green' : r.outcome === 'Lost' ? 'red' : 'grey'), border: r.id === s.selId ? 'outline:2px solid ' + accent : rk === 'Critical' ? 'box-shadow:inset 3px 0 0 #A8261B' : '',
        select: () => this.setState({ selId: r.id, dtab: 'over', nextEdit: false, dec: { outcome: 'Renewed', premium: String(r.expected), reason: '' } }) }); };
    const move = (r, dir) => { const i = STG.indexOf(r.stage) + dir; if (i < 0 || i >= STG.length) return; this.setState({ rens: this.state.rens.map(x => x.id === r.id ? Object.assign({}, x, { stage: STG[i] }) : x) }); this.flash(r.client + ' moved to ' + STG[i]); };
    const colColors = ['#F0A9A0', '#F2C58F', '#8FB8DE', '#D5B8E3', '#B7D7A8'];
    const cols = STG.map((st, i) => { const cs = openB.filter(r => r.stage === st && inWin(r)).sort((a, b) => a.expiry.localeCompare(b.expiry)); return { n: i + 1, name: st, color: colColors[i], count: cs.length, total: this.rwf(cs.reduce((a, r) => a + r.premium, 0)), empty: cs.length === 0, cards: cs.map(r => Object.assign(deco(r), { first: i === 0, last: i === STG.length - 1, left: () => move(r, -1), right: () => move(r, 1) })) }; });
    const rows = base.filter(r => inWin(r) || r.outcome !== 'Open').sort((a, b) => a.expiry.localeCompare(b.expiry)).map(deco);
    const due90 = openB.filter(r => this.dd(r.expiry) <= 90);
    const prem = due90.reduce((a, r) => a + r.premium, 0);
    const dc = s.decided;
    const m = { due: due90.length, prem: this.rwf(prem), comm: this.rwf(prem * 0.11), commSub: 'Estimated at 11%', ret: Math.round(dc.renewed / (dc.renewed + dc.lost) * 100) + '%', pret: Math.round(dc.renewedPrem / (dc.renewedPrem + dc.lostPrem) * 100) + '%', crit: openB.filter(r => this.dd(r.expiry) <= 14).length };
    const raw = s.rens.find(r => r.id === s.selId);
    const upd = (fn, msg) => { this.setState({ rens: this.state.rens.map(r => { if (r.id !== s.selId) return r; const x = JSON.parse(JSON.stringify(r)); fn(x); return x; }) }); if (msg) this.flash(msg); };
    let d = {}, dtabs = [];
    if (raw) { const x = deco(raw), dl = this.dd(raw.expiry), nd = this.dd(raw.next.due);
      const ms = [['90d', 90], ['60d', 60], ['45d', 45], ['30d', 30], ['14d', 14], ['7d', 7], ['Expiry', 0]];
      const chg = Math.round((raw.expected - raw.premium) / raw.premium * 100);
      d = Object.assign(x, { urgent: dl <= 7 && raw.outcome === 'Open', expiryF: this.fmtD(raw.expiry), expS: this.rwf(raw.expected), chg: (chg >= 0 ? '+' : '') + chg + '%', chgStyle: chg > 0 ? 'color:#A8261B' : 'color:#1E6B3A', commS: this.rwf(raw.expected * 0.11),
        miles: ms.map(mm => { const passed = dl < mm[1], current = !passed ? false : true; const late = passed && mm[1] <= 14 && raw.outcome === 'Open';
          return { label: mm[0], style: passed ? (late ? 'background:#A8261B;color:#FFFFFF' : 'background:#1E6B3A;color:#FFFFFF') : 'background:#FFFFFF;border:1.5px solid #C9C5BA;color:#FFFFFF' }; }),
        nextText: raw.next.text, nextDue: nd < 0 ? 'Due ' + this.fmtS(raw.next.due) + ' · ' + Math.abs(nd) + ' day(s) overdue' : nd === 0 ? 'Due today' : 'Due ' + this.fmtS(raw.next.due), nextBox: nd < 0 ? 'background:#FBE9E7;color:#A8261B' : nd === 0 ? 'background:#FCF0DC;color:#8A4B08' : 'background:#F4F3EF',
        open: raw.outcome === 'Open', lr: raw.lr, lrStyle: raw.lr > 60 ? 'color:#A8261B' : '', claimCount: raw.claims, claimPaid: this.rwf(raw.paid),
        perfNote: raw.lr > 60 ? 'Loss ratio above 60%. Expect a premium increase; prepare risk-improvement measures before remarketing.' : 'Claims experience is good. Use it to negotiate a better rate.',
        quotes: raw.quotes.map(qq => ({ name: qq.name, premS: qq.prem ? this.rwfF(qq.prem) : '—', status: qq.status, tone: this.tone(qq.status === 'Received' ? 'green' : 'amber') })), acts: raw.acts });
      dtabs = [['over', 'Overview'], ['claims', 'Claims and performance'], ['quotes', 'Quotes · ' + raw.quotes.length], ['act', 'Activities']].map(t => ({ label: t[1], style: this.tabSt(t[0] === s.dtab, accent), pick: () => this.setState({ dtab: t[0] }) })); }
    const dt = {}; ['over', 'claims', 'quotes', 'act'].forEach(k => dt[k] = s.dtab === k);
    const setO = (key, k) => e => this.setState({ [key]: Object.assign({}, this.state[key], { [k]: this.val(e) }) });
    const blankNew = { client: '', cls: 'Medical', product: '', insurer: 'Sanlam', expiry: '', premium: '', am: 'Kevin Rumanyika' };
    const nf = s.newOpen ? s.nf : blankNew, nfon = {}; Object.keys(blankNew).forEach(k => nfon[k] = setO('nf', k));
    return {
      accent, toast: s.toast, m, kp: { due: () => this.setState({ view: 'list', win: '90' }), decided: () => this.setState({ view: 'list', win: 'all' }), crit: () => this.setState({ view: 'kanban', win: '14' }) },
      views: [['kanban', 'Kanban'], ['list', 'List']].map(x => ({ label: x[1], style: x[0] === s.view ? 'background:#FFFFFF;color:' + accent + ';font-weight:600' : 'background:transparent;color:#5B616B', pick: () => this.setState({ view: x[0] }) })),
      windows: wins.map(w => ({ label: w[1], count: openB.filter(r => this.dd(r.expiry) <= w[2]).length, style: this.pill(w[0] === s.win, accent), pick: () => this.setState({ win: w[0] }) })),
      q: s.q, setQ: e => this.setState({ q: this.val(e) }), f: s.f, fon: { cls: setO('f', 'cls'), insurer: setO('f', 'insurer'), am: setO('f', 'am'), risk: setO('f', 'risk') }, reset: () => this.setState({ f: { cls: '', insurer: '', am: '', risk: '' }, win: 'all', q: '' }),
      v: { kanban: s.view === 'kanban', list: s.view === 'list' }, cols, rows, none: rows.length === 0,
      drawerOpen: !!raw, d, dtabs, dt, closeD: () => this.setState({ selId: null }),
      nextEdit: s.nextEdit, notNextEdit: !s.nextEdit, nx: s.nx, nxon: { text: setO('nx', 'text'), due: setO('nx', 'due') },
      completeNext: () => { upd(x => x.acts.unshift({ text: 'Completed: ' + x.next.text, who: 'Kevin Rumanyika', when: '24 Sep' }), 'Done. Set the next action.'); this.setState({ nextEdit: true, nx: { text: '', due: this.addDays(3) } }); },
      saveNext: () => { if (!s.nx.text.trim() || !s.nx.due) return this.flash('Add the next action and its date'); upd(x => { x.next = { text: s.nx.text, due: s.nx.due }; }, 'Next action saved'); this.setState({ nextEdit: false }); },
      logCall: () => this.setState({ dtab: 'act' }), note: s.note, setNote: e => this.setState({ note: this.val(e) }),
      addNote: () => { if (!s.note.trim()) return; upd(x => x.acts.unshift({ text: s.note, who: 'Kevin Rumanyika', when: '24 Sep' }), 'Logged'); this.setState({ note: '' }); },
      qf: s.qf, qon: { name: setO('qf', 'name'), prem: setO('qf', 'prem') }, addQuote: () => { if (!Number(s.qf.prem)) return this.flash('Enter the quoted premium'); upd(x => x.quotes.push({ name: s.qf.name, prem: Number(s.qf.prem), status: 'Received' }), s.qf.name + ' quote added'); this.setState({ qf: { name: 'Sanlam', prem: '' } }); },
      dec: Object.assign({}, s.dec, { isRenewed: s.dec.outcome === 'Renewed', isLost: s.dec.outcome === 'Lost', invalid: s.dec.outcome === 'Renewed' ? !Number(s.dec.premium) : !s.dec.reason }), decon: { outcome: setO('dec', 'outcome'), premium: setO('dec', 'premium'), reason: setO('dec', 'reason') },
      decide: () => { const ren = s.dec.outcome === 'Renewed'; const dcn = Object.assign({}, s.decided); if (ren) { dcn.renewed += 1; dcn.renewedPrem += Number(s.dec.premium); } else { dcn.lost += 1; dcn.lostPrem += raw.premium; }
        this.setState({ decided: dcn, rens: s.rens.map(r => r.id === raw.id ? Object.assign({}, r, { outcome: ren ? 'Renewed' : 'Lost', expected: ren ? Number(s.dec.premium) : r.expected }) : r) }); this.flash(ren ? raw.client + ' renewed. Renewal policy sent to Policy management.' : raw.client + ' lost (' + s.dec.reason + '). Retention updated.'); },
      newOpen: s.newOpen, nf, nfon, nfErr: s.nfErr, newRen: () => this.setState({ newOpen: true, nf: Object.assign({}, blankNew), nfErr: '' }), closeNew: () => this.setState({ newOpen: false }),
      saveNew: () => { const x = s.nf; if (!x.client.trim() || !x.expiry || !Number(x.premium)) return this.setState({ nfErr: 'Add the client, expiry date and expiring premium.' }); const id = 1100 + s.rens.length;
        const r = { id: id, client: x.client, cls: x.cls, product: x.product || x.cls, insurer: x.insurer, expiry: x.expiry, premium: Number(x.premium), stage: 'Renewal due', am: x.am, risk: this.dd(x.expiry) <= 30 ? 'High' : 'Low', ctype: 'Corporate', policy: 'External', expected: Number(x.premium), outcome: 'Open', lr: 0, claims: 0, paid: 0, quotes: [], acts: [{ text: 'Renewal added by hand', who: 'Kevin Rumanyika', when: '24 Sep' }], next: { text: 'Collect current policy schedule', due: this.addDays(2) } };
        this.setState({ rens: s.rens.concat([r]), newOpen: false, selId: id, dtab: 'over', win: 'all' }); this.flash('Renewal REN-' + id + ' added'); }
    };
  }

  view(V) {
    return (
      <>
      <div className="w-full h-screen flex font-sans text-[#1B1F24] bg-[#F4F3EF] overflow-hidden relative">
        <Sidebar active="renewals" accent={V.accent} />
        <div className="grow flex flex-col min-w-0">
          <Topbar accent={V.accent} />
          <main className="grow p-[24px_28px] box-border flex flex-col gap-[18px] min-h-0 overflow-auto">
            <div className="flex items-end justify-between">
              <div className="flex flex-col gap-[4px]">
                <h1 className="m-0 text-[26px] font-semibold tracking-[-0.015em]">
                  Renewals
                </h1>
                <div className="text-[14px] text-[#5B616B]">
                  Manage policy renewals, protect client retention and grow brokerage revenue.
                </div>
              </div>
              <div className="flex gap-[8px] items-center">
                <span className="text-[12px] text-[#5B616B] flex items-center gap-[6px]">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M20 11a8 8 0 1 0-2.3 5.7" />
                    <path d="M20 4v7h-7" />
                  </svg>
                  Updated 24 Sep 2026 10:30
                </span>
                <button onClick={V.newRen} className="text-[#FFFFFF]" style={css(`background: ${V.accent ?? ''}; border-color: ${V.accent ?? ''}`)}>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M12 5v14M5 12h14" />
                  </svg>
                  Add renewal
                </button>
              </div>
            </div>
            <div className="grid grid-cols-[repeat(6,minmax(0,1fr))] gap-[10px]">
              <button onClick={V.kp?.due} className="h-auto p-[14px_16px] text-left font-normal whitespace-normal items-start justify-start bg-[#FFFFFF] border border-[#DEDBD2] rounded-[12px] flex gap-[12px] min-w-0">
                <span className="w-[36px] h-[36px] shrink-0 rounded-[10px] bg-[#E3EDF5] text-[#174766] flex items-center justify-center">
                  <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <rect x="3" y="5" width="18" height="16" rx="2" />
                    <path d="M3 10h18M8 3v4M16 3v4" />
                  </svg>
                </span>
                <span className="flex flex-col gap-[2px] min-w-0">
                  <span className="text-[12px] font-medium text-[#5B616B]">
                    Policies due
                  </span>
                  <span className="text-[21px] font-semibold tracking-[-0.01em] text-[#1B1F24] whitespace-nowrap">
                    {V.m?.due}
                  </span>
                  <span className="text-[12px] text-[#5B616B]">
                    Next 90 days
                  </span>
                </span>
              </button>
              <button onClick={V.kp?.due} className="h-auto p-[14px_16px] text-left font-normal whitespace-normal items-start justify-start bg-[#FFFFFF] border border-[#DEDBD2] rounded-[12px] flex gap-[12px] min-w-0">
                <span className="w-[36px] h-[36px] shrink-0 rounded-[10px] bg-[#FCF0DC] text-[#8A4B08] flex items-center justify-center">
                  <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <ellipse cx="12" cy="6" rx="7" ry="3" />
                    <path d="M5 6v6c0 1.7 3.1 3 7 3s7-1.3 7-3V6M5 12v6c0 1.7 3.1 3 7 3s7-1.3 7-3v-6" />
                  </svg>
                </span>
                <span className="flex flex-col gap-[2px] min-w-0">
                  <span className="text-[12px] font-medium text-[#5B616B]">
                    Premium up for renewal
                  </span>
                  <span className="text-[21px] font-semibold tracking-[-0.01em] text-[#1B1F24] whitespace-nowrap">
                    {V.m?.prem}
                  </span>
                  <span className="text-[12px] text-[#5B616B]">
                    Expiring premium
                  </span>
                </span>
              </button>
              <button onClick={V.kp?.due} className="h-auto p-[14px_16px] text-left font-normal whitespace-normal items-start justify-start bg-[#FFFFFF] border border-[#DEDBD2] rounded-[12px] flex gap-[12px] min-w-0">
                <span className="w-[36px] h-[36px] shrink-0 rounded-[10px] bg-[#EEE8F6] text-[#5B3F8C] flex items-center justify-center">
                  <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M19 5L5 19" />
                    <circle cx="7" cy="7" r="2.5" />
                    <circle cx="17" cy="17" r="2.5" />
                  </svg>
                </span>
                <span className="flex flex-col gap-[2px] min-w-0">
                  <span className="text-[12px] font-medium text-[#5B616B]">
                    Commission at stake
                  </span>
                  <span className="text-[21px] font-semibold tracking-[-0.01em] text-[#1B1F24] whitespace-nowrap">
                    {V.m?.comm}
                  </span>
                  <span className="text-[12px] text-[#5B616B]">
                    {V.m?.commSub}
                  </span>
                </span>
              </button>
              <button onClick={V.kp?.decided} className="h-auto p-[14px_16px] text-left font-normal whitespace-normal items-start justify-start bg-[#FFFFFF] border border-[#DEDBD2] rounded-[12px] flex gap-[12px] min-w-0">
                <span className="w-[36px] h-[36px] shrink-0 rounded-[10px] bg-[#E4F2E8] text-[#1E6B3A] flex items-center justify-center">
                  <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M20 11a8 8 0 1 0-2.3 5.7" />
                    <path d="M20 4v7h-7" />
                  </svg>
                </span>
                <span className="flex flex-col gap-[2px] min-w-0">
                  <span className="text-[12px] font-medium text-[#5B616B]">
                    Retention rate
                  </span>
                  <span className="text-[21px] font-semibold tracking-[-0.01em] text-[#1B1F24] whitespace-nowrap">
                    {V.m?.ret}
                  </span>
                  <span className="text-[12px] text-[#5B616B]">
                    By policy count, 2026
                  </span>
                </span>
              </button>
              <button onClick={V.kp?.decided} className="h-auto p-[14px_16px] text-left font-normal whitespace-normal items-start justify-start bg-[#FFFFFF] border border-[#DEDBD2] rounded-[12px] flex gap-[12px] min-w-0">
                <span className="w-[36px] h-[36px] shrink-0 rounded-[10px] bg-[#E4F2E8] text-[#1E6B3A] flex items-center justify-center">
                  <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M4 20V10M10 20V4M16 20v-7M3 20h18" />
                  </svg>
                </span>
                <span className="flex flex-col gap-[2px] min-w-0">
                  <span className="text-[12px] font-medium text-[#5B616B]">
                    Premium retention
                  </span>
                  <span className="text-[21px] font-semibold tracking-[-0.01em] text-[#1B1F24] whitespace-nowrap">
                    {V.m?.pret}
                  </span>
                  <span className="text-[12px] text-[#5B616B]">
                    By premium value
                  </span>
                </span>
              </button>
              <button onClick={V.kp?.crit} className="h-auto p-[14px_16px] text-left font-normal whitespace-normal items-start justify-start bg-[#FFFFFF] border border-[#DEDBD2] rounded-[12px] flex gap-[12px] min-w-0">
                <span className="w-[36px] h-[36px] shrink-0 rounded-[10px] bg-[#FBE9E7] text-[#A8261B] flex items-center justify-center">
                  <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M12 3l10 18H2z" />
                    <path d="M12 10v4M12 17v.5" />
                  </svg>
                </span>
                <span className="flex flex-col gap-[2px] min-w-0">
                  <span className="text-[12px] font-medium text-[#5B616B]">
                    Critical renewals
                  </span>
                  <span className="text-[21px] font-semibold tracking-[-0.01em] text-[#1B1F24] whitespace-nowrap">
                    {V.m?.crit}
                  </span>
                  <span className="text-[12px] text-[#5B616B]">
                    Expiring within 14 days
                  </span>
                </span>
              </button>
            </div>
            <div className="flex items-center gap-[10px] flex-wrap">
              <div role="tablist" aria-label="View" className="flex bg-[#ECEAE3] rounded-[10px] p-[3px] gap-[2px]">
                {(V.views || []).map((_vw, _vw_i) => (
                  <React.Fragment key={_vw_i}>
                    <button role="tab" onClick={_vw?.pick} className="h-[32px] border-0" style={css(`${_vw?.style ?? ''}`)}>
                      {_vw?.label}
                    </button>
                  </React.Fragment>
                ))}
              </div>
              {(V.windows || []).map((_w, _w_i) => (
                <React.Fragment key={_w_i}>
                  <button onClick={_w?.pick} className="h-[32px] rounded-[16px]" style={css(`${_w?.style ?? ''}`)}>
                    {_w?.label}
                    <span className="text-[11px] opacity-[0.8]">
                      {_w?.count}
                    </span>
                  </button>
                </React.Fragment>
              ))}
              <input type="search" value={V.q ?? ''} onChange={V.setQ} placeholder="Search renewals" aria-label="Search renewals" className="ml-auto w-[200px] h-[34px]" />
            </div>
            <div className="grid grid-cols-[repeat(4,minmax(0,1fr))_auto] gap-[10px] items-end">
              <label className="text-[12px]">
                Insurance class
                <select value={V.f?.cls ?? ''} onChange={V.fon?.cls} className="h-[34px]">
                  <option value="">
                    All classes
                  </option>
                  <option>
                    Medical
                  </option>
                  <option>
                    Motor
                  </option>
                  <option>
                    Property
                  </option>
                  <option>
                    Marine
                  </option>
                  <option>
                    Liability
                  </option>
                  <option>
                    Agriculture
                  </option>
                </select>
              </label>
              <label className="text-[12px]">
                Insurer
                <select value={V.f?.insurer ?? ''} onChange={V.fon?.insurer} className="h-[34px]">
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
              </label>
              <label className="text-[12px]">
                Account manager
                <select value={V.f?.am ?? ''} onChange={V.fon?.am} className="h-[34px]">
                  <option value="">
                    All brokers
                  </option>
                  <option>
                    Kevin Rumanyika
                  </option>
                  <option>
                    Marie Uwase
                  </option>
                  <option>
                    Jean Bosco Niyonzima
                  </option>
                </select>
              </label>
              <label className="text-[12px]">
                Risk status
                <select value={V.f?.risk ?? ''} onChange={V.fon?.risk} className="h-[34px]">
                  <option value="">
                    All
                  </option>
                  <option>
                    Critical
                  </option>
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
              </label>
              <button onClick={V.reset} className="h-[34px]">
                Reset
              </button>
            </div>
            {V.v?.kanban ? (
              <>
                <div className="overflow-x-auto pb-[6px]">
                  <div className="grid grid-cols-[repeat(5,222px)] gap-[12px] items-start">
                    {(V.cols || []).map((_col, _col_i) => (
                      <React.Fragment key={_col_i}>
                        <div className="bg-[#ECEAE3] rounded-[12px] p-[8px] flex flex-col gap-[8px]" style={css(`border-top: 3px solid ${_col?.color ?? ''}`)}>
                          <div className="p-[4px_6px]">
                            <div className="flex justify-between text-[14px] font-semibold">
                              <span>
                                {_col?.n}{". "}{_col?.name}
                              </span>
                              <span className="text-[12px] bg-[#FFFFFF] rounded-[10px] p-[1px_8px]">
                                {_col?.count}
                              </span>
                            </div>
                            <div className="text-[12px] text-[#5B616B]">
                              {_col?.total}{" expiring premium"}
                            </div>
                          </div>
                          {(_col?.cards || []).map((_r, _r_i) => (
                            <React.Fragment key={_r_i}>
                              <div className="bg-[#FFFFFF] rounded-[10px] p-[10px_12px] flex flex-col gap-[5px] text-[12px]" style={css(`${_r?.border ?? ''}`)}>
                                <button onClick={_r?.select} className="h-auto p-0 border-0 bg-transparent flex-col items-start gap-[1px] text-left whitespace-normal">
                                  <span className="text-[14px] font-semibold">
                                    {_r?.client}
                                  </span>
                                  <span className="text-[12px] font-normal text-[#5B616B]">
                                    {_r?.product}{" \u00b7 "}{_r?.insurer}
                                  </span>
                                </button>
                                <div className="flex justify-between">
                                  <span className="font-semibold text-[13px]">
                                    {_r?.premS}
                                  </span>
                                  <span style={css(`${_r?.daysStyle ?? ''}`)}>
                                    {_r?.days}{" days"}
                                  </span>
                                </div>
                                <div className="flex justify-between items-center">
                                  <span className="text-[11px] font-semibold p-[2px_8px] rounded-[6px] whitespace-nowrap" style={css(`${_r?.riskTone ?? ''}`)}>
                                    {_r?.risk}
                                  </span>
                                  <span className="flex gap-[4px] items-center">
                                    <span title={_r?.am} className="w-[22px] h-[22px] rounded-full bg-[#E3EDF5] text-[#174766] text-[10px] font-semibold flex items-center justify-center">
                                      {_r?.ini}
                                    </span>
                                    <button onClick={_r?.left} disabled={!!(_r?.first)} aria-label="Move back" className="w-[24px] h-[24px] p-0 justify-center">
                                      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                        <path d="M15 6l-6 6 6 6" />
                                      </svg>
                                    </button>
                                    <button onClick={_r?.right} disabled={!!(_r?.last)} aria-label="Move forward" className="w-[24px] h-[24px] p-0 justify-center">
                                      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                        <path d="M9 6l6 6-6 6" />
                                      </svg>
                                    </button>
                                  </span>
                                </div>
                              </div>
                            </React.Fragment>
                          ))}
                          {_col?.empty ? (
                            <>
                              <div className="text-[12px] text-[#5B616B] p-[8px] text-center">
                                None in this window
                              </div>
                            </>
                          ) : null}
                        </div>
                      </React.Fragment>
                    ))}
                  </div>
                </div>
              </>
            ) : null}
            {V.v?.list ? (
              <>
                <div className="bg-[#FFFFFF] border border-[#DEDBD2] rounded-[12px] overflow-hidden">
                  <div className="grid grid-cols-[96px_minmax(0,1.5fr)_110px_130px_80px_130px_90px_140px_110px] gap-[10px] p-[10px_16px] text-[12px] font-medium text-[#5B616B] bg-[#F4F3EF]">
                    <span>
                      Ref
                    </span>
                    <span>
                      Client and class
                    </span>
                    <span>
                      Insurer
                    </span>
                    <span>
                      Expiring premium
                    </span>
                    <span>
                      Days
                    </span>
                    <span>
                      Stage
                    </span>
                    <span>
                      Risk
                    </span>
                    <span>
                      Account manager
                    </span>
                    <span>
                      Outcome
                    </span>
                  </div>
                  {(V.rows || []).map((_r, _r_i) => (
                    <React.Fragment key={_r_i}>
                      <button onClick={_r?.select} className="w-full h-auto border-0 border-t border-t-[#DEDBD2] rounded-[0] p-[10px_16px] grid grid-cols-[96px_minmax(0,1.5fr)_110px_130px_80px_130px_90px_140px_110px] gap-[10px] items-center text-left font-normal text-[13px] whitespace-normal">
                        <span className="font-mono text-[#1F5F8B]">
                          {_r?.ref}
                        </span>
                        <span>
                          <span className="block font-semibold text-[14px]">
                            {_r?.client}
                          </span>
                          <span className="text-[#5B616B]">
                            {_r?.product}
                          </span>
                        </span>
                        <span>
                          {_r?.insurer}
                        </span>
                        <span className="font-medium">
                          {_r?.premS}
                        </span>
                        <span style={css(`${_r?.daysStyle ?? ''}`)}>
                          {_r?.days}
                        </span>
                        <span>
                          {_r?.stage}
                        </span>
                        <span>
                          <span className="text-[11px] font-semibold p-[2px_8px] rounded-[6px] whitespace-nowrap" style={css(`${_r?.riskTone ?? ''}`)}>
                            {_r?.risk}
                          </span>
                        </span>
                        <span>
                          {_r?.am}
                        </span>
                        <span>
                          <span className="text-[11px] font-semibold p-[2px_8px] rounded-[6px] whitespace-nowrap" style={css(`${_r?.outTone ?? ''}`)}>
                            {_r?.outcome}
                          </span>
                        </span>
                      </button>
                    </React.Fragment>
                  ))}
                  {V.none ? (
                    <>
                      <div className="p-[32px] text-center text-[#5B616B] border-t border-t-[#DEDBD2]">
                        No renewals match.
                      </div>
                    </>
                  ) : null}
                </div>
              </>
            ) : null}
          </main>
        </div>
        {V.drawerOpen ? (
          <>
            <div className="absolute top-[64px] right-[0] bottom-[0] w-[470px] bg-[#FFFFFF] border-l border-l-[#DEDBD2] shadow-[-12px_0_32px_rgba(27,31,36,0.10)] flex flex-col z-[15] overflow-auto">
              <div className="p-[18px_22px_0] flex flex-col gap-[10px]">
                <div className="flex items-center gap-[8px]">
                  <span className="font-mono text-[13px] text-[#5B616B]">
                    {V.d?.ref}
                  </span>
                  <span className="text-[11px] font-semibold p-[2px_8px] rounded-[6px] whitespace-nowrap" style={css(`${V.d?.riskTone ?? ''}`)}>
                    {V.d?.risk}
                  </span>
                  <span className="text-[11px] font-semibold p-[2px_8px] rounded-[6px] whitespace-nowrap" style={css(`${V.d?.outTone ?? ''}`)}>
                    {V.d?.outcome}
                  </span>
                  <button onClick={V.closeD} aria-label="Close" className="ml-auto w-[34px] h-[34px] p-0 justify-center">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M6 6l12 12M18 6L6 18" />
                    </svg>
                  </button>
                </div>
                <div>
                  <div className="text-[22px] font-semibold">
                    {V.d?.client}
                  </div>
                  <div className="text-[14px] text-[#5B616B]">
                    {V.d?.cls}{" \u00b7 "}{V.d?.product}
                  </div>
                </div>
                <div role="tablist" className="flex gap-[16px] border-b border-b-[#DEDBD2]">
                  {(V.dtabs || []).map((_t, _t_i) => (
                    <React.Fragment key={_t_i}>
                      <button role="tab" onClick={_t?.pick} className="h-[38px] p-[0_2px] border-0 rounded-[0] bg-transparent text-[13px]" style={css(`${_t?.style ?? ''}`)}>
                        {_t?.label}
                      </button>
                    </React.Fragment>
                  ))}
                </div>
              </div>
              <div className="p-[14px_22px_22px] flex flex-col gap-[14px]">
                {V.dt?.over ? (
                  <>
                    {V.d?.urgent ? (
                      <>
                        <div className="flex gap-[12px] items-center p-[12px_14px] rounded-[10px] bg-[#FBE9E7] text-[#A8261B]">
                          <span>
                            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                              <path d="M12 3l10 18H2z" />
                              <path d="M12 10v4M12 17v.5" />
                            </svg>
                          </span>
                          <div>
                            <div className="text-[16px] font-semibold">
                              {"Expires in "}{V.d?.days}{" days"}
                            </div>
                            <div className="text-[13px]">
                              Immediate action required. Escalated to Aline Mukamana.
                            </div>
                          </div>
                        </div>
                      </>
                    ) : null}
                    <div className="grid grid-cols-[repeat(2,minmax(0,1fr))] gap-[10px]">
                      <div>
                        <div className="text-[12px] text-[#5B616B]">
                          Client type
                        </div>
                        <div className="text-[13px]">
                          {V.d?.ctype}
                        </div>
                      </div>
                      <div>
                        <div className="text-[12px] text-[#5B616B]">
                          Current insurer
                        </div>
                        <div className="text-[13px]">
                          {V.d?.insurer}
                        </div>
                      </div>
                      <div>
                        <div className="text-[12px] text-[#5B616B]">
                          Account manager
                        </div>
                        <div className="text-[13px]">
                          {V.d?.am}
                        </div>
                      </div>
                      <div>
                        <div className="text-[12px] text-[#5B616B]">
                          Policy number
                        </div>
                        <div className="text-[13px]">
                          {V.d?.policy}
                        </div>
                      </div>
                      <div>
                        <div className="text-[12px] text-[#5B616B]">
                          Policy expiry
                        </div>
                        <div className="text-[13px]">
                          {V.d?.expiryF}
                        </div>
                      </div>
                      <div>
                        <div className="text-[12px] text-[#5B616B]">
                          Client
                        </div>
                        <A href="Client360.dc.html" className="text-[13px]">
                          View client
                        </A>
                      </div>
                    </div>
                    <div className="grid grid-cols-[repeat(3,minmax(0,1fr))] gap-[8px] p-[12px_0] border-t border-t-[#DEDBD2] border-b border-b-[#DEDBD2]">
                      <div>
                        <div className="text-[12px] text-[#5B616B]">
                          Expiring premium
                        </div>
                        <div className="text-[15px] font-semibold">
                          {V.d?.premS}
                        </div>
                      </div>
                      <div>
                        <div className="text-[12px] text-[#5B616B]">
                          Expected renewal
                        </div>
                        <div className="text-[15px] font-semibold">
                          {V.d?.expS}{" "}
                          <span className="text-[12px]" style={css(`${V.d?.chgStyle ?? ''}`)}>
                            {V.d?.chg}
                          </span>
                        </div>
                      </div>
                      <div>
                        <div className="text-[12px] text-[#5B616B]">
                          Est. commission
                        </div>
                        <div className="text-[15px] font-semibold">
                          {V.d?.commS}
                        </div>
                      </div>
                    </div>
                    <div>
                      <div className="text-[13px] font-semibold mb-[10px]">
                        Renewal milestones
                      </div>
                      <div className="grid grid-cols-[repeat(7,minmax(0,1fr))] gap-0">
                        {(V.d?.miles || []).map((_ml, _ml_i) => (
                          <React.Fragment key={_ml_i}>
                            <div className="flex flex-col items-center gap-[4px]">
                              <span className="w-[22px] h-[22px] rounded-full flex items-center justify-center" style={css(`${_ml?.style ?? ''}`)}>
                                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                  <path d="M5 12l5 5 9-10" />
                                </svg>
                              </span>
                              <span className="text-[11px] text-[#5B616B]">
                                {_ml?.label}
                              </span>
                            </div>
                          </React.Fragment>
                        ))}
                      </div>
                    </div>
                    <div className="rounded-[10px] p-[12px_14px] flex flex-col gap-[8px]" style={css(`${V.d?.nextBox ?? ''}`)}>
                      <div className="text-[13px] font-semibold">
                        Next action
                      </div>
                      <div className="text-[14px]">
                        {V.d?.nextText}
                      </div>
                      <div className="text-[12px]">
                        {V.d?.nextDue}
                      </div>
                      {V.nextEdit ? (
                        <>
                          <div className="grid grid-cols-[minmax(0,1fr)_140px] gap-[8px]">
                            <input value={V.nx?.text ?? ''} onChange={V.nxon?.text} placeholder="What happens next?" aria-label="Next action" />
                            <input type="date" value={V.nx?.due ?? ''} onChange={V.nxon?.due} aria-label="Due" />
                          </div>
                          <button onClick={V.saveNext} className="text-[#FFFFFF]" style={css(`background: ${V.accent ?? ''}; border-color: ${V.accent ?? ''}`)}>
                            Save next action
                          </button>
                        </>
                      ) : null}
                      {V.notNextEdit ? (
                        <>
                          <button onClick={V.completeNext} className="self-start">
                            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                              <circle cx="12" cy="12" r="9" />
                              <path d="M8 12l3 3 5-6" />
                            </svg>
                            Mark complete
                          </button>
                        </>
                      ) : null}
                    </div>
                    <div>
                      <div className="text-[13px] font-semibold mb-[8px]">
                        Quick actions
                      </div>
                      <div className="flex gap-[8px] flex-wrap">
                        <A href="Policies.dc.html" className="flex items-center gap-[6px] h-[36px] p-[0_12px] border border-[#DEDBD2] rounded-[8px] text-[#1B1F24] no-underline text-[13px] font-medium">
                          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                            <path d="M7 3h7l5 5v13H7z" />
                            <path d="M14 3v5h5" />
                          </svg>
                          View policy
                        </A>
                        <A href="QuoteComparison.dc.html" className="flex items-center gap-[6px] h-[36px] p-[0_12px] border border-[#DEDBD2] rounded-[8px] text-[#1B1F24] no-underline text-[13px] font-medium">
                          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                            <path d="M12 4v16M5 8h14M8 20h8M5 8l-3 6h6zM19 8l-3 6h6z" />
                          </svg>
                          Compare quotes
                        </A>
                        <button onClick={V.logCall}>
                          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                            <path d="M5 4h4l2 5-3 2a11 11 0 0 0 5 5l2-3 5 2v4a2 2 0 0 1-2 2A17 17 0 0 1 3 6a2 2 0 0 1 2-2" />
                          </svg>
                          Log call
                        </button>
                      </div>
                    </div>
                    {V.d?.open ? (
                      <>
                        <div className="flex flex-col gap-[8px] border-t border-t-[#DEDBD2] pt-[12px]">
                          <div className="text-[13px] font-semibold">
                            Record client decision
                          </div>
                          <div className="grid grid-cols-[150px_minmax(0,1fr)] gap-[8px]">
                            <select value={V.dec?.outcome ?? ''} onChange={V.decon?.outcome} aria-label="Outcome">
                              <option>
                                Renewed
                              </option>
                              <option>
                                Lost
                              </option>
                            </select>
                            {V.dec?.isRenewed ? (
                              <>
                                <input type="number" value={V.dec?.premium ?? ''} onChange={V.decon?.premium} placeholder="Renewal premium (RWF)" aria-label="Renewal premium" />
                              </>
                            ) : null}
                            {V.dec?.isLost ? (
                              <>
                                <select value={V.dec?.reason ?? ''} onChange={V.decon?.reason} aria-label="Reason">
                                  <option value="">
                                    Why was it lost?
                                  </option>
                                  <option>
                                    Price
                                  </option>
                                  <option>
                                    Moved to another broker
                                  </option>
                                  <option>
                                    Went direct to insurer
                                  </option>
                                  <option>
                                    Business closed
                                  </option>
                                </select>
                              </>
                            ) : null}
                          </div>
                          <button onClick={V.decide} disabled={!!(V.dec?.invalid)} className="self-start">
                            Save decision
                          </button>
                        </div>
                      </>
                    ) : null}
                  </>
                ) : null}
                {V.dt?.claims ? (
                  <>
                    <div className="grid grid-cols-[repeat(3,minmax(0,1fr))] gap-[8px]">
                      <div className="bg-[#F4F3EF] rounded-[10px] p-[10px]">
                        <div className="text-[12px] text-[#5B616B]">
                          Loss ratio (3 yrs)
                        </div>
                        <div className="font-semibold" style={css(`${V.d?.lrStyle ?? ''}`)}>
                          {V.d?.lr}{"%"}
                        </div>
                      </div>
                      <div className="bg-[#F4F3EF] rounded-[10px] p-[10px]">
                        <div className="text-[12px] text-[#5B616B]">
                          Claims (3 yrs)
                        </div>
                        <div className="font-semibold">
                          {V.d?.claimCount}
                        </div>
                      </div>
                      <div className="bg-[#F4F3EF] rounded-[10px] p-[10px]">
                        <div className="text-[12px] text-[#5B616B]">
                          Paid
                        </div>
                        <div className="font-semibold">
                          {V.d?.claimPaid}
                        </div>
                      </div>
                    </div>
                    <div className="text-[13px] text-[#5B616B] leading-[1.5]">
                      {V.d?.perfNote}
                    </div>
                  </>
                ) : null}
                {V.dt?.quotes ? (
                  <>
                    {(V.d?.quotes || []).map((_qt, _qt_i) => (
                      <React.Fragment key={_qt_i}>
                        <div className="grid grid-cols-[minmax(0,1fr)_auto_auto] gap-[8px] items-center p-[8px_0] border-t border-t-[#DEDBD2] text-[13px]">
                          <span className="font-semibold">
                            {_qt?.name}
                          </span>
                          <span>
                            {_qt?.premS}
                          </span>
                          <span className="text-[11px] font-semibold p-[2px_8px] rounded-[6px] whitespace-nowrap" style={css(`${_qt?.tone ?? ''}`)}>
                            {_qt?.status}
                          </span>
                        </div>
                      </React.Fragment>
                    ))}
                    <div className="grid grid-cols-[minmax(0,1fr)_160px_auto] gap-[8px]">
                      <select value={V.qf?.name ?? ''} onChange={V.qon?.name} aria-label="Insurer">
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
                      <input type="number" value={V.qf?.prem ?? ''} onChange={V.qon?.prem} placeholder="Quoted premium" aria-label="Quoted premium" />
                      <button onClick={V.addQuote}>
                        Add quote
                      </button>
                    </div>
                    <A href="QuoteComparison.dc.html" className="text-[13px] font-semibold">
                      Open full quote comparison
                    </A>
                  </>
                ) : null}
                {V.dt?.act ? (
                  <>
                    <div className="grid grid-cols-[minmax(0,1fr)_auto] gap-[8px]">
                      <input value={V.note ?? ''} onChange={V.setNote} placeholder="Log a call, email or note" aria-label="Activity" />
                      <button onClick={V.addNote}>
                        Log
                      </button>
                    </div>
                    {(V.d?.acts || []).map((_ac, _ac_i) => (
                      <React.Fragment key={_ac_i}>
                        <div className="p-[8px_0] border-t border-t-[#DEDBD2] text-[13px]">
                          {_ac?.text}
                          <div className="text-[12px] text-[#5B616B]">
                            {_ac?.who}{" \u00b7 "}{_ac?.when}
                          </div>
                        </div>
                      </React.Fragment>
                    ))}
                  </>
                ) : null}
              </div>
            </div>
          </>
        ) : null}
        {V.newOpen ? (
          <>
            <div className="absolute inset-0 bg-[rgba(27,31,36,0.45)] flex items-center justify-center z-[25]">
              <div role="dialog" aria-label="Add renewal" className="w-[640px] bg-[#FFFFFF] rounded-[16px] p-[24px] flex flex-col gap-[14px]">
                <div className="flex justify-between items-center">
                  <h2 className="m-0 text-[20px] font-semibold">
                    Add renewal
                  </h2>
                  <button onClick={V.closeNew} aria-label="Close" className="w-[36px] p-0 justify-center">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M6 6l12 12M18 6L6 18" />
                    </svg>
                  </button>
                </div>
                <div className="text-[13px] text-[#5B616B]">
                  Renewals open automatically 90 days before expiry. Add one by hand for policies placed elsewhere.
                </div>
                <div className="grid grid-cols-[repeat(2,minmax(0,1fr))] gap-[12px]">
                  <label>
                    <span>
                      {"Client "}
                      <span className="text-[#A8261B]">
                        *
                      </span>
                    </span>
                    <input type="text" value={V.nf?.client ?? ''} onChange={V.nfon?.client} />
                  </label>
                  <label>
                    Insurance class
                    <select value={V.nf?.cls ?? ''} onChange={V.nfon?.cls}>
                      <option>
                        Medical
                      </option>
                      <option>
                        Motor
                      </option>
                      <option>
                        Property
                      </option>
                      <option>
                        Marine
                      </option>
                      <option>
                        Liability
                      </option>
                      <option>
                        Agriculture
                      </option>
                    </select>
                  </label>
                  <label>
                    <span>
                      Product
                    </span>
                    <input type="text" value={V.nf?.product ?? ''} onChange={V.nfon?.product} />
                  </label>
                  <label>
                    Current insurer
                    <select value={V.nf?.insurer ?? ''} onChange={V.nfon?.insurer}>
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
                  </label>
                  <label>
                    <span>
                      {"Expiry date "}
                      <span className="text-[#A8261B]">
                        *
                      </span>
                    </span>
                    <input type="date" value={V.nf?.expiry ?? ''} onChange={V.nfon?.expiry} />
                  </label>
                  <label>
                    <span>
                      {"Expiring premium (RWF) "}
                      <span className="text-[#A8261B]">
                        *
                      </span>
                    </span>
                    <input type="number" value={V.nf?.premium ?? ''} onChange={V.nfon?.premium} />
                  </label>
                  <label>
                    Account manager
                    <select value={V.nf?.am ?? ''} onChange={V.nfon?.am}>
                      <option>
                        Kevin Rumanyika
                      </option>
                      <option>
                        Marie Uwase
                      </option>
                      <option>
                        Jean Bosco Niyonzima
                      </option>
                    </select>
                  </label>
                </div>
                {V.nfErr ? (
                  <>
                    <div className="text-[13px] text-[#A8261B]">
                      {V.nfErr}
                    </div>
                  </>
                ) : null}
                <div className="flex justify-end gap-[8px]">
                  <button onClick={V.closeNew}>
                    Cancel
                  </button>
                  <button onClick={V.saveNew} className="text-[#FFFFFF]" style={css(`background: ${V.accent ?? ''}; border-color: ${V.accent ?? ''}`)}>
                    Add renewal
                  </button>
                </div>
              </div>
            </div>
          </>
        ) : null}
        <Toast message={V.toast} />
      </div>
      </>
    );
  }
}
