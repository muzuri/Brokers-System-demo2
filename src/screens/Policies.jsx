import React from 'react';
import { DCLogic, A, css } from '../lib/dc.jsx';
import Sidebar from '../components/Sidebar.jsx';
import Topbar from '../components/Topbar.jsx';
import Toast from '../components/Toast.jsx';

// Generated from the BrokerDesk design mockup (Policies.dc.html). Logic below is the screen's state and actions;
// view() is the markup. Replace the in-memory sample data with API calls when wiring a backend.
export default class Policies extends DCLogic {
  static screenKey = 'policies';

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
    const inst = (n, total, dates, paid) => Array.from({ length: n }, (_, i) => ({ no: i + 1, due: dates[i], amount: Math.round(total / n), paidOn: i < paid ? dates[i] : '' }));
    const P = o => Object.assign({ items: [], endorsements: [], certs: [], claims: [], history: [], docs: [{ name: 'Policy schedule.pdf', date: '1 Jan 2026' }, { name: 'Wording.pdf', date: '1 Jan 2026' }], rate: 12, plan: 'Annual', limits: [], ctype: 'Corporate' }, o);
    const H = (when, who, what) => ({ when, who, what });
    this.state = { toast: '', tab: 'All', q: '', f: { cls: '', insurer: '', am: '', exp: '' }, selId: null, dtab: 'over', editing: false, ed: {}, actionsOpen: false, fix: { num: '', end: '' }, fixErr: false,
      itemF: { identifier: '', desc: '', sum: '' }, endoF: { type: 'Addition', date: '', desc: '', adj: '' }, docType: 'Policy schedule', newOpen: false, nf: {}, nfErr: '', nextSeq: 15,
      pols: [
        P({ id: 1, num: 'POL-2026-001', client: 'City Hotels Group', cls: 'Medical', product: 'Group medical', insurer: 'Sanlam', start: '2026-01-01', end: '2026-12-31', premium: 120e6, status: 'In force', am: 'Kevin Rumanyika', phone: '+250 788 123 456', email: 'info@cityhotels.example', plan: 'Quarterly', rate: 12,
          items: [{ identifier: '350 members', desc: 'Staff and dependants', sum: 1e9 }], limits: [{ l: 'Inpatient limit per family', v: 'RWF 10,000,000' }, { l: 'Outpatient limit', v: 'RWF 1,500,000' }, { l: 'Maternity', v: 'RWF 1,200,000' }],
          instalments: inst(4, 120e6, ['2026-01-15', '2026-04-15', '2026-07-15', '2026-10-15'], 3), claims: [{ ref: 'CLM-0418', desc: 'Inpatient claim, member 112', amount: 'RWF 3.2M', status: 'Awaiting insurer' }],
          endorsements: [{ no: 'E-001', type: 'Addition', date: '2026-03-12', desc: 'Add 18 new staff', adj: 4.8e6, status: 'Issued' }], certs: [{ no: 'C-001-01', item: 'Member cards batch 1', status: 'Delivered' }],
          docs: [{ name: 'Policy schedule.pdf', date: '1 Jan 2026' }, { name: 'Wording.pdf', date: '1 Jan 2026' }, { name: 'Endorsement 01.pdf', date: '12 Mar 2026' }, { name: 'Latest invoice.pdf', date: '15 Jul 2026' }],
          history: [H('12 Mar 2026', 'Kevin Rumanyika', 'Endorsement E-001 issued: add 18 new staff'), H('1 Jan 2026', 'Eric Habimana', 'Policy activated')] }),
        P({ id: 2, num: 'POL-2026-002', client: 'Rwanda Transport Ltd', cls: 'Motor', product: 'Motor fleet', insurer: 'Britam', start: '2026-02-15', end: '2027-02-14', premium: 75.5e6, status: 'In force', am: 'Jean Bosco Niyonzima', phone: '+250 788 552 310', email: 'fleet@rwtransport.example', plan: 'Quarterly',
          items: [{ identifier: 'RAD 214 B', desc: 'Mercedes Actros', sum: 85e6 }, { identifier: 'RAD 221 B', desc: 'MAN TGX', sum: 80e6 }, { identifier: 'RAE 102 C', desc: 'Toyota Hilux', sum: 38e6 }], limits: [{ l: 'Third party liability', v: 'RWF 50,000,000' }, { l: 'Excess per claim', v: 'RWF 500,000' }],
          instalments: inst(4, 75.5e6, ['2026-02-28', '2026-05-28', '2026-08-28', '2026-11-28'], 2), claims: [{ ref: 'CLM-0412', desc: 'Motor accident, RAD 214 B', amount: 'RWF 18.5M', status: 'Assessment' }], certs: [{ no: 'C-002-01', item: 'RAD 214 B', status: 'Delivered' }, { no: 'C-002-02', item: 'RAD 221 B', status: 'Delivered' }] }),
        P({ id: 3, num: 'POL-2026-003', client: 'Akagera Resort', cls: 'Liability', product: 'Public liability', insurer: 'Radiant', start: '2026-03-01', end: '2027-02-28', premium: 16.8e6, status: 'In force', am: 'Kevin Rumanyika', phone: '+250 788 650 288', email: 'gm@akageraresort.example', plan: 'Quarterly', instalments: inst(4, 16.8e6, ['2026-03-15', '2026-06-15', '2026-09-15', '2026-12-15'], 2), limits: [{ l: 'Limit of indemnity', v: 'RWF 500,000,000' }] }),
        P({ id: 4, num: 'POL-2026-004', client: 'Musanze Agro Ltd', cls: 'Property', product: 'Fire and allied perils', insurer: 'Sanlam', start: '2025-09-30', end: '2026-09-30', premium: 74.9e6, status: 'In force', am: 'Jean Bosco Niyonzima', phone: '+250 788 615 004', email: 'info@musanzeagro.example', instalments: inst(1, 74.9e6, ['2025-10-15'], 1), claims: [{ ref: 'CLM-0431', desc: 'Fire in packaging hall', amount: 'RWF 240M', status: 'Documents' }] }),
        P({ id: 5, num: 'POL-2026-005', client: 'Kigali Estates Ltd', cls: 'Property', product: 'Commercial property', insurer: 'Radiant', start: '2025-10-24', end: '2026-10-23', premium: 62.8e6, status: 'In force', am: 'Kevin Rumanyika', phone: '+250 788 300 418', email: 'patrick@kigaliestates.example', instalments: inst(2, 62.8e6, ['2025-11-01', '2026-05-01'], 2) }),
        P({ id: 6, num: 'POL-2026-006', client: 'Green Farm Ltd', cls: 'Agriculture', product: 'Crop insurance', insurer: 'Old Mutual', start: '2026-05-01', end: '2027-04-30', premium: 28.4e6, status: 'In force', am: 'Marie Uwase', phone: '+250 788 410 221', email: 'eric@greenfarm.example', instalments: inst(2, 28.4e6, ['2026-05-15', '2026-09-26'], 1) }),
        P({ id: 7, num: 'POL-2026-007', client: 'Prime Retail Ltd', cls: 'Liability', product: 'General liability', insurer: 'Britam', start: '2025-10-22', end: '2026-10-21', premium: 55e6, status: 'In force', am: 'Kevin Rumanyika', phone: '+250 788 220 965', email: 'diane@primeretail.example', instalments: inst(1, 55e6, ['2025-11-05'], 1) }),
        P({ id: 8, num: 'POL-2026-008', client: 'Sunrise School', cls: 'Personal accident', product: 'Group personal accident', insurer: 'Sanlam', start: '2026-07-01', end: '2027-06-30', premium: 18.5e6, status: 'In force', am: 'Kevin Rumanyika', phone: '+250 788 901 117', email: 'office@sunrise.example', ctype: 'Institution', instalments: inst(1, 18.5e6, ['2026-07-15'], 1) }),
        P({ id: 9, num: 'POL-2026-009', client: 'Kibagabaga Medical Centre', cls: 'Liability', product: 'Medical malpractice', insurer: 'Prime Insurance', start: '2026-08-01', end: '2027-07-31', premium: 62.8e6, status: 'In force', am: 'Marie Uwase', phone: '+250 788 774 902', email: 'director@kmc.example', instalments: inst(2, 62.8e6, ['2026-08-15', '2026-09-30'], 1) }),
        P({ id: 10, num: 'POL-2026-010', client: 'East Africa Traders Ltd', cls: 'Marine', product: 'Marine cargo', insurer: 'SONARWA', start: '2025-09-01', end: '2026-08-31', premium: 30e6, status: 'Expired', am: 'Marie Uwase', phone: '+250 788 712 554', email: 'hassan@eatraders.example', ctype: 'SME', instalments: inst(1, 30e6, ['2025-09-15'], 1) }),
        P({ id: 11, num: '', client: 'Karibu Hotels Ltd', cls: 'Property', product: 'Hotel property', insurer: 'Sanlam', start: '2026-09-01', end: '', premium: 85e6, status: 'Pending', am: 'Kevin Rumanyika', phone: '+250 788 220 001', email: 'agnes@karibuhotels.example', instalments: inst(1, 85e6, ['2026-09-30'], 0), history: [H('28 Aug 2026', 'System', 'Created from won opportunity OPP-90')] }),
        P({ id: 12, num: '', client: 'Vision Hospitals Ltd', cls: 'Medical', product: 'Group medical', insurer: 'Sanlam', start: '2026-10-01', end: '', premium: 108e6, status: 'Pending', am: 'Marie Uwase', phone: '+250 788 555 909', email: 'admin@visionhospitals.example', plan: 'Quarterly', instalments: inst(4, 108e6, ['2026-10-15', '2027-01-15', '2027-04-15', '2027-07-15'], 0) }),
        P({ id: 13, num: 'POL-2025-118', client: 'Nyungwe Tea Estates', cls: 'Agriculture', product: 'Crop insurance', insurer: 'Radiant', start: '2025-07-01', end: '2026-06-30', premium: 22e6, status: 'Cancelled', am: 'Kevin Rumanyika', phone: '+250 788 999 001', email: 'jeanne@nyungwetea.example', ctype: 'SME', instalments: inst(1, 22e6, ['2025-07-15'], 1) }),
        P({ id: 14, num: 'POL-2026-011', client: 'Horizon Energy Ltd', cls: 'Property', product: 'Engineering all risks', insurer: 'Britam', start: '2026-01-10', end: '2027-01-09', premium: 41.3e6, status: 'In force', am: 'Jean Bosco Niyonzima', phone: '+250 788 333 190', email: 'cfo@horizonenergy.example', instalments: inst(2, 41.3e6, ['2026-01-20', '2026-07-20'], 2) })
      ] };
  }
  renderVals() {
    const s = this.state, accent = this.props.accent ?? '#1F5F8B';
    const tones = { 'In force': 'green', 'Pending': 'amber', 'Expired': 'red', 'Cancelled': 'grey', 'Requested': 'amber', 'Sent to insurer': 'blue', 'Issued': 'green', 'Delivered': 'green', 'Paid': 'green', 'Due': 'amber', 'Overdue': 'red' };
    const q = s.q.trim().toLowerCase(), f = s.f;
    const filt = s.pols.filter(p => (!f.cls || p.cls === f.cls) && (!f.insurer || p.insurer === f.insurer) && (!f.am || p.am === f.am) && (!f.exp || (p.end && this.dd(p.end) >= 0 && this.dd(p.end) <= Number(f.exp))) && (!q || (p.num + ' ' + p.client + ' ' + p.insurer + ' ' + p.product + ' ' + p.items.map(i => i.identifier).join(' ')).toLowerCase().includes(q)));
    const tabDefs = ['All', 'In force', 'Pending', 'Expired', 'Cancelled'];
    const tabs = tabDefs.map(t => ({ label: t === 'All' ? 'All policies' : t, count: filt.filter(p => t === 'All' || p.status === t).length, style: this.tabSt(t === s.tab, accent), pick: () => this.setState({ tab: t }) }));
    const renInfo = p => { if (!p.end || p.status !== 'In force') return { text: '—', style: 'color:#5B616B' }; const n = this.dd(p.end); return { text: n < 0 ? 'Expired' : 'Due in ' + n + ' days', style: n <= 30 ? 'color:#A8261B;font-weight:600' : n <= 90 ? 'color:#8A4B08;font-weight:600' : 'color:#5B616B' }; };
    const deco = p => { const r = renInfo(p); return Object.assign({}, p, { numShown: p.num || 'Pending no.', startS: this.fmtS(p.start), endS: p.end ? this.fmtD(p.end) : 'Not set', premiumF: this.rwfF(p.premium), tone: this.tone(tones[p.status]), renText: r.text, renStyle: r.style, rowStyle: p.id === s.selId ? 'background:#E3EDF5' : '',
      open: () => this.setState({ selId: p.id, dtab: 'over', editing: false, actionsOpen: false, fix: { num: p.num, end: p.end }, fixErr: false }) }); };
    const rows = filt.filter(p => s.tab === 'All' || p.status === s.tab).map(deco);
    const all = s.pols, n = all.length || 1, pct = x => Math.round(x / n * 100);
    const inf = all.filter(p => p.status === 'In force'), pend = all.filter(p => p.status === 'Pending'), exp = all.filter(p => p.status === 'Expired' || p.status === 'Cancelled');
    const prem = inf.reduce((a, p) => a + p.premium, 0), comm = inf.reduce((a, p) => a + p.premium * p.rate / 100, 0);
    const m = { total: all.length, totalSub: '+2 this month', inforce: inf.length, inforceBar: 'width:' + pct(inf.length) + '%', inforcePct: pct(inf.length) + '%', pending: pend.length, pendingBar: 'width:' + pct(pend.length) + '%', pendingPct: pct(pend.length) + '%', expired: exp.length, expiredBar: 'width:' + pct(exp.length) + '%', expiredPct: pct(exp.length) + '%', premium: this.rwf(prem), comm: 'Commission ' + this.rwf(comm) };
    const raw = s.pols.find(p => p.id === s.selId);
    const upd = (fn, msg, hist) => { this.setState({ pols: this.state.pols.map(p => { if (p.id !== s.selId) return p; const x = JSON.parse(JSON.stringify(p)); fn(x); if (hist) x.history.unshift({ when: '24 Sep 2026', who: 'Kevin Rumanyika', what: hist }); return x; }) }); if (msg) this.flash(msg); };
    let d = {}, dtabs = [], premS = {};
    if (raw) { const x = deco(raw), n2 = raw.end ? this.dd(raw.end) : null;
      const nextE = { 'Requested': 'Sent to insurer', 'Sent to insurer': 'Issued' }, nextC = { 'Requested': 'Issued', 'Issued': 'Delivered' };
      d = Object.assign(x, { showExp: raw.status === 'In force' && n2 !== null, expText: n2 < 0 ? 'Expired' : 'Expires in ' + n2 + ' days', expTone: this.tone(n2 <= 30 ? 'red' : n2 <= 90 ? 'amber' : 'grey'), isPending: raw.status === 'Pending',
        commF: this.rwfF(raw.premium * raw.rate / 100), renStatus: raw.status !== 'In force' ? '—' : n2 <= 90 ? 'In progress' : 'To be initiated', renDue: raw.end ? this.fmtD(this.addDays(raw.end, -60)) + ' (60 days before expiry)' : '—', milestone: n2 === null ? '—' : n2 <= 30 ? 'Client decision' : n2 <= 90 ? 'Market the risk' : 'Review claims experience',
        items: raw.items.map((it, i) => Object.assign({}, it, { sumF: this.rwf(it.sum), remove: () => upd(y => y.items.splice(i, 1), it.identifier + ' removed', 'Insured item ' + it.identifier + ' removed') })),
        limits: raw.limits.length ? raw.limits : [{ l: 'Limits', v: 'See policy schedule' }],
        instalments: raw.instalments.map((t, i) => { const paid = !!t.paidOn, over = !paid && this.dd(t.due) < 0, st = paid ? 'Paid' : over ? 'Overdue' : 'Due';
          return Object.assign({}, t, { dueS: this.fmtS(t.due), amountF: this.rwfF(t.amount), status: st, tone: this.tone(tones[st]), canPay: !paid, pay: () => upd(y => { y.instalments[i].paidOn = '2026-09-24'; }, 'Payment of ' + this.rwfF(t.amount) + ' recorded', 'Instalment ' + t.no + ' paid') }); }),
        noClaims: raw.claims.length === 0,
        endorsements: raw.endorsements.map((e, i) => Object.assign({}, e, { dateS: this.fmtS(e.date), adjF: (Number(e.adj) >= 0 ? '+' : '') + this.rwf(e.adj), tone: this.tone(tones[e.status]), canAdvance: !!nextE[e.status], nextLabel: e.status === 'Requested' ? 'Mark sent' : 'Mark issued',
          advance: () => upd(y => { const z = y.endorsements[i]; z.status = nextE[z.status]; if (z.status === 'Issued') { if (z.type === 'Cancellation') y.status = 'Cancelled'; else y.premium += Number(z.adj || 0); } }, e.no + ' ' + nextE[e.status].toLowerCase(), 'Endorsement ' + e.no + ': ' + nextE[e.status]) })),
        certs: raw.certs.map((c, i) => Object.assign({}, c, { tone: this.tone(tones[c.status]), canAdvance: !!nextC[c.status], nextLabel: c.status === 'Requested' ? 'Mark issued' : 'Mark delivered', advance: () => upd(y => { y.certs[i].status = nextC[y.certs[i].status]; }, 'Certificate ' + nextC[c.status].toLowerCase()) })) });
      const tot = raw.instalments.reduce((a, t) => a + t.amount, 0), pd = raw.instalments.filter(t => t.paidOn).reduce((a, t) => a + t.amount, 0);
      premS = { total: this.rwf(tot), paid: this.rwf(pd), out: this.rwf(tot - pd), outStyle: tot - pd > 0 ? 'background:#FCF0DC;color:#8A4B08' : 'background:#E4F2E8;color:#1E6B3A' };
      dtabs = [['over', 'Overview'], ['cover', 'Coverage and limits'], ['prem', 'Premiums'], ['claims', 'Claims · ' + raw.claims.length], ['endo', 'Endorsements'], ['hist', 'Documents and history']].map(t => ({ label: t[1], style: this.tabSt(t[0] === s.dtab, accent), pick: () => this.setState({ dtab: t[0], actionsOpen: false }) })); }
    const dt = {}; ['over', 'cover', 'prem', 'claims', 'endo', 'hist'].forEach(k => dt[k] = s.dtab === k);
    const setO = (key, k) => e => this.setState({ [key]: Object.assign({}, this.state[key], { [k]: this.val(e) }) });
    const blankNew = { client: 'City Hotels Group', cls: 'Medical', product: '', insurer: 'Sanlam', num: '', premium: '', start: '2026-10-01', end: '2027-09-30', rate: '12', am: 'Kevin Rumanyika', plan: 'Annual' };
    const nf = s.newOpen ? s.nf : blankNew, nfon = {}, nfe = {}; Object.keys(blankNew).forEach(k => { nfon[k] = setO('nf', k); nfe[k] = s.nfErr && ['premium', 'start', 'end'].indexOf(k) >= 0 && !nf[k] ? 'border-color:#A8261B' : ''; });
    return {
      accent, toast: s.toast, m, tabs, q: s.q, setQ: e => this.setState({ q: this.val(e) }), f: s.f, fon: { cls: setO('f', 'cls'), insurer: setO('f', 'insurer'), am: setO('f', 'am'), exp: setO('f', 'exp') }, reset: () => this.setState({ f: { cls: '', insurer: '', am: '', exp: '' }, q: '', tab: 'All' }),
      rows, none: rows.length === 0, count: rows.length, totalCount: s.pols.length,
      drawerOpen: !!raw, d, dtabs, dt, prem: premS, closeD: () => this.setState({ selId: null }),
      actionsOpen: s.actionsOpen, toggleActions: () => this.setState({ actionsOpen: !s.actionsOpen }),
      act: { endorse: () => this.setState({ dtab: 'endo', actionsOpen: false }), cert: () => { upd(y => y.certs.push({ no: 'C-' + String(y.id).padStart(3, '0') + '-' + String(y.certs.length + 1).padStart(2, '0'), item: (y.items[0] || { identifier: 'Policy' }).identifier, status: 'Requested' }), 'Certificate requested', 'Certificate requested'); this.setState({ dtab: 'endo', actionsOpen: false }); },
        claim: () => { this.setState({ dtab: 'claims', actionsOpen: false }); }, cancel: () => this.setState({ dtab: 'endo', actionsOpen: false, endoF: { type: 'Cancellation', date: '2026-09-30', desc: 'Cancellation requested by client', adj: '' } }) },
      editing: s.editing, notEditing: !s.editing, editLabel: s.editing ? 'Cancel' : 'Edit', ed: s.ed, edon: { premium: setO('ed', 'premium'), rate: setO('ed', 'rate'), am: setO('ed', 'am'), plan: setO('ed', 'plan') },
      toggleEdit: () => this.setState({ editing: !s.editing, ed: raw ? { premium: raw.premium, rate: raw.rate, am: raw.am, plan: raw.plan } : {} }),
      saveEdit: () => { upd(y => { y.premium = Number(s.ed.premium) || y.premium; y.rate = Number(s.ed.rate) || y.rate; y.am = s.ed.am; y.plan = s.ed.plan; }, 'Policy updated', 'Policy details edited'); this.setState({ editing: false }); },
      fix: s.fix, fixErr: s.fixErr ? 'border-color:#A8261B' : '', setFixNum: setO('fix', 'num'), setFixEnd: setO('fix', 'end'),
      activate: () => { if (!s.fix.num.trim() || !s.fix.end) return this.setState({ fixErr: true }); upd(y => { y.num = s.fix.num.trim(); y.end = s.fix.end; y.status = 'In force'; }, 'Policy activated. Renewal will open 90 days before expiry.', 'Status changed from Pending to In force'); this.setState({ fixErr: false }); },
      itemF: s.itemF, ion: { identifier: setO('itemF', 'identifier'), desc: setO('itemF', 'desc'), sum: setO('itemF', 'sum') },
      addItem: () => { const it = s.itemF; if (!it.identifier.trim()) return this.flash('Add an identifier such as a plate number'); upd(y => y.items.push({ identifier: it.identifier, desc: it.desc, sum: Number(it.sum) || 0 }), it.identifier + ' added', 'Insured item ' + it.identifier + ' added'); this.setState({ itemF: { identifier: '', desc: '', sum: '' } }); },
      endoF: s.endoF, eon: { type: setO('endoF', 'type'), date: setO('endoF', 'date'), desc: setO('endoF', 'desc'), adj: setO('endoF', 'adj') },
      addEndo: () => { const e = s.endoF; if (!e.date || !e.desc.trim()) return this.flash('Add an effective date and a description'); const no = 'E-' + String(raw.endorsements.length + 1).padStart(3, '0'); upd(y => y.endorsements.unshift({ no: no, type: e.type, date: e.date, desc: e.desc, adj: Number(e.adj) || 0, status: 'Requested' }), no + ' sent to ' + raw.insurer, e.type + ' endorsement ' + no + ' requested'); this.setState({ endoF: { type: 'Addition', date: '', desc: '', adj: '' } }); },
      docType: s.docType, setDocType: e => this.setState({ docType: this.val(e) }), upload: () => upd(y => y.docs.unshift({ name: s.docType + '.pdf', date: '24 Sep 2026' }), s.docType + ' uploaded', 'Uploaded ' + s.docType),
      newOpen: s.newOpen, nf, nfon, nfe, nfErr: s.nfErr, newPolicy: () => this.setState({ newOpen: true, nf: Object.assign({}, blankNew), nfErr: '' }), closeNew: () => this.setState({ newOpen: false }),
      saveNew: () => { const x = s.nf; if (!Number(x.premium) || !x.start || !x.end) return this.setState({ nfErr: 'Add the annual premium, inception and expiry.' }); if (x.end <= x.start) return this.setState({ nfErr: 'Expiry must be after inception.' });
        const id = Date.now() % 100000, pending = !x.num.trim(); const n = { id: id, num: x.num.trim(), client: x.client, cls: x.cls, product: x.product || x.cls, insurer: x.insurer, start: x.start, end: pending ? '' : x.end, premium: Number(x.premium), rate: Number(x.rate) || 12, plan: x.plan, am: x.am, status: pending ? 'Pending' : 'In force', phone: '—', email: '—', ctype: 'Corporate', items: [], limits: [], endorsements: [], certs: [], claims: [], docs: [], instalments: [{ no: 1, due: x.start, amount: Number(x.premium), paidOn: '' }], history: [{ when: '24 Sep 2026', who: 'Kevin Rumanyika', what: 'Policy created' }] };
        this.setState({ pols: [n].concat(s.pols), newOpen: false, selId: id, dtab: 'over', tab: 'All', fix: { num: '', end: x.end } }); this.flash(pending ? 'Saved as Pending until the insurer issues a policy number' : 'Policy ' + n.num + ' created'); }
    };
  }
  addDays(d, n) { const p = d.split('-'); const x = new Date(Number(p[0]), Number(p[1]) - 1, Number(p[2]) + n); return x.getFullYear() + '-' + String(x.getMonth() + 1).padStart(2, '0') + '-' + String(x.getDate()).padStart(2, '0'); }

  view(V) {
    return (
      <>
      <div className="w-full h-screen flex font-sans text-[#1B1F24] bg-[#F4F3EF] overflow-hidden relative">
        <Sidebar active="policies" accent={V.accent} />
        <div className="grow flex flex-col min-w-0">
          <Topbar accent={V.accent} />
          <main className="grow p-[24px_28px] box-border flex flex-col gap-[18px] min-h-0 overflow-auto">
            <div className="flex items-end justify-between">
              <div className="flex flex-col gap-[4px]">
                <h1 className="m-0 text-[26px] font-semibold tracking-[-0.015em]">
                  Policy management
                </h1>
                <div className="text-[14px] text-[#5B616B]">
                  View and manage all in-force, pending and expired policies.
                </div>
              </div>
              <button onClick={V.newPolicy} className="text-[#FFFFFF]" style={css(`background: ${V.accent ?? ''}; border-color: ${V.accent ?? ''}`)}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M12 5v14M5 12h14" />
                </svg>
                New policy
              </button>
            </div>
            <div className="grid grid-cols-[repeat(5,minmax(0,1fr))] gap-[12px]">
              <div className="bg-[#FFFFFF] border border-[#DEDBD2] rounded-[12px] p-[14px_16px] flex gap-[12px] items-center">
                <span className="w-[40px] h-[40px] rounded-[10px] bg-[#E3EDF5] text-[#174766] flex items-center justify-center shrink-0">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M7 3h7l5 5v13H7z" />
                    <path d="M14 3v5h5" />
                  </svg>
                </span>
                <span className="grow flex flex-col gap-[3px]">
                  <span className="text-[22px] font-semibold">
                    {V.m?.total}
                  </span>
                  <span className="text-[12px] text-[#5B616B]">
                    Total policies
                  </span>
                  <span className="flex items-center gap-[8px]">
                    <span className="grow h-[5px] bg-[#ECEAE3] rounded-[3px] block">
                      <span className="block h-[5px] rounded-[3px] bg-[#2a78d6] w-full" />
                    </span>
                    <span className="text-[11px] text-[#5B616B]">
                      {V.m?.totalSub}
                    </span>
                  </span>
                </span>
              </div>
              <div className="bg-[#FFFFFF] border border-[#DEDBD2] rounded-[12px] p-[14px_16px] flex gap-[12px] items-center">
                <span className="w-[40px] h-[40px] rounded-[10px] bg-[#E4F2E8] text-[#1E6B3A] flex items-center justify-center shrink-0">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z" />
                    <path d="M9 12l2 2 4-4" />
                  </svg>
                </span>
                <span className="grow flex flex-col gap-[3px]">
                  <span className="text-[22px] font-semibold">
                    {V.m?.inforce}
                  </span>
                  <span className="text-[12px] text-[#5B616B]">
                    In force
                  </span>
                  <span className="flex items-center gap-[8px]">
                    <span className="grow h-[5px] bg-[#ECEAE3] rounded-[3px] block">
                      <span className="block h-[5px] rounded-[3px] bg-[#1E6B3A]" style={css(`${V.m?.inforceBar ?? ''}`)} />
                    </span>
                    <span className="text-[11px] text-[#5B616B]">
                      {V.m?.inforcePct}
                    </span>
                  </span>
                </span>
              </div>
              <div className="bg-[#FFFFFF] border border-[#DEDBD2] rounded-[12px] p-[14px_16px] flex gap-[12px] items-center">
                <span className="w-[40px] h-[40px] rounded-[10px] bg-[#FCF0DC] text-[#8A4B08] flex items-center justify-center shrink-0">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M6 3h12M6 21h12M7 3c0 5 10 5 10 9s-10 4-10 9M17 3c0 5-10 5-10 9s10 4 10 9" />
                  </svg>
                </span>
                <span className="grow flex flex-col gap-[3px]">
                  <span className="text-[22px] font-semibold">
                    {V.m?.pending}
                  </span>
                  <span className="text-[12px] text-[#5B616B]">
                    Pending or draft
                  </span>
                  <span className="flex items-center gap-[8px]">
                    <span className="grow h-[5px] bg-[#ECEAE3] rounded-[3px] block">
                      <span className="block h-[5px] rounded-[3px] bg-[#eda100]" style={css(`${V.m?.pendingBar ?? ''}`)} />
                    </span>
                    <span className="text-[11px] text-[#5B616B]">
                      {V.m?.pendingPct}
                    </span>
                  </span>
                </span>
              </div>
              <div className="bg-[#FFFFFF] border border-[#DEDBD2] rounded-[12px] p-[14px_16px] flex gap-[12px] items-center">
                <span className="w-[40px] h-[40px] rounded-[10px] bg-[#FBE9E7] text-[#A8261B] flex items-center justify-center shrink-0">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M6 6l12 12M18 6L6 18" />
                  </svg>
                </span>
                <span className="grow flex flex-col gap-[3px]">
                  <span className="text-[22px] font-semibold">
                    {V.m?.expired}
                  </span>
                  <span className="text-[12px] text-[#5B616B]">
                    Expired or cancelled
                  </span>
                  <span className="flex items-center gap-[8px]">
                    <span className="grow h-[5px] bg-[#ECEAE3] rounded-[3px] block">
                      <span className="block h-[5px] rounded-[3px] bg-[#A8261B]" style={css(`${V.m?.expiredBar ?? ''}`)} />
                    </span>
                    <span className="text-[11px] text-[#5B616B]">
                      {V.m?.expiredPct}
                    </span>
                  </span>
                </span>
              </div>
              <div className="bg-[#FFFFFF] border border-[#DEDBD2] rounded-[12px] p-[14px_16px] flex gap-[12px] items-center">
                <span className="w-[40px] h-[40px] rounded-[10px] bg-[#EEE8F6] text-[#5B3F8C] flex items-center justify-center shrink-0">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <ellipse cx="12" cy="6" rx="7" ry="3" />
                    <path d="M5 6v6c0 1.7 3.1 3 7 3s7-1.3 7-3V6M5 12v6c0 1.7 3.1 3 7 3s7-1.3 7-3v-6" />
                  </svg>
                </span>
                <span className="grow flex flex-col gap-[3px]">
                  <span className="text-[22px] font-semibold">
                    {V.m?.premium}
                  </span>
                  <span className="text-[12px] text-[#5B616B]">
                    Annual premium in force
                  </span>
                  <span className="flex items-center gap-[8px]">
                    <span className="grow h-[5px] bg-[#ECEAE3] rounded-[3px] block">
                      <span className="block h-[5px] rounded-[3px] bg-[#6250d6] w-full" />
                    </span>
                    <span className="text-[11px] text-[#5B616B]">
                      {V.m?.comm}
                    </span>
                  </span>
                </span>
              </div>
            </div>
            <div className="flex gap-[22px] border-b border-b-[#DEDBD2]">
              {(V.tabs || []).map((_t, _t_i) => (
                <React.Fragment key={_t_i}>
                  <button role="tab" onClick={_t?.pick} className="h-[40px] p-[0_2px] border-0 rounded-[0] bg-transparent text-[14px] gap-[6px]" style={css(`${_t?.style ?? ''}`)}>
                    {_t?.label}
                    <span className="text-[11px] p-[1px_7px] rounded-[10px] bg-[#ECEAE3] text-[#5B616B]">
                      {_t?.count}
                    </span>
                  </button>
                </React.Fragment>
              ))}
            </div>
            <div className="grid grid-cols-[minmax(0,1.6fr)_repeat(4,minmax(0,1fr))_auto] gap-[10px] items-end">
              <label className="text-[12px]">
                Search
                <input type="search" value={V.q ?? ''} onChange={V.setQ} placeholder="Policy number, client, insurer or plate" className="h-[36px]" />
              </label>
              <label className="text-[12px]">
                Insurance class
                <select value={V.f?.cls ?? ''} onChange={V.fon?.cls} className="h-[36px]">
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
                  <option>
                    Personal accident
                  </option>
                </select>
              </label>
              <label className="text-[12px]">
                Insurer
                <select value={V.f?.insurer ?? ''} onChange={V.fon?.insurer} className="h-[36px]">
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
                  <option>
                    MUA
                  </option>
                </select>
              </label>
              <label className="text-[12px]">
                Account manager
                <select value={V.f?.am ?? ''} onChange={V.fon?.am} className="h-[36px]">
                  <option value="">
                    All managers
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
                Expiry
                <select value={V.f?.exp ?? ''} onChange={V.fon?.exp} className="h-[36px]">
                  <option value="">
                    Any date
                  </option>
                  <option value="30">
                    Next 30 days
                  </option>
                  <option value="90">
                    Next 90 days
                  </option>
                  <option value="180">
                    Next 180 days
                  </option>
                </select>
              </label>
              <button onClick={V.reset} className="h-[36px]">
                Reset
              </button>
            </div>
            <div className="bg-[#FFFFFF] border border-[#DEDBD2] rounded-[12px] overflow-hidden">
              <div className="grid grid-cols-[140px_minmax(0,1.5fr)_130px_110px_100px_100px_130px_90px_120px] gap-[10px] p-[10px_16px] text-[12px] font-medium text-[#5B616B] bg-[#F4F3EF]">
                <span>
                  Policy number
                </span>
                <span>
                  Client
                </span>
                <span>
                  Class
                </span>
                <span>
                  Insurer
                </span>
                <span>
                  Inception
                </span>
                <span>
                  Expiry
                </span>
                <span>
                  Annual premium
                </span>
                <span>
                  Status
                </span>
                <span>
                  Renewal
                </span>
              </div>
              {(V.rows || []).map((_p, _p_i) => (
                <React.Fragment key={_p_i}>
                  <button onClick={_p?.open} className="w-full h-auto border-0 border-t border-t-[#DEDBD2] rounded-[0] p-[10px_16px] grid grid-cols-[140px_minmax(0,1.5fr)_130px_110px_100px_100px_130px_90px_120px] gap-[10px] items-center text-left font-normal text-[13px] whitespace-normal" style={css(`${_p?.rowStyle ?? ''}`)}>
                    <span className="font-mono text-[#1F5F8B]">
                      {_p?.numShown}
                    </span>
                    <span className="min-w-0">
                      <span className="block font-semibold text-[14px]">
                        {_p?.client}
                      </span>
                      <span className="block text-[#5B616B]">
                        {_p?.product}
                      </span>
                    </span>
                    <span>
                      {_p?.cls}
                    </span>
                    <span className="text-[#1F5F8B]">
                      {_p?.insurer}
                    </span>
                    <span>
                      {_p?.startS}
                    </span>
                    <span>
                      {_p?.endS}
                    </span>
                    <span className="font-medium">
                      {_p?.premiumF}
                    </span>
                    <span>
                      <span className="text-[11px] font-semibold p-[2px_8px] rounded-[6px] whitespace-nowrap" style={css(`${_p?.tone ?? ''}`)}>
                        {_p?.status}
                      </span>
                    </span>
                    <span className="text-[12px]" style={css(`${_p?.renStyle ?? ''}`)}>
                      {_p?.renText}
                    </span>
                  </button>
                </React.Fragment>
              ))}
              {V.none ? (
                <>
                  <div className="p-[32px] text-center text-[#5B616B] border-t border-t-[#DEDBD2]">
                    No policies match these filters.
                  </div>
                </>
              ) : null}
              <div className="p-[10px_16px] border-t border-t-[#DEDBD2] text-[13px] text-[#5B616B]">
                {"Showing "}{V.count}{" of "}{V.totalCount}{" policies"}
              </div>
            </div>
          </main>
        </div>
        {V.drawerOpen ? (
          <>
            <div className="absolute top-[64px] right-[0] bottom-[0] w-[480px] bg-[#FFFFFF] border-l border-l-[#DEDBD2] shadow-[-12px_0_32px_rgba(27,31,36,0.10)] flex flex-col z-[15] overflow-auto">
              <div className="p-[18px_22px_0] flex flex-col gap-[10px]">
                <div className="flex items-center gap-[8px]">
                  <span className="text-[11px] font-semibold p-[2px_8px] rounded-[6px] whitespace-nowrap" style={css(`${V.d?.tone ?? ''}`)}>
                    {V.d?.status}
                  </span>
                  {V.d?.showExp ? (
                    <>
                      <span className="text-[11px] font-semibold p-[2px_8px] rounded-[6px] whitespace-nowrap" style={css(`${V.d?.expTone ?? ''}`)}>
                        {V.d?.expText}
                      </span>
                    </>
                  ) : null}
                  <button onClick={V.closeD} aria-label="Close" className="ml-auto w-[34px] h-[34px] p-0 justify-center">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M6 6l12 12M18 6L6 18" />
                    </svg>
                  </button>
                </div>
                <div className="flex justify-between items-start gap-[10px]">
                  <div>
                    <div className="font-mono text-[20px] font-semibold">
                      {V.d?.numShown}
                    </div>
                    <div className="text-[15px] font-semibold">
                      {V.d?.client}
                    </div>
                    <div className="text-[13px] text-[#5B616B]">
                      {V.d?.product}
                    </div>
                  </div>
                  <div className="relative">
                    <button onClick={V.toggleActions}>
                      {"Actions "}
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M6 9l6 6 6-6" />
                      </svg>
                    </button>
                    {V.actionsOpen ? (
                      <>
                        <div className="absolute right-[0] top-[40px] w-[220px] bg-[#FFFFFF] border border-[#DEDBD2] rounded-[10px] shadow-[0_8px_24px_rgba(0,0,0,0.12)] z-[5] flex flex-col p-[4px]">
                          <button onClick={V.act?.endorse} className="border-0 justify-start">
                            Request endorsement
                          </button>
                          <button onClick={V.act?.cert} className="border-0 justify-start">
                            Issue certificate
                          </button>
                          <A href="Renewals.dc.html" className="p-[9px_14px] text-[13px] font-medium no-underline">
                            Manage renewal
                          </A>
                          <button onClick={V.act?.claim} className="border-0 justify-start">
                            Register claim
                          </button>
                          <button onClick={V.act?.cancel} className="border-0 justify-start text-[#A8261B]">
                            Cancel policy
                          </button>
                        </div>
                      </>
                    ) : null}
                  </div>
                </div>
                <div role="tablist" className="flex gap-[14px] border-b border-b-[#DEDBD2] overflow-x-auto">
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
                {V.d?.isPending ? (
                  <>
                    <div className="bg-[#FCF0DC] rounded-[10px] p-[12px_14px] flex flex-col gap-[8px]">
                      <div className="text-[13px] font-semibold text-[#8A4B08]">
                        Pending: add the insurer's policy number and expiry to activate.
                      </div>
                      <div className="grid grid-cols-[minmax(0,1fr)_150px] gap-[8px]">
                        <input value={V.fix?.num ?? ''} onChange={V.setFixNum} placeholder="Insurer policy number" aria-label="Insurer policy number" style={css(`${V.fixErr ?? ''}`)} />
                        <input type="date" value={V.fix?.end ?? ''} onChange={V.setFixEnd} aria-label="Expiry date" style={css(`${V.fixErr ?? ''}`)} />
                      </div>
                      <button onClick={V.activate} className="text-[#FFFFFF]" style={css(`background: ${V.accent ?? ''}; border-color: ${V.accent ?? ''}`)}>
                        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                          <circle cx="12" cy="12" r="9" />
                          <path d="M8 12l3 3 5-6" />
                        </svg>
                        Activate policy
                      </button>
                    </div>
                  </>
                ) : null}
                {V.dt?.over ? (
                  <>
                    <div className="bg-[#FFFFFF] border border-[#DEDBD2] rounded-[12px] p-[12px_14px]">
                      <div className="flex justify-between items-center mb-[4px]">
                        <h3 className="m-0 text-[14px] font-semibold">
                          Client information
                        </h3>
                        <A href="Client360.dc.html" className="text-[13px]">
                          View client
                        </A>
                      </div>
                      <div className="flex justify-between gap-[12px] p-[6px_0] border-t border-t-[#DEDBD2] text-[13px]">
                        <span className="text-[#5B616B]">
                          Client type
                        </span>
                        <span className="text-right">
                          {V.d?.ctype}
                        </span>
                      </div>
                      <div className="flex justify-between gap-[12px] p-[6px_0] border-t border-t-[#DEDBD2] text-[13px]">
                        <span className="text-[#5B616B]">
                          Relationship manager
                        </span>
                        <span className="text-right">
                          {V.d?.am}
                        </span>
                      </div>
                      <div className="flex justify-between gap-[12px] p-[6px_0] border-t border-t-[#DEDBD2] text-[13px]">
                        <span className="text-[#5B616B]">
                          Phone
                        </span>
                        <span className="text-right">
                          {V.d?.phone}
                        </span>
                      </div>
                      <div className="flex justify-between gap-[12px] p-[6px_0] border-t border-t-[#DEDBD2] text-[13px]">
                        <span className="text-[#5B616B]">
                          Email
                        </span>
                        <span className="text-right">
                          {V.d?.email}
                        </span>
                      </div>
                    </div>
                    <div className="bg-[#FFFFFF] border border-[#DEDBD2] rounded-[12px] p-[12px_14px]">
                      <div className="flex justify-between items-center mb-[4px]">
                        <h3 className="m-0 text-[14px] font-semibold">
                          Policy details
                        </h3>
                        <button onClick={V.toggleEdit} className="h-[28px]">
                          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                            <path d="M4 20h4L19 9l-4-4L4 16z" />
                            <path d="M13 7l4 4" />
                          </svg>
                          {V.editLabel}
                        </button>
                      </div>
                      {V.notEditing ? (
                        <>
                          <div className="flex justify-between gap-[12px] p-[6px_0] border-t border-t-[#DEDBD2] text-[13px]">
                            <span className="text-[#5B616B]">
                              Insurance class
                            </span>
                            <span className="text-right">
                              {V.d?.cls}
                            </span>
                          </div>
                          <div className="flex justify-between gap-[12px] p-[6px_0] border-t border-t-[#DEDBD2] text-[13px]">
                            <span className="text-[#5B616B]">
                              Insurer
                            </span>
                            <span className="text-right">
                              {V.d?.insurer}
                            </span>
                          </div>
                          <div className="flex justify-between gap-[12px] p-[6px_0] border-t border-t-[#DEDBD2] text-[13px]">
                            <span className="text-[#5B616B]">
                              Inception
                            </span>
                            <span className="text-right">
                              {V.d?.startS}
                            </span>
                          </div>
                          <div className="flex justify-between gap-[12px] p-[6px_0] border-t border-t-[#DEDBD2] text-[13px]">
                            <span className="text-[#5B616B]">
                              Expiry
                            </span>
                            <span className="text-right">
                              {V.d?.endS}
                            </span>
                          </div>
                          <div className="flex justify-between gap-[12px] p-[6px_0] border-t border-t-[#DEDBD2] text-[13px]">
                            <span className="text-[#5B616B]">
                              Annual premium
                            </span>
                            <span className="text-right">
                              {V.d?.premiumF}
                            </span>
                          </div>
                          <div className="flex justify-between gap-[12px] p-[6px_0] border-t border-t-[#DEDBD2] text-[13px]">
                            <span className="text-[#5B616B]">
                              Commission rate
                            </span>
                            <span className="text-right">
                              {V.d?.rate}{"%"}
                            </span>
                          </div>
                          <div className="flex justify-between gap-[12px] p-[6px_0] border-t border-t-[#DEDBD2] text-[13px]">
                            <span className="text-[#5B616B]">
                              Estimated commission
                            </span>
                            <span className="text-right">
                              {V.d?.commF}
                            </span>
                          </div>
                          <div className="flex justify-between gap-[12px] p-[6px_0] border-t border-t-[#DEDBD2] text-[13px]">
                            <span className="text-[#5B616B]">
                              Payment plan
                            </span>
                            <span className="text-right">
                              {V.d?.plan}
                            </span>
                          </div>
                        </>
                      ) : null}
                      {V.editing ? (
                        <>
                          <div className="grid grid-cols-[repeat(2,minmax(0,1fr))] gap-[8px]">
                            <label>
                              Annual premium (RWF)
                              <input type="number" value={V.ed?.premium ?? ''} onChange={V.edon?.premium} />
                            </label>
                            <label>
                              Commission rate (%)
                              <input type="number" value={V.ed?.rate ?? ''} onChange={V.edon?.rate} />
                            </label>
                            <label>
                              Account manager
                              <select value={V.ed?.am ?? ''} onChange={V.edon?.am}>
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
                            <label>
                              Payment plan
                              <select value={V.ed?.plan ?? ''} onChange={V.edon?.plan}>
                                <option>
                                  Annual
                                </option>
                                <option>
                                  Semi-annual
                                </option>
                                <option>
                                  Quarterly
                                </option>
                              </select>
                            </label>
                            <button onClick={V.saveEdit} className="text-[#FFFFFF]" style={css(`background: ${V.accent ?? ''}; border-color: ${V.accent ?? ''}`)}>
                              Save changes
                            </button>
                          </div>
                        </>
                      ) : null}
                    </div>
                    <div className="bg-[#FFFFFF] border border-[#DEDBD2] rounded-[12px] p-[12px_14px]">
                      <div className="flex justify-between items-center mb-[4px]">
                        <h3 className="m-0 text-[14px] font-semibold">
                          Renewal information
                        </h3>
                        <A href="Renewals.dc.html" className="text-[13px]">
                          Manage renewal
                        </A>
                      </div>
                      <div className="flex justify-between gap-[12px] p-[6px_0] border-t border-t-[#DEDBD2] text-[13px]">
                        <span className="text-[#5B616B]">
                          Renewal status
                        </span>
                        <span className="text-right">
                          {V.d?.renStatus}
                        </span>
                      </div>
                      <div className="flex justify-between gap-[12px] p-[6px_0] border-t border-t-[#DEDBD2] text-[13px]">
                        <span className="text-[#5B616B]">
                          Renewal due
                        </span>
                        <span className="text-right">
                          {V.d?.renDue}
                        </span>
                      </div>
                      <div className="flex justify-between gap-[12px] p-[6px_0] border-t border-t-[#DEDBD2] text-[13px]">
                        <span className="text-[#5B616B]">
                          Next milestone
                        </span>
                        <span className="text-right">
                          {V.d?.milestone}
                        </span>
                      </div>
                    </div>
                    <div className="bg-[#FFFFFF] border border-[#DEDBD2] rounded-[12px] p-[12px_14px]">
                      <h3 className="m-[0_0_4px] text-[14px] font-semibold">
                        Key documents
                      </h3>
                      {(V.d?.docs || []).map((_dc, _dc_i) => (
                        <React.Fragment key={_dc_i}>
                          <div className="flex gap-[8px] items-center p-[6px_0] border-t border-t-[#DEDBD2] text-[13px]">
                            <span className="text-[#A8261B]">
                              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                <path d="M7 3h7l5 5v13H7z" />
                                <path d="M14 3v5h5" />
                              </svg>
                            </span>
                            <span className="grow text-[#1F5F8B]">
                              {_dc?.name}
                            </span>
                            <span className="text-[#5B616B]">
                              {_dc?.date}
                            </span>
                          </div>
                        </React.Fragment>
                      ))}
                    </div>
                  </>
                ) : null}
                {V.dt?.cover ? (
                  <>
                    <h3 className="m-0 text-[14px] font-semibold">
                      Insured items
                    </h3>
                    {(V.d?.items || []).map((_it, _it_i) => (
                      <React.Fragment key={_it_i}>
                        <div className="grid grid-cols-[minmax(0,1fr)_120px_34px] gap-[8px] items-center p-[8px_0] border-t border-t-[#DEDBD2] text-[13px]">
                          <span>
                            <span className="block font-semibold">
                              {_it?.identifier}
                            </span>
                            <span className="text-[#5B616B]">
                              {_it?.desc}
                            </span>
                          </span>
                          <span className="text-right">
                            {_it?.sumF}
                          </span>
                          <button onClick={_it?.remove} aria-label="Remove item" className="w-[30px] h-[30px] p-0 justify-center text-[#A8261B]">
                            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                              <path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13" />
                            </svg>
                          </button>
                        </div>
                      </React.Fragment>
                    ))}
                    <div className="grid grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)_130px] gap-[8px]">
                      <input value={V.itemF?.identifier ?? ''} onChange={V.ion?.identifier} placeholder="Plate, site or member" aria-label="Identifier" />
                      <input value={V.itemF?.desc ?? ''} onChange={V.ion?.desc} placeholder="Description" aria-label="Description" />
                      <input type="number" value={V.itemF?.sum ?? ''} onChange={V.ion?.sum} placeholder="Sum insured" aria-label="Sum insured" />
                    </div>
                    <button onClick={V.addItem} className="self-start">
                      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M12 5v14M5 12h14" />
                      </svg>
                      Add item
                    </button>
                    <h3 className="m-[6px_0_0] text-[14px] font-semibold">
                      Limits and excess
                    </h3>
                    {(V.d?.limits || []).map((_lm, _lm_i) => (
                      <React.Fragment key={_lm_i}>
                        <div className="flex justify-between p-[6px_0] border-t border-t-[#DEDBD2] text-[13px]">
                          <span className="text-[#5B616B]">
                            {_lm?.l}
                          </span>
                          <span>
                            {_lm?.v}
                          </span>
                        </div>
                      </React.Fragment>
                    ))}
                  </>
                ) : null}
                {V.dt?.prem ? (
                  <>
                    <div className="grid grid-cols-[repeat(3,minmax(0,1fr))] gap-[8px]">
                      <div className="bg-[#F4F3EF] rounded-[10px] p-[10px]">
                        <div className="text-[12px] text-[#5B616B]">
                          Total
                        </div>
                        <div className="font-semibold">
                          {V.prem?.total}
                        </div>
                      </div>
                      <div className="bg-[#E4F2E8] rounded-[10px] p-[10px] text-[#1E6B3A]">
                        <div className="text-[12px]">
                          Paid
                        </div>
                        <div className="font-semibold">
                          {V.prem?.paid}
                        </div>
                      </div>
                      <div className="rounded-[10px] p-[10px]" style={css(`${V.prem?.outStyle ?? ''}`)}>
                        <div className="text-[12px]">
                          Outstanding
                        </div>
                        <div className="font-semibold">
                          {V.prem?.out}
                        </div>
                      </div>
                    </div>
                    {(V.d?.instalments || []).map((_in, _in_i) => (
                      <React.Fragment key={_in_i}>
                        <div className="grid grid-cols-[30px_90px_minmax(0,1fr)_auto_auto] gap-[8px] items-center p-[8px_0] border-t border-t-[#DEDBD2] text-[13px]">
                          <span className="text-[#5B616B]">
                            {"#"}{_in?.no}
                          </span>
                          <span>
                            {_in?.dueS}
                          </span>
                          <span className="font-medium">
                            {_in?.amountF}
                          </span>
                          <span className="text-[11px] font-semibold p-[2px_8px] rounded-[6px] whitespace-nowrap" style={css(`${_in?.tone ?? ''}`)}>
                            {_in?.status}
                          </span>
                          {_in?.canPay ? (
                            <>
                              <button onClick={_in?.pay} className="h-[30px] p-[0_10px]">
                                Record payment
                              </button>
                            </>
                          ) : null}
                        </div>
                      </React.Fragment>
                    ))}
                  </>
                ) : null}
                {V.dt?.claims ? (
                  <>
                    {(V.d?.claims || []).map((_cl, _cl_i) => (
                      <React.Fragment key={_cl_i}>
                        <div className="grid grid-cols-[90px_minmax(0,1fr)_auto] gap-[8px] items-center p-[8px_0] border-t border-t-[#DEDBD2] text-[13px]">
                          <span className="font-mono">
                            {_cl?.ref}
                          </span>
                          <span>
                            {_cl?.desc}
                            <span className="block text-[#5B616B]">
                              {_cl?.amount}{" \u00b7 "}{_cl?.status}
                            </span>
                          </span>
                          <A href="ClaimDetail.dc.html" className="text-[13px]">
                            Open
                          </A>
                        </div>
                      </React.Fragment>
                    ))}
                    {V.d?.noClaims ? (
                      <>
                        <div className="text-[13px] text-[#5B616B]">
                          No claims on this policy.
                        </div>
                      </>
                    ) : null}
                    <A href="ClaimDetail.dc.html" className="text-[13px] font-semibold">
                      Register a claim on this policy
                    </A>
                  </>
                ) : null}
                {V.dt?.endo ? (
                  <>
                    <div className="grid grid-cols-[140px_140px] gap-[8px]">
                      <select value={V.endoF?.type ?? ''} onChange={V.eon?.type} aria-label="Endorsement type">
                        <option>
                          Addition
                        </option>
                        <option>
                          Deletion
                        </option>
                        <option>
                          Change
                        </option>
                        <option>
                          Extension
                        </option>
                        <option>
                          Cancellation
                        </option>
                      </select>
                      <input type="date" value={V.endoF?.date ?? ''} onChange={V.eon?.date} aria-label="Effective date" />
                    </div>
                    <div className="grid grid-cols-[minmax(0,1fr)_140px] gap-[8px]">
                      <input value={V.endoF?.desc ?? ''} onChange={V.eon?.desc} placeholder="What changes and why" aria-label="Description" />
                      <input type="number" value={V.endoF?.adj ?? ''} onChange={V.eon?.adj} placeholder="Premium change" aria-label="Premium change" />
                    </div>
                    <button onClick={V.addEndo} className="self-start">
                      Send endorsement request
                    </button>
                    {(V.d?.endorsements || []).map((_en, _en_i) => (
                      <React.Fragment key={_en_i}>
                        <div className="grid grid-cols-[50px_minmax(0,1fr)_auto_auto] gap-[8px] items-center p-[8px_0] border-t border-t-[#DEDBD2] text-[13px]">
                          <span className="font-mono">
                            {_en?.no}
                          </span>
                          <span>
                            {_en?.type}{": "}{_en?.desc}
                            <span className="block text-[#5B616B]">
                              {_en?.dateS}{" \u00b7 "}{_en?.adjF}
                            </span>
                          </span>
                          <span className="text-[11px] font-semibold p-[2px_8px] rounded-[6px] whitespace-nowrap" style={css(`${_en?.tone ?? ''}`)}>
                            {_en?.status}
                          </span>
                          {_en?.canAdvance ? (
                            <>
                              <button onClick={_en?.advance} className="h-[30px] p-[0_10px]">
                                {_en?.nextLabel}
                              </button>
                            </>
                          ) : null}
                        </div>
                      </React.Fragment>
                    ))}
                    <h3 className="m-[6px_0_0] text-[14px] font-semibold">
                      Certificates
                    </h3>
                    {(V.d?.certs || []).map((_ce, _ce_i) => (
                      <React.Fragment key={_ce_i}>
                        <div className="grid grid-cols-[minmax(0,1fr)_auto_auto] gap-[8px] items-center p-[8px_0] border-t border-t-[#DEDBD2] text-[13px]">
                          <span>
                            <span className="font-mono">
                              {_ce?.no}
                            </span>
                            {" \u00b7 "}{_ce?.item}
                          </span>
                          <span className="text-[11px] font-semibold p-[2px_8px] rounded-[6px] whitespace-nowrap" style={css(`${_ce?.tone ?? ''}`)}>
                            {_ce?.status}
                          </span>
                          {_ce?.canAdvance ? (
                            <>
                              <button onClick={_ce?.advance} className="h-[30px] p-[0_10px]">
                                {_ce?.nextLabel}
                              </button>
                            </>
                          ) : null}
                        </div>
                      </React.Fragment>
                    ))}
                  </>
                ) : null}
                {V.dt?.hist ? (
                  <>
                    <div className="grid grid-cols-[minmax(0,1fr)_auto] gap-[8px]">
                      <select value={V.docType ?? ''} onChange={V.setDocType} aria-label="Document type">
                        <option>
                          Policy schedule
                        </option>
                        <option>
                          Wording
                        </option>
                        <option>
                          Endorsement
                        </option>
                        <option>
                          Invoice
                        </option>
                      </select>
                      <button onClick={V.upload}>
                        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                          <path d="M12 16V4M7 9l5-5 5 5M4 20h16" />
                        </svg>
                        Upload
                      </button>
                    </div>
                    {(V.d?.history || []).map((_h, _h_i) => (
                      <React.Fragment key={_h_i}>
                        <div className="p-[8px_0] border-t border-t-[#DEDBD2] text-[13px]">
                          {_h?.what}
                          <div className="text-[12px] text-[#5B616B]">
                            {_h?.who}{" \u00b7 "}{_h?.when}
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
              <div role="dialog" aria-label="New policy" className="w-[720px] bg-[#FFFFFF] rounded-[16px] p-[24px] flex flex-col gap-[14px]">
                <div className="flex justify-between items-center">
                  <div>
                    <h2 className="m-0 text-[20px] font-semibold">
                      New policy
                    </h2>
                    <div className="text-[13px] text-[#5B616B]">
                      Without an insurer policy number the policy is saved as Pending.
                    </div>
                  </div>
                  <button onClick={V.closeNew} aria-label="Close" className="w-[36px] p-0 justify-center">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M6 6l12 12M18 6L6 18" />
                    </svg>
                  </button>
                </div>
                <div className="grid grid-cols-[repeat(3,minmax(0,1fr))] gap-[12px]">
                  <label>
                    Client
                    <select value={V.nf?.client ?? ''} onChange={V.nfon?.client}>
                      <option>
                        City Hotels Group
                      </option>
                      <option>
                        Rwanda Transport Ltd
                      </option>
                      <option>
                        Kigali Estates Ltd
                      </option>
                      <option>
                        Green Farm Ltd
                      </option>
                      <option>
                        Prime Retail Ltd
                      </option>
                      <option>
                        Sunrise School
                      </option>
                      <option>
                        Akagera Resort
                      </option>
                      <option>
                        Vision Hospitals Ltd
                      </option>
                    </select>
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
                      <option>
                        Personal accident
                      </option>
                    </select>
                  </label>
                  <label>
                    <span>
                      Product
                    </span>
                    <input type="text" value={V.nf?.product ?? ''} onChange={V.nfon?.product} placeholder="e.g. Group medical" style={css(`${V.nfe?.product ?? ''}`)} />
                  </label>
                  <label>
                    Insurer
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
                      <option>
                        MUA
                      </option>
                    </select>
                  </label>
                  <label>
                    <span>
                      Insurer policy number
                    </span>
                    <input type="text" value={V.nf?.num ?? ''} onChange={V.nfon?.num} placeholder="Optional" style={css(`${V.nfe?.num ?? ''}`)} />
                  </label>
                  <label>
                    <span>
                      {"Annual premium (RWF) "}
                      <span className="text-[#A8261B]">
                        *
                      </span>
                    </span>
                    <input type="number" value={V.nf?.premium ?? ''} onChange={V.nfon?.premium} placeholder="" style={css(`${V.nfe?.premium ?? ''}`)} />
                  </label>
                  <label>
                    <span>
                      {"Inception "}
                      <span className="text-[#A8261B]">
                        *
                      </span>
                    </span>
                    <input type="date" value={V.nf?.start ?? ''} onChange={V.nfon?.start} placeholder="" style={css(`${V.nfe?.start ?? ''}`)} />
                  </label>
                  <label>
                    <span>
                      {"Expiry "}
                      <span className="text-[#A8261B]">
                        *
                      </span>
                    </span>
                    <input type="date" value={V.nf?.end ?? ''} onChange={V.nfon?.end} placeholder="" style={css(`${V.nfe?.end ?? ''}`)} />
                  </label>
                  <label>
                    <span>
                      Commission rate (%)
                    </span>
                    <input type="number" value={V.nf?.rate ?? ''} onChange={V.nfon?.rate} placeholder="" style={css(`${V.nfe?.rate ?? ''}`)} />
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
                  <label>
                    Payment plan
                    <select value={V.nf?.plan ?? ''} onChange={V.nfon?.plan}>
                      <option>
                        Annual
                      </option>
                      <option>
                        Semi-annual
                      </option>
                      <option>
                        Quarterly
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
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <circle cx="12" cy="12" r="9" />
                      <path d="M8 12l3 3 5-6" />
                    </svg>
                    Save policy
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
