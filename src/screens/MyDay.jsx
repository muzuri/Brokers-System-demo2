import React from 'react';
import { DCLogic, A, css } from '../lib/dc.jsx';
import Sidebar from '../components/Sidebar.jsx';
import Topbar from '../components/Topbar.jsx';
import Toast from '../components/Toast.jsx';

// Generated from the BrokerDesk design mockup (Main.dc.html). Logic below is the screen's state and actions;
// view() is the markup. Replace the in-memory sample data with API calls when wiring a backend.
export default class MyDay extends DCLogic {
  static screenKey = 'myday';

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
    const T = (id, area, title, record, client, due, priority, status, owner, amount, notes) => ({ id, area, title, record, client, due, time: '', priority, status, owner, amount: amount || 0, notes: notes || '', created: '2026-09-' + String(Math.max(1, Number(due.slice(8)) - 6)).padStart(2, '0'), createdBy: 'System', log: [], checklist: [], doneToday: false });
    const K = 'Kevin Rumanyika', M = 'Marie Uwase', J = 'Jean Bosco Niyonzima', JK = 'Jane Kariuki', EH = 'Eric Habimana';
    const tasks = [
      T(1, 'Renewals', 'Get client decision on fire policy, expires in 6 days', 'REN-1042', 'Musanze Agro Ltd', '2026-09-22', 'Critical', 'open', K, 74.9e6, 'Renewal escalated to the manager. Client has three quotes.'),
      T(2, 'Renewals', 'Motor fleet renewal: send terms, expires in 14 days', 'REN-1047', 'Rwanda Transport Ltd', '2026-09-28', 'High', 'open', K, 96e6),
      T(3, 'Renewals', 'Property renewal review, expires in 30 days', 'REN-1051', 'Kigali Estates Ltd', '2026-10-15', 'Moderate', 'open', K, 62.8e6),
      T(4, 'Pipeline', 'Follow up client on the group medical proposal', 'OPP-401', 'City Hotels Group', '2026-09-24', 'High', 'open', K, 120e6, 'Grace asked for maternity cover options.'),
      T(5, 'Pipeline', 'Send revised terms', 'OPP-502', 'Akagera Resort', '2026-09-23', 'High', 'open', K, 40e6),
      T(6, 'Pipeline', 'Get building valuations from client', 'OPP-201', 'Kigali Estates Ltd', '2026-09-23', 'Moderate', 'open', K, 75e6),
      T(7, 'Quotations', 'Chase Radiant for outstanding property quote', 'QR-0991', 'Musanze Agro Ltd', '2026-09-21', 'High', 'waiting', K, 40e6),
      T(8, 'Quotations', 'Compare quotations and prepare recommendation', 'QR-0987', 'Prime Retail Ltd', '2026-09-24', 'High', 'open', K, 55e6),
      T(9, 'Quotations', 'Send RFQ to insurers', 'QR-0995', 'Sunrise School', '2026-09-26', 'Moderate', 'open', K, 18e6),
      T(10, 'Claims', 'Escalate motor claim, no update for 9 days', 'CLM-0412', 'Rwanda Transport Ltd', '2026-09-24', 'Critical', 'open', K, 18.5e6),
      T(11, 'Claims', 'Chase documents from client', 'CLM-0431', 'Musanze Agro Ltd', '2026-09-21', 'High', 'open', JK, 240e6),
      T(12, 'Claims', 'Inpatient claim: insurer approval pending', 'CLM-0418', 'City Hotels Group', '2026-09-24', 'Moderate', 'waiting', K, 3.2e6),
      T(13, 'Premiums', 'Collect premium instalment 2 of 4', 'POL-2026-003', 'Akagera Resort', '2026-09-20', 'High', 'open', K, 4.2e6),
      T(14, 'Premiums', 'Annual premium payment reminder', 'POL-2026-006', 'Green Farm Ltd', '2026-09-26', 'Moderate', 'open', K, 12e6),
      T(15, 'Premiums', 'Renewal premium invoice', 'POL-2026-009', 'Kibagabaga Medical Centre', '2026-09-30', 'Low', 'open', M, 90e6),
      T(16, 'Tenders', 'Submit final tender documents', 'TND-2026-014', 'Kigali Water Utility', '2026-09-26', 'Critical', 'open', K, 640e6),
      T(17, 'Tenders', 'Motor cover tender: awaiting client approval', 'TND-2026-016', 'Gasabo District', '2026-09-28', 'Moderate', 'waiting', M, 310e6),
      T(18, 'Client service', 'Client complaint follow-up', 'CMP-41', 'City Hotels Group', '2026-09-24', 'High', 'open', K),
      T(19, 'Client service', 'Endorsement request: add 3 vehicles', 'POL-2026-002', 'Rwanda Transport Ltd', '2026-09-26', 'Moderate', 'open', EH),
      T(20, 'Client service', 'Issue certificate of insurance', 'POL-2026-008', 'Sunrise School', '2026-09-28', 'Low', 'open', K),
      T(21, 'Compliance', 'KYC documents pending: proof of address', 'CL-00233', 'Prime Retail Ltd', '2026-09-23', 'High', 'open', K),
      T(22, 'Compliance', 'Board resolution required', 'CL-00241', 'East Africa Traders Ltd', '2026-09-28', 'Moderate', 'open', K),
      T(23, 'Compliance', 'Sanctions screening review', 'CL-00270', 'Kigali Estates Ltd', '2026-09-30', 'Moderate', 'open', M),
      T(24, 'Claims', 'Register theft claim', 'CLM-0440', 'Green Farm Ltd', '2026-09-24', 'High', 'open', JK, 6e6),
      T(25, 'Renewals', 'Present renewal options', 'REN-1039', 'Karibu Hotels Ltd', '2026-09-22', 'High', 'open', M, 85e6),
      T(26, 'Pipeline', 'Client to confirm cover limits', 'OPP-402', 'Global Logistics Rwanda', '2026-09-19', 'High', 'waiting', M, 80e6),
      T(27, 'Pipeline', 'Negotiate deductible with Britam', 'OPP-501', 'Horizon Energy Ltd', '2026-09-25', 'High', 'open', J, 70e6),
      T(28, 'Pipeline', 'Collect fleet list and claims history', 'OPP-102', 'Rwanda Transport Ltd', '2026-09-22', 'Moderate', 'open', J, 50e6),
      T(29, 'Claims', 'Review insurer offer', 'CLM-0407', 'Karibu Hotels Ltd', '2026-09-24', 'Critical', 'open', JK, 85e6),
      T(30, 'Premiums', 'Record interim payment received', 'CLM-0412', 'Rwanda Transport Ltd', '2026-09-23', 'Moderate', 'done', K, 5e6),
      T(31, 'Quotations', 'Send quote request to MUA', 'QR-0990', 'Vision Hospitals Ltd', '2026-09-24', 'Moderate', 'done', M, 108e6),
      T(32, 'Client service', 'Send claim form to client', 'CLM-0441', 'Huye Bakery Ltd', '2026-09-24', 'Low', 'done', JK)
    ];
    tasks[0].checklist = [{ text: 'Share quote comparison', done: true }, { text: 'Call finance director', done: false }, { text: 'Receive signed decision', done: false }];
    tasks[0].log = [{ text: 'Escalated to Aline Mukamana by the system (7 days before expiry)', who: 'System', when: '22 Sep' }];
    tasks[9].checklist = [{ text: 'Call Sanlam claims manager', done: false }, { text: 'Email escalation letter', done: false }];
    tasks[29].doneToday = true; tasks[30].doneToday = true; tasks[31].doneToday = true;
    this.state = { toast: '', scope: 'me', area: 'All', status: 'active', view: 'board', q: '', owner: '', form: null, f: {}, errs: {}, confirmId: null, detailId: null, comment: '', calDay: 0, nextId: 40, tasks: tasks };
  }
  blank() { return { title: '', client: '', area: 'Client service', record: '', owner: 'Kevin Rumanyika', due: '2026-09-24', time: '', priority: 'Moderate', status: 'open', notes: '' }; }
  kind(t) { if (t.status === 'done') return 'done'; if (t.status === 'waiting') return 'waiting'; const n = this.dd(t.due); if (n < 0) return 'overdue'; if (n === 0) return 'today'; return 'upcoming'; }
  renderVals() {
    const s = this.state, accent = this.props.accent ?? '#1F5F8B', ME = 'Kevin Rumanyika';
    const areas = ['Renewals', 'Pipeline', 'Quotations', 'Claims', 'Premiums', 'Tenders', 'Client service', 'Compliance'];
    const hrefs = { Renewals: 'Renewals.dc.html', Pipeline: 'Pipeline.dc.html', Quotations: 'QuoteComparison.dc.html', Claims: 'ClaimDetail.dc.html', Premiums: 'Policies.dc.html', Tenders: 'Tender.dc.html', 'Client service': 'Policies.dc.html', Compliance: 'Onboarding.dc.html' };
    const areaColor = { Renewals: ['#E4F2E8', '#1E6B3A'], Pipeline: ['#E3EDF5', '#174766'], Quotations: ['#EEE8F6', '#5B3F8C'], Claims: ['#FCF0DC', '#8A4B08'], Premiums: ['#E3F1EF', '#1D5E57'], Tenders: ['#FBE9E7', '#A8261B'], 'Client service': ['#E3EDF5', '#174766'], Compliance: ['#ECEAE3', '#5B616B'] };
    const prT = { Critical: 'red', High: 'amber', Moderate: 'blue', Low: 'grey' }, prRank = { Critical: 0, High: 1, Moderate: 2, Low: 3 };
    const mine = s.tasks.filter(t => s.scope !== 'me' || t.owner === ME);
    const q = s.q.trim().toLowerCase();
    const scoped = mine.filter(t => (!s.owner || t.owner === s.owner) && (!q || (t.title + ' ' + t.record + ' ' + t.client).toLowerCase().includes(q)));
    const inArea = t => s.area === 'All' || t.area === s.area;
    const stMatch = (t, k) => k === 'active' ? t.status !== 'done' : this.kind(t) === k;
    const upd = (id, patch) => this.setState({ tasks: this.state.tasks.map(x => x.id === id ? Object.assign({}, x, patch) : x) });
    const sorter = (a, b) => (prRank[a.priority] - prRank[b.priority]) || a.due.localeCompare(b.due);
    const deco = t => { const k = this.kind(t), n = this.dd(t.due);
      const due = k === 'overdue' ? { text: Math.abs(n) + ' day' + (Math.abs(n) > 1 ? 's' : '') + ' late', short: Math.abs(n) + 'd late', tone: 'red' } : k === 'today' ? { text: 'Today' + (t.time ? ' ' + t.time : ''), short: 'Today', tone: 'amber' } : k === 'done' ? { text: 'Completed', short: 'Done', tone: 'green' } : k === 'waiting' ? { text: 'Waiting · ' + this.fmtS(t.due), short: 'Waiting', tone: 'blue' } : { text: this.fmtS(t.due) + (t.time ? ' ' + t.time : ''), short: this.fmtS(t.due), tone: 'grey' };
      return Object.assign({}, t, { dot: 'background:' + ({ overdue: '#A8261B', today: '#8A4B08', waiting: '#174766', done: '#1E6B3A' }[k] || '#9AA0A8'), titleStyle: k === 'done' ? 'text-decoration:line-through;color:#5B616B' : '',
        prTone: this.tone(prT[t.priority]), dueText: due.text, dueShort: due.short, dueTone: this.tone(due.tone), dueStyle: k === 'overdue' ? 'color:#A8261B;font-weight:600' : 'color:#5B616B', done: t.status === 'done',
        doneLabel: t.status === 'done' ? 'Reopen task' : 'Mark complete', doneStyle: t.status === 'done' ? 'background:#E4F2E8;color:#1E6B3A;border-color:#E4F2E8' : 'color:#1E6B3A',
        waitLabel: t.status === 'waiting' ? 'Stop waiting' : 'Waiting on someone', waitStyle: t.status === 'waiting' ? 'background:#E3EDF5;color:#174766;border-color:#E3EDF5' : 'color:#5B616B',
        open: () => this.setState({ detailId: t.id, comment: '' }),
        toggleDone: () => { upd(t.id, { status: t.status === 'done' ? 'open' : 'done', doneToday: t.status !== 'done' }); this.flash(t.status === 'done' ? 'Task reopened' : 'Task completed'); },
        toggleWait: () => { upd(t.id, { status: t.status === 'waiting' ? 'open' : 'waiting' }); this.flash(t.status === 'waiting' ? 'Back on your list' : 'Moved to Waiting for'); },
        edit: () => this.setState({ form: { mode: 'edit', id: t.id }, errs: {}, f: { title: t.title, client: t.client, area: t.area, record: t.record, owner: t.owner, due: t.due, time: t.time, priority: t.priority, status: t.status, notes: t.notes } }),
        del: () => this.setState({ confirmId: t.id }) }); };
    // metrics (always on the scope's tasks, not area-filtered)
    const cnt = k => scoped.filter(t => this.kind(t) === k).length;
    const amt = arr => arr.reduce((a, t) => a + t.amount, 0);
    const ov = scoped.filter(t => this.kind(t) === 'overdue');
    const renRisk = scoped.filter(t => t.area === 'Renewals' && t.status !== 'done' && (t.priority === 'Critical' || t.priority === 'High') && this.dd(t.due) <= 7);
    const pendQ = scoped.filter(t => t.area === 'Quotations' && t.status !== 'done');
    const commRisk = scoped.filter(t => (t.area === 'Premiums' || t.area === 'Renewals') && t.status !== 'done' && this.dd(t.due) <= 0);
    const mDef = [['overdue', 'Overdue tasks', cnt('overdue'), this.rwf(amt(ov)) + ' at risk', 'background:#FBE9E7;color:#A8261B;border-color:#FBE9E7'], ['today', 'Due today', cnt('today'), this.rwf(amt(scoped.filter(t => this.kind(t) === 'today'))) + ' related', 'background:#FCF0DC;color:#8A4B08;border-color:#FCF0DC'],
      ['waiting', 'Waiting on others', cnt('waiting'), 'See Waiting for', 'background:#E3EDF5;color:#174766;border-color:#E3EDF5'], ['upcoming', 'Upcoming (7 days)', scoped.filter(t => this.kind(t) === 'upcoming' && this.dd(t.due) <= 7).length, 'Next 7 days', 'background:#E4F2E8;color:#1E6B3A;border-color:#E4F2E8'],
      ['area:Renewals', 'Renewals at risk', renRisk.length, this.rwf(amt(renRisk)) + ' premium', 'background:#FFFFFF;color:#1B1F24'], ['area:Quotations', 'Pending quotations', pendQ.length, pendQ.filter(t => t.status === 'waiting').length + ' awaiting insurers', 'background:#FFFFFF;color:#1B1F24'], ['area:Premiums', 'Commission at risk', this.rwf(amt(commRisk) * 0.11), 'From unpaid and expiring premium', 'background:#FFFFFF;color:#1B1F24']];
    const metrics = mDef.map(m => ({ label: m[1], value: m[2], sub: m[3], style: m[4] + ((m[0] === s.status && s.area === 'All') || m[0] === 'area:' + s.area ? ';outline:2px solid ' + accent : ''),
      pick: () => m[0].indexOf('area:') === 0 ? this.setState({ area: m[0].slice(5), status: 'active', view: 'list', scope: s.scope === 'team' || s.scope === 'dept' ? 'me' : s.scope }) : this.setState({ status: m[0], area: 'All', view: 'list', scope: s.scope === 'team' || s.scope === 'dept' ? 'me' : s.scope }) }));
    const areaTabs = ['All'].concat(areas).map(a => ({ label: a, count: scoped.filter(t => (a === 'All' || t.area === a) && t.status !== 'done').length, style: this.tabSt(a === s.area, accent), pick: () => this.setState({ area: a }) }));
    const stDefs = [['active', 'All open'], ['overdue', 'Overdue'], ['today', 'Due today'], ['upcoming', 'Upcoming'], ['waiting', 'Waiting'], ['done', 'Completed']];
    const statusTabs = stDefs.map(d => ({ label: d[1], count: scoped.filter(t => inArea(t) && stMatch(t, d[0])).length, style: this.pill(d[0] === s.status, accent), pick: () => this.setState({ status: d[0], view: 'list' }) }));
    const rows = scoped.filter(t => inArea(t) && stMatch(t, s.status)).sort((a, b) => { const ko = { overdue: 0, today: 1, waiting: 2, upcoming: 3, done: 4 }; return ko[this.kind(a)] - ko[this.kind(b)] || sorter(a, b); }).map(deco);
    const sections = (s.area === 'All' ? areas : [s.area]).map(a => { const xs = scoped.filter(t => t.area === a && t.status !== 'done').sort(sorter);
      return { name: a, count: xs.length, overdue: xs.filter(t => this.kind(t) === 'overdue').length, iconStyle: 'background:' + areaColor[a][0] + ';color:' + areaColor[a][1], items: xs.slice(0, 3).map(deco), empty: xs.length === 0, seeAll: () => this.setState({ area: a, view: 'list', status: 'active' }) }; });
    const top = scoped.filter(t => t.status !== 'done' && this.dd(t.due) <= 0).sort(sorter).slice(0, 4).map((t, i) => Object.assign(deco(t), { rank: i + 1 }));
    const calDays = { '-1': ['Wed 23 Sep 2026', [['10:00 – 11:00', 'Team pipeline review', 'Weekly with Aline Mukamana', '#5B3F8C'], ['15:00 – 15:30', 'Call with Britam', 'Motor fleet terms', '#eb6834']]],
      '0': ['Thu 24 Sep 2026', [['09:00 – 10:00', 'Client meeting', 'Rwanda Transport Ltd · renewal discussion', '#1E6B3A'], ['11:00 – 12:00', 'Call with Sanlam', 'City Hotels medical quotation', '#eb6834'], ['14:00 – 15:00', 'Internal review', 'Rwanda Transport motor claim', '#2a78d6'], ['16:00 – 17:00', 'Prepare proposal', 'City Hotels Group', '#5B3F8C']]],
      '1': ['Fri 25 Sep 2026', [['09:30 – 10:30', 'Site visit', 'Horizon Energy, Rubavu', '#1E6B3A']]] };
    const cd = calDays[String(s.calDay)] || ['', []];
    const cal = cd[1].map(e => ({ time: e[0], title: e[1], sub: e[2], color: e[3] }));
    // team / department
    const people = [['Kevin Rumanyika', 'Account executive', 'Sales'], ['Marie Uwase', 'Account executive', 'Sales'], ['Jean Bosco Niyonzima', 'Account executive', 'Sales'], ['Jane Kariuki', 'Claims officer', 'Claims'], ['Eric Habimana', 'Policy administrator', 'Operations']];
    const stat = xs => ({ today: xs.filter(t => this.kind(t) === 'today').length, overdue: xs.filter(t => this.kind(t) === 'overdue').length, waiting: xs.filter(t => t.status === 'waiting').length, critical: xs.filter(t => t.priority === 'Critical' && t.status !== 'done').length, open: xs.filter(t => t.status !== 'done').length, done: xs.filter(t => t.doneToday && t.status === 'done').length });
    const isDept = s.scope === 'dept';
    const groupsT = isDept ? [['Sales team', 'Sales', '3 people'], ['Claims team', 'Claims', '1 person'], ['Operations', 'Operations', '1 person']] : null;
    const teamRows = isDept ? groupsT.map(g => { const names = people.filter(p => p[2] === g[1]).map(p => p[0]); const st = stat(s.tasks.filter(t => names.indexOf(t.owner) >= 0));
        return Object.assign(st, { name: g[0], role: g[2], ini: g[0].slice(0, 2).toUpperCase(), overStyle: st.overdue >= 4 ? 'color:#A8261B;font-weight:600' : '', critStyle: st.critical ? 'color:#A8261B;font-weight:600' : '', viewLabel: 'Open team', view: () => this.setState({ scope: 'team' }) }); })
      : people.map(p => { const st = stat(s.tasks.filter(t => t.owner === p[0]));
        return Object.assign(st, { name: p[0], role: p[1], ini: this.ini(p[0]), overStyle: st.overdue >= 3 ? 'color:#A8261B;font-weight:600' : '', critStyle: st.critical ? 'color:#A8261B;font-weight:600' : '', viewLabel: 'View tasks', view: () => this.setState({ scope: 'all', owner: p[0], view: 'list', status: 'active', area: 'All' }) }); });
    const teamTot = ['today', 'overdue', 'waiting', 'critical', 'open', 'done'].reduce((o, k) => { o[k] = teamRows.reduce((a, r) => a + r[k], 0); return o; }, {});
    const worst = teamRows.slice().sort((a, b) => b.overdue - a.overdue)[0];
    const showTeam = s.scope === 'team' || isDept;
    // detail
    const dRaw = s.tasks.find(t => t.id === s.detailId);
    let dt = {};
    if (dRaw) { const x = deco(dRaw); dt = Object.assign(x, { ref: 'TSK-' + (1000 + dRaw.id), href: hrefs[dRaw.area], dueFull: this.fmtD(dRaw.due) + (dRaw.time ? ' at ' + dRaw.time : ''), amountF: dRaw.amount ? this.rwfF(dRaw.amount) : '—', created: this.fmtS(dRaw.created), statusText: { open: 'Open', waiting: 'Waiting', done: 'Completed' }[dRaw.status], statusTone: this.tone({ open: 'grey', waiting: 'blue', done: 'green' }[dRaw.status]),
      notesShown: dRaw.notes || 'No extra details. Use Edit to add notes.', checkProgress: dRaw.checklist.filter(c => c.done).length + ' of ' + dRaw.checklist.length,
      checklist: dRaw.checklist.map((c, i) => ({ text: c.text, done: c.done, toggle: () => upd(dRaw.id, { checklist: dRaw.checklist.map((y, j) => j === i ? { text: y.text, done: !y.done } : y) }) })),
      log: dRaw.log }); }
    const f = s.f && s.form ? s.f : this.blank();
    const on = {}; Object.keys(this.blank()).forEach(k => on[k] = e => { const nf = Object.assign({}, this.state.f); nf[k] = this.val(e); const er = Object.assign({}, this.state.errs); delete er[k]; this.setState({ f: nf, errs: er, pickedClient: k === 'client' ? false : this.state.pickedClient }); });
    const clients = [['City Hotels Group', 'CL-00301'], ['Rwanda Transport Ltd', 'CL-00302'], ['Kigali Estates Ltd', 'CL-00303'], ['Green Farm Ltd', 'CL-00304'], ['Prime Retail Ltd', 'CL-00305'], ['East Africa Traders Ltd', 'CL-00306'], ['Sunrise School', 'CL-00307'], ['Akagera Resort', 'CL-00308'], ['Musanze Agro Ltd', 'CL-00309'], ['Karibu Hotels Ltd', 'CL-00310'], ['Kibagabaga Medical Centre', 'CL-00311'], ['Horizon Energy Ltd', 'CL-00312']];
    const cq = (f.client || '').trim().toLowerCase();
    const matches = cq && !s.pickedClient ? clients.filter(c => c[0].toLowerCase().includes(cq)).slice(0, 5) : [];
    const exact = clients.some(c => c[0].toLowerCase() === cq);
    const sugg = { show: !!cq && !s.pickedClient && !exact, isNew: matches.length === 0, items: matches.map(c => ({ name: c[0], num: c[1], pick: () => this.setState({ f: Object.assign({}, this.state.f, { client: c[0] }), pickedClient: true }) })) };
    const ct = s.tasks.find(t => t.id === s.confirmId);
    return {
      accent, toast: s.toast, greeting: s.scope === 'team' ? 'My team' : isDept ? 'Department overview' : 'Good morning, Kevin', needToday: cnt('overdue') + cnt('today'),
      scopes: [['me', 'My day'], ['team', 'My team'], ['dept', 'Department']].map(x => ({ label: x[1], style: (x[0] === s.scope || (x[0] === 'team' && s.scope === 'all')) ? 'background:#FFFFFF;color:' + accent + ';font-weight:600' : 'background:transparent;color:#5B616B', pick: () => this.setState({ scope: x[0], owner: '' }) })),
      metrics, areaTabs, statusTabs, views: [['board', 'Board'], ['list', 'List']].map(x => ({ label: x[1], style: x[0] === s.view ? 'background:#FFFFFF;color:' + accent + ';font-weight:600' : 'background:transparent;color:#5B616B', pick: () => this.setState({ view: x[0] }) })),
      ownerChip: { show: !!s.owner, name: s.owner, clear: () => this.setState({ owner: '', scope: 'team' }) },
      q: s.q, setQ: e => this.setState({ q: this.val(e) }),
      showBoard: s.view === 'board' && !showTeam, showList: s.view === 'list' && !showTeam, showTeam, rows, empty: rows.length === 0, sections, top, cal, calEmpty: cal.length === 0, calLabel: cd[0],
      calPrev: () => this.setState({ calDay: Math.max(-1, s.calDay - 1) }), calNext: () => this.setState({ calDay: Math.min(1, s.calDay + 1) }),
      logCall: () => this.setState({ form: { mode: 'new' }, f: Object.assign(this.blank(), { title: 'Log call with ', area: 'Client service', status: 'done' }), errs: {} }),
      teamRows, teamTot, teamTitle: isDept ? 'Department: Sales and operations' : 'My team · Aline Mukamana', teamSub: isDept ? 'Tasks by team. Open a team to see each person.' : 'Workload per person today. Open a person to see their tasks.', teamCol: isDept ? 'Team' : 'Team member',
      teamAlert: worst ? worst.name + ' has the most overdue work (' + worst.overdue + ' tasks). Consider reassigning.' : '',
      newTask: () => this.setState({ form: { mode: 'new' }, f: this.blank(), errs: {}, pickedClient: false }),
      form: s.form ? { open: true, heading: s.form.mode === 'edit' ? 'Edit task' : 'New task', saveLabel: s.form.mode === 'edit' ? 'Save changes' : 'Create task' } : { open: false },
      f, on, sugg, err: { title: s.errs.title || '', due: s.errs.due || '', client: '', record: '', time: '' }, errStyle: { title: s.errs.title ? 'border-color:#A8261B' : '', due: s.errs.due ? 'border-color:#A8261B' : '', client: '', record: '', time: '' },
      closeForm: () => this.setState({ form: null }),
      saveTask: () => { const er = {}; if (!f.title.trim()) er.title = 'Describe the task'; if (!f.due) er.due = 'Pick a due date'; if (Object.keys(er).length) return this.setState({ errs: er });
        const isNewClient = f.client && !clients.some(c => c[0] === f.client);
        if (s.form.mode === 'edit') { upd(s.form.id, { title: f.title, client: f.client || '—', area: f.area, record: f.record || '—', owner: f.owner, due: f.due, time: f.time, priority: f.priority, status: f.status, notes: f.notes }); this.setState({ form: null }); this.flash('Task updated'); }
        else { this.setState({ tasks: this.state.tasks.concat([{ id: s.nextId, title: f.title, client: f.client || '—', area: f.area, record: f.record || '—', owner: f.owner, due: f.due, time: f.time, priority: f.priority, status: f.status, notes: f.notes, amount: 0, created: '2026-09-24', createdBy: ME, log: [{ text: 'Task created', who: ME, when: '24 Sep' }], checklist: [], doneToday: f.status === 'done' }]), nextId: s.nextId + 1, form: null });
          this.flash((isNewClient ? f.client + ' saved as a prospect. ' : '') + (f.owner === ME ? 'Task created' : 'Task created and assigned to ' + f.owner)); } },
      detailOpen: !!dRaw, dt, closeDetail: () => this.setState({ detailId: null }), comment: s.comment, setComment: e => this.setState({ comment: this.val(e) }),
      addComment: () => { if (!s.comment.trim() || !dRaw) return; upd(dRaw.id, { log: [{ text: s.comment, who: ME, when: '24 Sep' }].concat(dRaw.log) }); this.setState({ comment: '' }); },
      reassign: e => { const v = this.val(e); upd(dRaw.id, { owner: v, log: [{ text: 'Reassigned to ' + v, who: ME, when: '24 Sep' }].concat(dRaw.log) }); this.flash('Reassigned to ' + v); },
      confirm: ct ? { open: true, title: ct.title } : { open: false }, cancelDelete: () => this.setState({ confirmId: null }),
      doDelete: () => { this.setState({ tasks: s.tasks.filter(t => t.id !== s.confirmId), confirmId: null, detailId: s.detailId === s.confirmId ? null : s.detailId }); this.flash('Task deleted'); }
    };
  }
  ini(n) { return n.split(' ').map(x => x[0]).slice(0, 2).join(''); }

  view(V) {
    return (
      <>
      <div className="w-full h-screen flex font-sans text-[#1B1F24] bg-[#F4F3EF] overflow-hidden relative">
        <Sidebar active="myday" accent={V.accent} />
        <div className="grow flex flex-col min-w-0">
          <Topbar accent={V.accent} />
          <main className="grow p-[24px_28px] box-border flex flex-col gap-[18px] min-h-0 overflow-auto">
            <div className="flex items-end justify-between gap-[16px]">
              <div className="flex flex-col gap-[4px]">
                <h1 className="m-0 text-[26px] font-semibold tracking-[-0.015em]">
                  {V.greeting}
                </h1>
                <div className="text-[14px] text-[#5B616B]">
                  {"Thursday 24 September 2026 \u00b7 "}{V.needToday}{" items need attention today"}
                </div>
              </div>
              <div className="flex gap-[8px] items-center">
                <div role="tablist" aria-label="Scope" className="flex bg-[#ECEAE3] rounded-[10px] p-[3px] gap-[2px]">
                  {(V.scopes || []).map((_sp, _sp_i) => (
                    <React.Fragment key={_sp_i}>
                      <button role="tab" onClick={_sp?.pick} className="h-[32px] border-0" style={css(`${_sp?.style ?? ''}`)}>
                        {_sp?.label}
                      </button>
                    </React.Fragment>
                  ))}
                </div>
                <button onClick={V.newTask} className="text-[#FFFFFF]" style={css(`background: ${V.accent ?? ''}; border-color: ${V.accent ?? ''}`)}>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M12 5v14M5 12h14" />
                  </svg>
                  New task
                </button>
              </div>
            </div>
            <div className="grid grid-cols-[repeat(7,minmax(0,1fr))] gap-[10px]">
              {(V.metrics || []).map((_mt, _mt_i) => (
                <React.Fragment key={_mt_i}>
                  <button onClick={_mt?.pick} className="h-auto p-[12px_14px] flex-col items-start gap-[2px] rounded-[12px] text-left whitespace-normal font-normal" style={css(`${_mt?.style ?? ''}`)}>
                    <span className="flex justify-between w-full text-[12px] font-semibold">
                      <span>
                        {_mt?.label}
                      </span>
                    </span>
                    <span className="text-[24px] font-semibold">
                      {_mt?.value}
                    </span>
                    <span className="text-[12px] opacity-[0.9]">
                      {_mt?.sub}
                    </span>
                  </button>
                </React.Fragment>
              ))}
            </div>
            <div className="flex items-center gap-[20px] border-b border-b-[#DEDBD2]">
              {(V.areaTabs || []).map((_t, _t_i) => (
                <React.Fragment key={_t_i}>
                  <button role="tab" onClick={_t?.pick} className="h-[40px] p-[0_2px] border-0 rounded-[0] bg-transparent text-[13px] gap-[6px]" style={css(`${_t?.style ?? ''}`)}>
                    {_t?.label}
                    <span className="text-[11px] p-[1px_7px] rounded-[10px] bg-[#ECEAE3] text-[#5B616B]">
                      {_t?.count}
                    </span>
                  </button>
                </React.Fragment>
              ))}
            </div>
            <div className="flex items-center gap-[8px] flex-wrap">
              <div role="group" aria-label="View" className="flex bg-[#ECEAE3] rounded-[10px] p-[3px] gap-[2px]">
                {(V.views || []).map((_vw, _vw_i) => (
                  <React.Fragment key={_vw_i}>
                    <button onClick={_vw?.pick} className="h-[30px] border-0" style={css(`${_vw?.style ?? ''}`)}>
                      {_vw?.label}
                    </button>
                  </React.Fragment>
                ))}
              </div>
              {(V.statusTabs || []).map((_st, _st_i) => (
                <React.Fragment key={_st_i}>
                  <button onClick={_st?.pick} className="h-[30px] rounded-[16px]" style={css(`${_st?.style ?? ''}`)}>
                    {_st?.label}
                    <span className="text-[11px] opacity-[0.8]">
                      {_st?.count}
                    </span>
                  </button>
                </React.Fragment>
              ))}
              {V.ownerChip?.show ? (
                <>
                  <span className="inline-flex items-center gap-[6px] text-[13px] p-[3px_6px_3px_10px] rounded-[16px] bg-[#E3EDF5] text-[#174766]">
                    {"Owner: "}{V.ownerChip?.name}
                    <button onClick={V.ownerChip?.clear} aria-label="Clear owner filter" className="w-[22px] h-[22px] p-0 border-0 bg-transparent justify-center text-[#174766]">
                      <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M6 6l12 12M18 6L6 18" />
                      </svg>
                    </button>
                  </span>
                </>
              ) : null}
              <input type="search" value={V.q ?? ''} onChange={V.setQ} placeholder="Search tasks or clients" aria-label="Search tasks" className="ml-auto w-[220px] h-[34px]" />
            </div>
            {V.showBoard ? (
              <>
                <div className="grid grid-cols-[minmax(0,1fr)_300px] gap-[16px] items-start">
                  <div className="grid grid-cols-[repeat(3,minmax(0,1fr))] gap-[12px]">
                    {(V.sections || []).map((_sec, _sec_i) => (
                      <React.Fragment key={_sec_i}>
                        <div className="bg-[#FFFFFF] border border-[#DEDBD2] rounded-[12px] p-[14px] flex flex-col gap-[8px] min-w-0">
                          <div className="flex items-center gap-[10px]">
                            <span className="w-[32px] h-[32px] rounded-[9px] flex items-center justify-center" style={css(`${_sec?.iconStyle ?? ''}`)}>
                              <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                <rect x="5" y="4" width="14" height="17" rx="2" />
                                <path d="M9 4h6v3H9zM9 12h6M9 16h4" />
                              </svg>
                            </span>
                            <div className="grow">
                              <div className="text-[15px] font-semibold">
                                {_sec?.name}
                              </div>
                              <div className="text-[12px] text-[#5B616B]">
                                {_sec?.count}{" tasks \u00b7 "}{_sec?.overdue}{" overdue"}
                              </div>
                            </div>
                            <button onClick={_sec?.seeAll} className="h-[28px] p-[0_8px] border-0 text-[#1F5F8B]">
                              {"See all "}
                              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                <path d="M9 6l6 6-6 6" />
                              </svg>
                            </button>
                          </div>
                          {(_sec?.items || []).map((_tk, _tk_i) => (
                            <React.Fragment key={_tk_i}>
                              <button onClick={_tk?.open} className="h-auto p-[8px_0_0] border-0 border-t border-t-[#DEDBD2] rounded-[0] bg-transparent grid grid-cols-[8px_minmax(0,1fr)_auto] gap-[8px] items-start text-left font-normal whitespace-normal">
                                <span className="w-[8px] h-[8px] rounded-full mt-[5px]" style={css(`${_tk?.dot ?? ''}`)} />
                                <span className="min-w-0">
                                  <span className="block text-[13px] font-semibold">
                                    {_tk?.client}
                                  </span>
                                  <span className="block text-[12px] text-[#5B616B]">
                                    {_tk?.title}
                                  </span>
                                </span>
                                <span className="flex flex-col items-end gap-[3px]">
                                  <span className="text-[11px] font-semibold p-[2px_8px] rounded-[6px] whitespace-nowrap" style={css(`${_tk?.prTone ?? ''}`)}>
                                    {_tk?.priority}
                                  </span>
                                  <span className="text-[11px]" style={css(`${_tk?.dueStyle ?? ''}`)}>
                                    {_tk?.dueShort}
                                  </span>
                                </span>
                              </button>
                            </React.Fragment>
                          ))}
                          {_sec?.empty ? (
                            <>
                              <div className="text-[13px] text-[#5B616B] pt-[6px] border-t border-t-[#DEDBD2]">
                                Nothing open here.
                              </div>
                            </>
                          ) : null}
                        </div>
                      </React.Fragment>
                    ))}
                  </div>
                  <div className="flex flex-col gap-[12px]">
                    <div className="bg-[#FFFFFF] border border-[#DEDBD2] rounded-[12px] p-[14px] flex flex-col gap-[8px]">
                      <div className="flex items-center gap-[8px]">
                        <span className="text-[#174766]">
                          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                            <rect x="3" y="5" width="18" height="16" rx="2" />
                            <path d="M3 10h18M8 3v4M16 3v4" />
                          </svg>
                        </span>
                        <h2 className="m-0 text-[15px] font-semibold grow">
                          My calendar
                        </h2>
                        <button onClick={V.calPrev} aria-label="Previous day" className="w-[30px] h-[30px] p-0 justify-center">
                          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                            <path d="M15 6l-6 6 6 6" />
                          </svg>
                        </button>
                        <button onClick={V.calNext} aria-label="Next day" className="w-[30px] h-[30px] p-0 justify-center">
                          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                            <path d="M9 6l6 6-6 6" />
                          </svg>
                        </button>
                      </div>
                      <div className="text-[13px] text-[#5B616B]">
                        {V.calLabel}
                      </div>
                      {(V.cal || []).map((_ev, _ev_i) => (
                        <React.Fragment key={_ev_i}>
                          <div className="grid grid-cols-[82px_minmax(0,1fr)] gap-[8px] p-[6px_0_6px_8px] text-[12px]" style={css(`border-left: 3px solid ${_ev?.color ?? ''}`)}>
                            <span className="text-[#5B616B]">
                              {_ev?.time}
                            </span>
                            <span>
                              <span className="block font-semibold text-[13px]">
                                {_ev?.title}
                              </span>
                              {_ev?.sub}
                            </span>
                          </div>
                        </React.Fragment>
                      ))}
                      {V.calEmpty ? (
                        <>
                          <div className="text-[13px] text-[#5B616B]">
                            No meetings.
                          </div>
                        </>
                      ) : null}
                    </div>
                    <div className="bg-[#FFFFFF] border border-[#DEDBD2] rounded-[12px] p-[14px] flex flex-col gap-[8px]">
                      <div className="flex items-center gap-[8px]">
                        <span className="text-[#A8261B]">
                          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                            <circle cx="12" cy="12" r="9" />
                            <circle cx="12" cy="12" r="5" />
                            <circle cx="12" cy="12" r="1" />
                          </svg>
                        </span>
                        <h2 className="m-0 text-[15px] font-semibold">
                          Top priorities for today
                        </h2>
                      </div>
                      {(V.top || []).map((_tp, _tp_i) => (
                        <React.Fragment key={_tp_i}>
                          <button onClick={_tp?.open} className="h-auto p-[6px_0] border-0 border-t border-t-[#DEDBD2] rounded-[0] bg-transparent grid grid-cols-[24px_minmax(0,1fr)_auto] gap-[8px] items-center text-left font-normal whitespace-normal">
                            <span className="w-[22px] h-[22px] rounded-full bg-[#1B1F24] text-[#FFFFFF] text-[11px] font-semibold flex items-center justify-center">
                              {_tp?.rank}
                            </span>
                            <span className="min-w-0">
                              <span className="block text-[13px] font-semibold">
                                {_tp?.title}
                              </span>
                              <span className="block text-[12px] text-[#5B616B]">
                                {_tp?.client}
                              </span>
                            </span>
                            <span className="text-[11px] font-semibold p-[2px_8px] rounded-[6px] whitespace-nowrap" style={css(`${_tp?.dueTone ?? ''}`)}>
                              {_tp?.dueShort}
                            </span>
                          </button>
                        </React.Fragment>
                      ))}
                    </div>
                    <div className="bg-[#FFFFFF] border border-[#DEDBD2] rounded-[12px] p-[14px] flex flex-col gap-[8px]">
                      <div className="flex items-center gap-[8px]">
                        <span className="text-[#8A4B08]">
                          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                            <path d="M13 3L5 13h6l-1 8 8-10h-6z" />
                          </svg>
                        </span>
                        <h2 className="m-0 text-[15px] font-semibold">
                          Quick actions
                        </h2>
                      </div>
                      <div className="grid grid-cols-[repeat(2,minmax(0,1fr))] gap-[8px]">
                        <A href="ClientList.dc.html" className="flex items-center gap-[8px] h-[40px] p-[0_10px] border border-[#DEDBD2] rounded-[8px] text-[#1B1F24] no-underline text-[13px] font-medium">
                          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                            <circle cx="9" cy="8" r="3" />
                            <path d="M3 20c0-3 3-5 6-5s6 2 6 5M16 5a3 3 0 0 1 0 6M18 15c2 .6 3 2.5 3 5" />
                          </svg>
                          Add client
                        </A>
                        <button onClick={V.logCall} className="h-[40px]">
                          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                            <path d="M5 4h4l2 5-3 2a11 11 0 0 0 5 5l2-3 5 2v4a2 2 0 0 1-2 2A17 17 0 0 1 3 6a2 2 0 0 1 2-2" />
                          </svg>
                          Log call
                        </button>
                        <A href="Pipeline.dc.html" className="flex items-center gap-[8px] h-[40px] p-[0_10px] border border-[#DEDBD2] rounded-[8px] text-[#1B1F24] no-underline text-[13px] font-medium">
                          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                            <circle cx="12" cy="12" r="9" />
                            <circle cx="12" cy="12" r="5" />
                            <circle cx="12" cy="12" r="1" />
                          </svg>
                          New lead
                        </A>
                        <A href="ClaimDetail.dc.html" className="flex items-center gap-[8px] h-[40px] p-[0_10px] border border-[#DEDBD2] rounded-[8px] text-[#1B1F24] no-underline text-[13px] font-medium">
                          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                            <path d="M12 3l10 18H2z" />
                            <path d="M12 10v4M12 17v.5" />
                          </svg>
                          Register claim
                        </A>
                      </div>
                    </div>
                  </div>
                </div>
              </>
            ) : null}
            {V.showList ? (
              <>
                <div className="bg-[#FFFFFF] border border-[#DEDBD2] rounded-[12px] overflow-hidden">
                  <div className="grid grid-cols-[10px_minmax(0,1.6fr)_minmax(0,1fr)_96px_130px_120px_206px] gap-[12px] p-[10px_18px] text-[12px] font-medium text-[#5B616B] bg-[#F4F3EF]">
                    <span />
                    <span>
                      Task and record
                    </span>
                    <span>
                      Client
                    </span>
                    <span>
                      Priority
                    </span>
                    <span>
                      Due
                    </span>
                    <span>
                      Owner
                    </span>
                    <span className="text-right">
                      Actions
                    </span>
                  </div>
                  {(V.rows || []).map((_tk, _tk_i) => (
                    <React.Fragment key={_tk_i}>
                      <div className="grid grid-cols-[10px_minmax(0,1.6fr)_minmax(0,1fr)_96px_130px_120px_206px] gap-[12px] items-center p-[10px_18px] border-t border-t-[#DEDBD2]">
                        <span className="w-[10px] h-[10px] rounded-full" style={css(`${_tk?.dot ?? ''}`)} />
                        <button onClick={_tk?.open} className="h-auto p-0 border-0 bg-transparent flex-col items-start gap-[1px] text-left whitespace-normal min-w-0">
                          <span className="text-[14px] font-medium" style={css(`${_tk?.titleStyle ?? ''}`)}>
                            {_tk?.title}
                          </span>
                          <span className="text-[12px] font-normal text-[#5B616B]">
                            {_tk?.area}{" \u00b7 "}{_tk?.record}
                          </span>
                        </button>
                        <span className="text-[13px]">
                          {_tk?.client}
                        </span>
                        <span>
                          <span className="text-[11px] font-semibold p-[2px_8px] rounded-[6px] whitespace-nowrap" style={css(`${_tk?.prTone ?? ''}`)}>
                            {_tk?.priority}
                          </span>
                        </span>
                        <span>
                          <span className="text-[11px] font-semibold p-[2px_8px] rounded-[6px] whitespace-nowrap" style={css(`${_tk?.dueTone ?? ''}`)}>
                            {_tk?.dueText}
                          </span>
                        </span>
                        <span className="text-[13px] text-[#5B616B]">
                          {_tk?.owner}
                        </span>
                        <span className="flex gap-[5px] justify-end">
                          <button onClick={_tk?.open} className="h-[30px] p-[0_10px]">
                            Open
                          </button>
                          <button onClick={_tk?.toggleDone} aria-label={_tk?.doneLabel} title={_tk?.doneLabel} className="w-[30px] h-[30px] p-0 justify-center" style={css(`${_tk?.doneStyle ?? ''}`)}>
                            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                              <path d="M5 12l5 5 9-10" />
                            </svg>
                          </button>
                          <button onClick={_tk?.toggleWait} aria-label={_tk?.waitLabel} title={_tk?.waitLabel} disabled={!!(_tk?.done)} className="w-[30px] h-[30px] p-0 justify-center" style={css(`${_tk?.waitStyle ?? ''}`)}>
                            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                              <circle cx="12" cy="12" r="9" />
                              <path d="M12 7v5l3 2" />
                            </svg>
                          </button>
                          <button onClick={_tk?.edit} aria-label="Edit task" title="Edit" className="w-[30px] h-[30px] p-0 justify-center">
                            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                              <path d="M4 20h4L19 9l-4-4L4 16z" />
                              <path d="M13 7l4 4" />
                            </svg>
                          </button>
                          <button onClick={_tk?.del} aria-label="Delete task" title="Delete" className="w-[30px] h-[30px] p-0 justify-center text-[#A8261B]">
                            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                              <path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13" />
                            </svg>
                          </button>
                        </span>
                      </div>
                    </React.Fragment>
                  ))}
                  {V.empty ? (
                    <>
                      <div className="p-[36px] text-center text-[#5B616B] text-[14px] border-t border-t-[#DEDBD2]">
                        Nothing here. Try another tab, or create a task.
                      </div>
                    </>
                  ) : null}
                </div>
              </>
            ) : null}
            {V.showTeam ? (
              <>
                <div className="bg-[#FFFFFF] border border-[#DEDBD2] rounded-[12px] overflow-hidden">
                  <div className="p-[14px_18px]">
                    <h2 className="m-0 text-[16px] font-semibold">
                      {V.teamTitle}
                    </h2>
                    <div className="text-[13px] text-[#5B616B]">
                      {V.teamSub}
                    </div>
                  </div>
                  <div className="grid grid-cols-[minmax(0,1.4fr)_repeat(6,minmax(0,1fr))_120px] gap-[10px] p-[10px_18px] text-[12px] font-medium text-[#5B616B] bg-[#F4F3EF]">
                    <span>
                      {V.teamCol}
                    </span>
                    <span className="text-right">
                      Due today
                    </span>
                    <span className="text-right">
                      Overdue
                    </span>
                    <span className="text-right">
                      Waiting
                    </span>
                    <span className="text-right">
                      Critical
                    </span>
                    <span className="text-right">
                      Open
                    </span>
                    <span className="text-right">
                      Completed today
                    </span>
                    <span />
                  </div>
                  {(V.teamRows || []).map((_tm, _tm_i) => (
                    <React.Fragment key={_tm_i}>
                      <div className="grid grid-cols-[minmax(0,1.4fr)_repeat(6,minmax(0,1fr))_120px] gap-[10px] items-center p-[11px_18px] border-t border-t-[#DEDBD2] text-[14px]">
                        <span className="flex items-center gap-[10px]">
                          <span className="w-[30px] h-[30px] rounded-full bg-[#E3EDF5] text-[#174766] text-[11px] font-semibold flex items-center justify-center">
                            {_tm?.ini}
                          </span>
                          <span>
                            <span className="block font-semibold">
                              {_tm?.name}
                            </span>
                            <span className="block text-[12px] text-[#5B616B]">
                              {_tm?.role}
                            </span>
                          </span>
                        </span>
                        <span className="text-right">
                          {_tm?.today}
                        </span>
                        <span className="text-right" style={css(`${_tm?.overStyle ?? ''}`)}>
                          {_tm?.overdue}
                        </span>
                        <span className="text-right">
                          {_tm?.waiting}
                        </span>
                        <span className="text-right" style={css(`${_tm?.critStyle ?? ''}`)}>
                          {_tm?.critical}
                        </span>
                        <span className="text-right">
                          {_tm?.open}
                        </span>
                        <span className="text-right text-[#1E6B3A] font-semibold">
                          {_tm?.done}
                        </span>
                        <span className="flex justify-end">
                          <button onClick={_tm?.view} className="h-[30px]">
                            {_tm?.viewLabel}
                          </button>
                        </span>
                      </div>
                    </React.Fragment>
                  ))}
                  <div className="grid grid-cols-[minmax(0,1.4fr)_repeat(6,minmax(0,1fr))_120px] gap-[10px] p-[11px_18px] border-t border-t-[#DEDBD2] text-[14px] font-semibold bg-[#F4F3EF]">
                    <span>
                      Total
                    </span>
                    <span className="text-right">
                      {V.teamTot?.today}
                    </span>
                    <span className="text-right">
                      {V.teamTot?.overdue}
                    </span>
                    <span className="text-right">
                      {V.teamTot?.waiting}
                    </span>
                    <span className="text-right">
                      {V.teamTot?.critical}
                    </span>
                    <span className="text-right">
                      {V.teamTot?.open}
                    </span>
                    <span className="text-right">
                      {V.teamTot?.done}
                    </span>
                    <span />
                  </div>
                </div>
                <div className="flex items-center gap-[10px] p-[12px_16px] rounded-[10px] bg-[#FCF0DC] text-[#8A4B08] text-[13px]">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M12 3l10 18H2z" />
                    <path d="M12 10v4M12 17v.5" />
                  </svg>
                  <span className="grow">
                    {V.teamAlert}
                  </span>
                </div>
              </>
            ) : null}
          </main>
        </div>
        {V.detailOpen ? (
          <>
            <div className="absolute top-[64px] right-[0] bottom-[0] w-[460px] bg-[#FFFFFF] border-l border-l-[#DEDBD2] shadow-[-12px_0_32px_rgba(27,31,36,0.10)] flex flex-col z-[15] overflow-auto">
              <div className="p-[20px_22px] flex flex-col gap-[14px]">
                <div className="flex items-center gap-[8px]">
                  <span className="text-[11px] font-semibold p-[2px_8px] rounded-[6px] whitespace-nowrap" style={css(`${V.dt?.prTone ?? ''}`)}>
                    {V.dt?.priority}
                  </span>
                  <span className="text-[11px] font-semibold p-[2px_8px] rounded-[6px] whitespace-nowrap" style={css(`${V.dt?.dueTone ?? ''}`)}>
                    {V.dt?.dueText}
                  </span>
                  <span className="text-[11px] font-semibold p-[2px_8px] rounded-[6px] whitespace-nowrap" style={css(`${V.dt?.statusTone ?? ''}`)}>
                    {V.dt?.statusText}
                  </span>
                  <button onClick={V.closeDetail} aria-label="Close" className="ml-auto w-[34px] h-[34px] p-0 justify-center">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M6 6l12 12M18 6L6 18" />
                    </svg>
                  </button>
                </div>
                <div>
                  <div className="text-[12px] text-[#5B616B]">
                    {V.dt?.area}{" task \u00b7 "}{V.dt?.ref}
                  </div>
                  <h2 className="m-[2px_0_0] text-[20px] font-semibold">
                    {V.dt?.title}
                  </h2>
                </div>
                <div className="grid grid-cols-[repeat(2,minmax(0,1fr))] gap-y-[10px] gap-x-[16px] text-[13px]">
                  <div>
                    <div className="text-[12px] text-[#5B616B]">
                      Client
                    </div>
                    <A href="Client360.dc.html" className="font-semibold">
                      {V.dt?.client}
                    </A>
                  </div>
                  <div>
                    <div className="text-[12px] text-[#5B616B]">
                      Related record
                    </div>
                    <A href={V.dt?.href} className="font-semibold">
                      {V.dt?.record}{" "}
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M9 6l6 6-6 6" />
                      </svg>
                    </A>
                  </div>
                  <div>
                    <div className="text-[12px] text-[#5B616B]">
                      Due
                    </div>
                    {V.dt?.dueFull}
                  </div>
                  <div>
                    <div className="text-[12px] text-[#5B616B]">
                      Value at stake
                    </div>
                    {V.dt?.amountF}
                  </div>
                  <div>
                    <div className="text-[12px] text-[#5B616B]">
                      Assigned to
                    </div>
                    <select value={V.dt?.owner ?? ''} onChange={V.reassign} aria-label="Assigned to" className="h-[32px] text-[13px]">
                      <option>
                        Kevin Rumanyika
                      </option>
                      <option>
                        Marie Uwase
                      </option>
                      <option>
                        Jean Bosco Niyonzima
                      </option>
                      <option>
                        Jane Kariuki
                      </option>
                      <option>
                        Eric Habimana
                      </option>
                    </select>
                  </div>
                  <div>
                    <div className="text-[12px] text-[#5B616B]">
                      Created
                    </div>
                    {V.dt?.created}{" by "}{V.dt?.createdBy}
                  </div>
                </div>
                <div className="bg-[#F4F3EF] rounded-[10px] p-[12px_14px] text-[13px] leading-[1.5]">
                  <div className="text-[12px] font-semibold text-[#5B616B] mb-[4px]">
                    Details
                  </div>
                  {V.dt?.notesShown}
                </div>
                <div>
                  <div className="text-[13px] font-semibold mb-[6px]">
                    {"Checklist \u00b7 "}{V.dt?.checkProgress}
                  </div>
                  {(V.dt?.checklist || []).map((_ck, _ck_i) => (
                    <React.Fragment key={_ck_i}>
                      <label className="flex-row items-center gap-[10px] text-[#1B1F24] text-[13px] p-[6px_0] border-t border-t-[#DEDBD2]">
                        <input type="checkbox" checked={!!(_ck?.done)} onChange={_ck?.toggle} />
                        {_ck?.text}
                      </label>
                    </React.Fragment>
                  ))}
                </div>
                <div className="flex gap-[8px] flex-wrap">
                  <button onClick={V.dt?.toggleDone} className="text-[#FFFFFF]" style={css(`background: ${V.accent ?? ''}; border-color: ${V.accent ?? ''}`)}>
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M5 12l5 5 9-10" />
                    </svg>
                    {V.dt?.doneLabel}
                  </button>
                  <button onClick={V.dt?.toggleWait} disabled={!!(V.dt?.done)}>
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <circle cx="12" cy="12" r="9" />
                      <path d="M12 7v5l3 2" />
                    </svg>
                    {V.dt?.waitLabel}
                  </button>
                  <button onClick={V.dt?.edit}>
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M4 20h4L19 9l-4-4L4 16z" />
                      <path d="M13 7l4 4" />
                    </svg>
                    Edit
                  </button>
                  <button onClick={V.dt?.del} className="text-[#A8261B]">
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13" />
                    </svg>
                    Delete
                  </button>
                </div>
                <div>
                  <div className="text-[13px] font-semibold mb-[6px]">
                    Activity and comments
                  </div>
                  <div className="flex gap-[8px]">
                    <input value={V.comment ?? ''} onChange={V.setComment} placeholder="Add a comment or log what you did" aria-label="Comment" className="grow" />
                    <button onClick={V.addComment}>
                      Add
                    </button>
                  </div>
                  {(V.dt?.log || []).map((_lg, _lg_i) => (
                    <React.Fragment key={_lg_i}>
                      <div className="p-[8px_0] border-t border-t-[#DEDBD2] text-[13px] mt-[6px]">
                        {_lg?.text}
                        <div className="text-[12px] text-[#5B616B]">
                          {_lg?.who}{" \u00b7 "}{_lg?.when}
                        </div>
                      </div>
                    </React.Fragment>
                  ))}
                </div>
              </div>
            </div>
          </>
        ) : null}
        {V.form?.open ? (
          <>
            <div className="absolute inset-0 bg-[rgba(27,31,36,0.45)] flex items-center justify-center z-[25]">
              <div role="dialog" aria-label="Task" className="w-[660px] bg-[#FFFFFF] rounded-[16px] p-[24px] flex flex-col gap-[14px]">
                <div className="flex justify-between items-center">
                  <h2 className="m-0 text-[20px] font-semibold">
                    {V.form?.heading}
                  </h2>
                  <button onClick={V.closeForm} aria-label="Close" className="w-[36px] p-0 justify-center">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M6 6l12 12M18 6L6 18" />
                    </svg>
                  </button>
                </div>
                <label>
                  <span>
                    {"What needs doing? "}
                    <span className="text-[#A8261B]">
                      *
                    </span>
                  </span>
                  <input type="text" value={V.f?.title ?? ''} onChange={V.on?.title} placeholder="e.g. Call client about renewal terms" style={css(`${V.errStyle?.title ?? ''}`)} />
                  {V.err?.title ? (
                    <>
                      <span className="text-[12px] text-[#A8261B]">
                        {V.err?.title}
                      </span>
                    </>
                  ) : null}
                </label>
                <div className="grid grid-cols-[repeat(2,minmax(0,1fr))] gap-[14px]">
                  <div className="flex flex-col gap-[5px] relative">
                    <label htmlFor="clientInput">
                      Client name
                    </label>
                    <input id="clientInput" value={V.f?.client ?? ''} onChange={V.on?.client} placeholder="Type a client name" autoComplete="off" />
                    {V.sugg?.show ? (
                      <>
                        <div className="absolute top-[64px] left-[0] right-[0] bg-[#FFFFFF] border border-[#DEDBD2] rounded-[8px] shadow-[0_8px_20px_rgba(0,0,0,0.12)] z-[5] overflow-hidden">
                          {(V.sugg?.items || []).map((_sg, _sg_i) => (
                            <React.Fragment key={_sg_i}>
                              <button onClick={_sg?.pick} className="w-full border-0 rounded-[0] justify-start font-normal">
                                {_sg?.name}
                                <span className="ml-auto text-[12px] text-[#5B616B]">
                                  {_sg?.num}
                                </span>
                              </button>
                            </React.Fragment>
                          ))}
                          {V.sugg?.isNew ? (
                            <>
                              <div className="p-[8px_12px] text-[12px] text-[#5B616B] border-t border-t-[#DEDBD2]">
                                {"\""}{V.f?.client}{"\" is not a client yet. It will be saved as a prospect."}
                              </div>
                            </>
                          ) : null}
                        </div>
                      </>
                    ) : null}
                  </div>
                  <label>
                    Area
                    <select value={V.f?.area ?? ''} onChange={V.on?.area}>
                      <option>
                        Renewals
                      </option>
                      <option>
                        Pipeline
                      </option>
                      <option>
                        Quotations
                      </option>
                      <option>
                        Claims
                      </option>
                      <option>
                        Premiums
                      </option>
                      <option>
                        Tenders
                      </option>
                      <option>
                        Client service
                      </option>
                      <option>
                        Compliance
                      </option>
                    </select>
                  </label>
                  <label>
                    <span>
                      Related record
                    </span>
                    <input type="text" value={V.f?.record ?? ''} onChange={V.on?.record} placeholder="e.g. CLM-0412" style={css(`${V.errStyle?.record ?? ''}`)} />
                    {V.err?.record ? (
                      <>
                        <span className="text-[12px] text-[#A8261B]">
                          {V.err?.record}
                        </span>
                      </>
                    ) : null}
                  </label>
                  <label>
                    Assigned to
                    <select value={V.f?.owner ?? ''} onChange={V.on?.owner}>
                      <option>
                        Kevin Rumanyika
                      </option>
                      <option>
                        Marie Uwase
                      </option>
                      <option>
                        Jean Bosco Niyonzima
                      </option>
                      <option>
                        Jane Kariuki
                      </option>
                      <option>
                        Eric Habimana
                      </option>
                    </select>
                  </label>
                  <label>
                    <span>
                      {"Due date "}
                      <span className="text-[#A8261B]">
                        *
                      </span>
                    </span>
                    <input type="date" value={V.f?.due ?? ''} onChange={V.on?.due} placeholder="" style={css(`${V.errStyle?.due ?? ''}`)} />
                    {V.err?.due ? (
                      <>
                        <span className="text-[12px] text-[#A8261B]">
                          {V.err?.due}
                        </span>
                      </>
                    ) : null}
                  </label>
                  <label>
                    <span>
                      Time (optional)
                    </span>
                    <input type="time" value={V.f?.time ?? ''} onChange={V.on?.time} placeholder="" style={css(`${V.errStyle?.time ?? ''}`)} />
                    {V.err?.time ? (
                      <>
                        <span className="text-[12px] text-[#A8261B]">
                          {V.err?.time}
                        </span>
                      </>
                    ) : null}
                  </label>
                  <label>
                    Priority
                    <select value={V.f?.priority ?? ''} onChange={V.on?.priority}>
                      <option>
                        Critical
                      </option>
                      <option>
                        High
                      </option>
                      <option>
                        Moderate
                      </option>
                      <option>
                        Low
                      </option>
                    </select>
                  </label>
                  <label>
                    Status
                    <select value={V.f?.status ?? ''} onChange={V.on?.status}>
                      <option value="open">
                        Open
                      </option>
                      <option value="waiting">
                        Waiting on someone
                      </option>
                      <option value="done">
                        Completed
                      </option>
                    </select>
                  </label>
                </div>
                <label>
                  Notes
                  <textarea rows="3" value={V.f?.notes ?? ''} onChange={V.on?.notes} />
                </label>
                <div className="flex justify-end gap-[8px]">
                  <button onClick={V.closeForm}>
                    Cancel
                  </button>
                  <button onClick={V.saveTask} className="text-[#FFFFFF]" style={css(`background: ${V.accent ?? ''}; border-color: ${V.accent ?? ''}`)}>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <circle cx="12" cy="12" r="9" />
                      <path d="M8 12l3 3 5-6" />
                    </svg>
                    {V.form?.saveLabel}
                  </button>
                </div>
              </div>
            </div>
          </>
        ) : null}
        {V.confirm?.open ? (
          <>
            <div className="absolute inset-0 bg-[rgba(27,31,36,0.45)] flex items-center justify-center z-[26]">
              <div role="alertdialog" aria-label="Delete task" className="w-[440px] bg-[#FFFFFF] rounded-[16px] p-[24px] flex flex-col gap-[14px]">
                <h2 className="m-0 text-[20px] font-semibold">
                  Delete this task?
                </h2>
                <div className="text-[14px] text-[#5B616B] leading-[1.5]">
                  {"\""}{V.confirm?.title}{"\" will be removed. The deletion is kept in the audit trail."}
                </div>
                <div className="flex justify-end gap-[8px]">
                  <button onClick={V.cancelDelete}>
                    Keep task
                  </button>
                  <button onClick={V.doDelete} className="bg-[#A8261B] text-[#FFFFFF] border-[#A8261B]">
                    Delete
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
