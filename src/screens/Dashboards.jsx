import React from 'react';
import { DCLogic, A, css } from '../lib/dc.jsx';
import Sidebar from '../components/Sidebar.jsx';
import Topbar from '../components/Topbar.jsx';
import Toast from '../components/Toast.jsx';

// Generated from the BrokerDesk design mockup (Dashboard.dc.html). Logic below is the screen's state and actions;
// view() is the markup. Replace the in-memory sample data with API calls when wiring a backend.
export default class Dashboards extends DCLogic {
  static screenKey = 'dashboards';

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

  constructor(props) { super(props); this.state = { toast: '', role: 'ceo', period: 'm', branch: 'All branches', ttab: 'overdue', mtab: 'overdue', done: {} }; }
  renderVals() {
    const s = this.state, accent = this.props.accent ?? '#1F5F8B';
    const F = { m: 1, q: 2.9, y: 8.4 }[s.period], pl = { m: 'vs Aug 2026', q: 'vs Q2 2026', y: 'vs 2025 YTD' }[s.period];
    const B = { 'All branches': 1, 'Kigali head office': 0.72, 'Musanze': 0.15, 'Rubavu': 0.13 }[s.branch];
    const M = v => this.rwf(v * F * B);
    const up = 'color:#1E6B3A', dn = 'color:#A8261B';
    const K = (label, val, sub, subStyle, extra) => Object.assign({ label, val, sub, subStyle: subStyle || 'color:#5B616B', valStyle: '', hasBar: false, bar: '' }, extra || {});
    const pal = ['#2a78d6', '#eb6834', '#1baf7a', '#eda100', '#e87ba4', '#008300', '#6250d6', '#9AA0A8'];
    const don = (items) => { const tot = items.reduce((a, x) => a + x[1], 0); let acc = 0; const stops = items.map((x, i) => { const a0 = acc / tot * 360; acc += x[1]; const a1 = acc / tot * 360; return (x[2] || pal[i]) + ' ' + a0.toFixed(1) + 'deg ' + a1.toFixed(1) + 'deg'; });
      return { bg: 'background:conic-gradient(' + stops.join(', ') + ')', items: items.map((x, i) => ({ l: x[0], v: x[3] || x[1], c: x[2] || pal[i] })) }; };
    const fun = (rows, max) => rows.map((r, i) => ({ name: r[0], n: Math.round(r[1] * (r[3] ? 1 : F) * B), v: this.rwf(r[2] * F * B), color: ['#2a78d6', '#3f8ee0', '#1baf7a', '#eda100', '#eb6834'][i], bar: 'width:' + Math.round(100 - i * 14) + '%', tip: r[0] + ': ' + this.rwf(r[2] * F * B) }));
    const brs = (rows, max) => rows.map(r => ({ l: r[0], a: 'height:' + Math.round(r[1] / max * 115) + 'px', b: 'height:' + Math.round(r[2] / max * 115) + 'px', av: r[1], bv: r[2], tip: r[0] + ': ' + r[1] + 'M / ' + r[2] + 'M' }));
    const ag = (rows, tot) => rows.map((r, i) => ({ l: r[0], v: this.rwf(tot * r[1] / 100 * B), pct: r[1] + '%', bar: 'width:' + r[1] + '%;background:' + ['#1baf7a', '#eda100', '#eb6834', '#e34948'][i] }));
    const at = (t, sub, n, sev, href) => ({ t, s: sub, n, href, tone: sev === 'high' ? 'background:#FBE9E7;color:#A8261B' : 'background:#FCF0DC;color:#8A4B08', iconStyle: sev === 'high' ? 'background:#FBE9E7;color:#A8261B' : 'background:#FCF0DC;color:#8A4B08' });
    const tn = { Overdue: 'red', High: 'red', Medium: 'amber', Low: 'green', 'Due in 5 days': 'amber', 'Due in 8 days': 'amber', 'Due in 12 days': 'blue', 'Due in 15 days': 'blue', 'In assessment': 'blue', 'Awaiting insurer': 'amber', 'Documents req.': 'amber', 'In progress': 'blue', 'Quoted': 'blue', 'Awaiting insurer ': 'amber', 'Client review': 'violet', 'Not started': 'grey', 'Open': 'red', 'Settled': 'green' };
    // CEO
    const ceoK = [K('Premium placed', M(480e6), '↑ 12% ' + pl, up), K('Commission earned', M(57.6e6), '↑ 15% ' + pl, up), K('Commission received', M(46.7e6), '81% of earned'), K('Operating profit', M(25.2e6), '↑ 18% ' + pl, up),
      K('Business retention', '88%', 'vs 82% last year', up), K('Target achievement', '86%', M(480e6) + ' of ' + M(558e6), 'color:#5B616B', { hasBar: true, bar: 'width:86%' }), K('Active clients', String(Math.round(1248 * B)).replace(/\B(?=(\d{3})+(?!\d))/g, ','), '↑ 6% ' + pl, up), K('Policies in force', String(Math.round(3862 * B)).replace(/\B(?=(\d{3})+(?!\d))/g, ','), '↑ 8% ' + pl, up)];
    const trend = brs([['Apr', 380, 44], ['May', 410, 49], ['Jun', 455, 53], ['Jul', 430, 51], ['Aug', 428, 50], ['Sep', 480, 58]], 480);
    const ceoFunnel = fun([['Leads', 29, 320e6], ['Qualified', 18, 210e6], ['Quoted', 14, 150e6], ['Proposal', 10, 110e6], ['Negotiation', 9, 60e6]]);
    const mix = don([['Medical', 28, null, '28%'], ['Motor', 20, null, '20%'], ['Property', 15, null, '15%'], ['Liability', 12, null, '12%'], ['Engineering', 8, null, '8%'], ['Marine', 7, null, '7%'], ['Others', 10, '#9AA0A8', '10%']]);
    const seg = don([['Corporate', 60, null, '60%'], ['SME', 25, null, '25%'], ['Individual', 10, null, '10%'], ['Government', 5, null, '5%']]);
    const ren = don([['0–30 days', 24, '#e34948'], ['31–60 days', 31, '#eda100'], ['61–90 days', 28, '#2a78d6'], ['Over 90 days', 19, '#1baf7a']]);
    const clm = don([['Open', 12, '#e34948'], ['In progress', 14, '#2a78d6'], ['Awaiting insurer', 6, '#eda100'], ['Resolved', 4, '#1baf7a']]);
    const pAging = ag([['Current', 60], ['1–30 days', 20], ['31–60 days', 12], ['61+ days', 8]], 720e6), cAging = ag([['Current', 70], ['1–30 days', 20], ['31–60 days', 7], ['61+ days', 3]], 90e6);
    const topI = [['Sanlam', 26], ['Britam', 20], ['Old Mutual', 15], ['Radiant', 10], ['Prime Insurance', 9]].map((x, i) => ({ i: i + 1, n: x[0], v: M(480e6 * x[1] / 100), p: x[1] + '%', bar: 'width:' + x[1] * 2 + 'px' }));
    const topC = [['City Hotels Group', 18], ['Vision Hospitals Ltd', 13], ['Kigali Water Utility', 7], ['Rwanda Transport Ltd', 6], ['Musanze Agro Ltd', 5]].map((x, i) => ({ i: i + 1, n: x[0], v: M(480e6 * x[1] / 100), p: x[1] + '%', bar: 'width:' + x[1] * 2 + 'px' }));
    const tSnap = [['Published', 6, 320e6, '#2a78d6'], ['In preparation', 8, 210e6, '#eda100'], ['Submitted', 4, 150e6, '#6250d6'], ['Under evaluation', 3, 120e6, '#eb6834'], ['Won', 5, 280e6, '#1baf7a']].map(x => ({ n: x[0], k: x[1], v: this.rwf(x[2] * B), c: x[3] }));
    const teamPerf = [['Corporate team', 120, 98], ['SME team', 60, 52], ['Retail team', 40, 35], ['Bancassurance', 30, 26], ['New business', 25, 18]].map(x => { const p = Math.round(x[2] / x[1] * 100); return { n: x[0], t: M(x[1] * 1e6), a: M(x[2] * 1e6), p: p + '%', bar: 'width:' + p + '%;background:' + (p >= 90 ? '#1baf7a' : p >= 80 ? '#eda100' : '#e34948') }; });
    const ceoAttn = [at('Renewals at risk', '22 policies expiring within 30 days (' + this.rwf(280e6 * B) + ')', 22, 'high', 'Renewals.dc.html'), at('Overdue commission payments', this.rwf(27e6 * B) + ' past due from 6 insurers', 'High', 'high', 'Commission.dc.html'), at('Claims with no activity 7+ days', '8 claims need follow-up', 8, 'med', 'ClaimDetail.dc.html'), at('Pending KYC documents', '5 clients with incomplete KYC', 5, 'med', 'Onboarding.dc.html'), at('Tender deadlines this month', '4 tenders need management approval', 4, 'med', 'Tender.dc.html')];
    const recent = [['24 Sep 10:24', 'Large corporate quotation', 'City Hotels Group, medical (RWF 120M)', 'Kevin Rumanyika'], ['24 Sep 09:05', 'Policy bound', 'Rwanda Transport Ltd, motor fleet', 'Eric Habimana'], ['23 Sep 16:40', 'Claim updated', 'CLM-0431, documents received', 'Jane Kariuki'], ['23 Sep 15:12', 'Commission received', 'RWF 18M from Sanlam', 'Diane Ingabire'], ['23 Sep 11:30', 'Tender submitted', 'National Health Fund, property', 'Jean Bosco Niyonzima']].map(x => ({ w: x[0], a: x[1], d: x[2], o: x[3] }));
    // Manager
    const mgrK = [K('Team premium placed', M(72e6 * 10), '↑ 12% ' + pl, up), K('Team commission earned', M(9.4e6 * 10), '↑ 8% ' + pl, up), K('Target achievement', '92%', 'vs 100% target', 'color:#5B616B', { hasBar: true, bar: 'width:92%' }), K('Renewals due (team)', '102', '↑ 18% vs last month', dn), K('Open claims (team)', '36', '↓ 10% vs last month', up), K('Client requests overdue', '24', '↑ 33% vs last month', dn, { valStyle: 'color:#A8261B' })];
    const teamBars = brs([['Kevin R.', 180, 150], ['Marie U.', 145, 160], ['Jean Bosco N.', 120, 120], ['Grace M.', 98, 110], ['David N.', 85, 100]], 180);
    const mgrFunnel = fun([['Leads', 320, 320e6, 1], ['Quoted', 210, 260e6, 1], ['Proposal', 145, 240e6, 1], ['Negotiation', 85, 180e6, 1], ['Won (pending)', 60, 200e6, 1]]);
    const targets = [['Kevin Rumanyika', 1200, 980], ['Marie Uwase', 1000, 950], ['Jean Bosco Niyonzima', 800, 760], ['Grace Mutesi', 700, 620], ['David Ntwari', 600, 580], ['Team total', 4300, 3890]].map((x, i) => { const p = Math.round(x[2] / x[1] * 100); return { n: x[0], ns: i === 5 ? 'font-weight:600' : '', t: x[1], a: x[2], p: p + '%', bar: 'width:' + p + '%;background:' + (p >= 90 ? '#1baf7a' : '#eda100') }; });
    const renDue = [['Musanze Agro Ltd', 'POL-2026-004', '30 Sep', 75, 'Jean Bosco N.', 'Due in 5 days'], ['Rwanda Transport Ltd', 'POL-2026-002', '8 Oct', 96, 'Jean Bosco N.', 'Due in 8 days'], ['ABC Logistics Ltd', 'POL-2026-030', '10 Oct', 63, 'Kevin R.', 'Due in 12 days'], ['Borkum Hotels Rwanda', 'POL-2026-032', '12 Oct', 41, 'Marie U.', 'Due in 15 days']].map(x => ({ c: x[0], p: x[1], e: x[2], v: 'RWF ' + x[3] + 'M', b: x[4], s: x[5], tone: this.tone(tn[x[5]]) }));
    const teamClaims = [['CLM-0431', 'Musanze Agro Ltd', 'Property', 'Jane Kariuki', 'Documents req.'], ['CLM-0402', 'Rwanda Transport Ltd', 'Motor', 'Kevin R.', 'In assessment'], ['CLM-0418', 'Kigali Estates Ltd', 'Property', 'Alex Mugisha', 'Awaiting insurer'], ['CLM-0399', 'Kigali City Council', 'Liability', 'Alex Mugisha', 'Awaiting insurer'], ['CLM-0387', 'BNR Staff Housing', 'Property', 'Alex Mugisha', 'In progress']].map(x => ({ r: x[0], c: x[1], k: x[2], h: x[3], s: x[4], tone: this.tone(tn[x[4]]) }));
    const tt = { overdue: [['Follow up on renewal terms', 'Musanze Agro Ltd', 'Jean Bosco Niyonzima', '22 Sep', 'High'], ['Send quotation to client', 'Prime Retail Ltd', 'Kevin Rumanyika', '23 Sep', 'High'], ['Chase insurer for claim update', 'Kigali City Council', 'Alex Mugisha', '21 Sep', 'Medium'], ['Prepare renewal presentation', 'Karibu Hotels Ltd', 'Marie Uwase', '22 Sep', 'Medium']],
      today: [['Follow up client on proposal', 'City Hotels Group', 'Kevin Rumanyika', 'Today', 'High'], ['Review insurer offer', 'Karibu Hotels Ltd', 'Jane Kariuki', 'Today', 'High'], ['Register theft claim', 'Green Farm Ltd', 'Jane Kariuki', 'Today', 'Medium']],
      up: [['Negotiate deductible with Britam', 'Horizon Energy Ltd', 'Jean Bosco Niyonzima', '25 Sep', 'High'], ['Submit final tender documents', 'Kigali Water Utility', 'Kevin Rumanyika', '26 Sep', 'High'], ['Issue certificate', 'Sunrise School', 'Kevin Rumanyika', '28 Sep', 'Low']] };
    const teamTasks = tt[s.ttab].map(x => ({ t: x[0], c: x[1], a: x[2], d: x[3], ds: s.ttab === 'overdue' ? 'color:#A8261B;font-weight:600' : '', p: x[4], tone: this.tone(tn[x[4]]) }));
    const taskTabs = [['overdue', 'Overdue (24)'], ['today', 'Due today (12)'], ['up', 'Upcoming (28)']].map(x => ({ label: x[1], style: this.tabSt(x[0] === s.ttab, accent), pick: () => this.setState({ ttab: x[0] }) }));
    const mgrAttn = [at('Overdue client requests', '24 requests past their due date: respond or reassign', 24, 'high', 'Main.dc.html'), at('Stalled opportunities', '8 opportunities with no activity for 14+ days', 8, 'med', 'Pipeline.dc.html'), at('Claims awaiting manager review', '6 claims need escalation or approval', 6, 'high', 'ClaimDetail.dc.html'), at('Team target at risk', '2 brokers below 80% of YTD target', 2, 'med', 'Dashboard.dc.html')];
    // AE
    const aeK = [K('My premium placed', M(72e6), '↑ 18% ' + pl, up), K('My commission earned', M(8.6e6), '↑ 12% ' + pl, up), K('Target achievement', '86%', M(72e6) + ' of ' + M(84e6), 'color:#5B616B', { hasBar: true, bar: 'width:86%' }), K('Active opportunities', '18', '↑ 6 ' + pl, up), K('Renewals due (90 days)', '24', '↑ 8 vs previous 90 days', dn)];
    const aeFunnel = fun([['Enquiry', 21, 120e6, 1], ['Quotation sent', 14, 95e6, 1], ['Negotiation', 8, 60e6, 1], ['Binding', 5, 40e6, 1], ['Won (not incepted)', 3, 25e6, 1]]);
    const myRen = don([['0–30 days', 8, '#e34948'], ['31–60 days', 10, '#2a78d6'], ['61–90 days', 6, '#1baf7a']]);
    const myPerf = brs([['Premium placed', 120, 98], ['Commission earned', 14, 11.6]], 120);
    const myQuotes = [['Kigali Heights Ltd', 'Property (all risks)', 12.5, 'Quoted', '5 Sep', 1], ['Rwanda Logistics Ltd', 'Motor fleet', 8.75, 'Awaiting insurer', '8 Sep', 1], ['Green Farm Ltd', 'Public liability', 6.2, 'In progress', '28 Sep', 0], ['Vision Hospitals Ltd', 'Medical malpractice', 15.8, 'Client review', '30 Sep', 0], ['East Africa Traders', 'Goods in transit', 4.95, 'Not started', '2 Oct', 0]].map(x => ({ c: x[0], k: x[1], v: 'RWF ' + x[2] + 'M', s: x[3], tone: this.tone(tn[x[3]]), d: x[4], ds: x[5] ? 'color:#A8261B;font-weight:600' : '' }));
    const myClaims = [['CLM-0402', 'Rwanda Transport Ltd', 'Motor', 'In assessment', '2 Sep'], ['CLM-0418A', 'City Hotels Group', 'Medical', 'Awaiting insurer', '10 Sep'], ['CLM-0388', 'Green Farm Ltd', 'Liability', 'Documents req.', '20 Aug'], ['CLM-0379', 'Rwanda Medical Centre', 'Property', 'Settled', '12 Jul']].map(x => ({ r: x[0], c: x[1], k: x[2], s: x[3], tone: this.tone(tn[x[3]]), d: x[4] }));
    const today = [['09:00', 'Client meeting', 'Rwanda Transport Ltd, renewal discussion', '#1baf7a'], ['11:00', 'Insurer call', 'Sanlam, City Hotels medical quotation', '#2a78d6'], ['14:00', 'Internal review', 'Rwanda Transport motor claim', '#eda100'], ['16:00', 'Follow up', 'City Hotels Group proposal', '#6250d6']].map(x => ({ t: x[0], a: x[1], d: x[2], c: x[3] }));
    const mt = { overdue: [['Escalate motor claim, no update 9 days', '22 Sep'], ['Send revised terms to Akagera Resort', '23 Sep'], ['Collect premium instalment, Akagera Resort', '20 Sep']], today: [['Follow up City Hotels on proposal', 'Today'], ['Compare quotations for Prime Retail', 'Today']], up: [['Submit tender documents, Kigali Water Utility', '26 Sep'], ['Issue certificate, Sunrise School', '28 Sep']] };
    const myTasks = mt[s.mtab].map((x, i) => { const key = s.mtab + i, d = !!s.done[key]; return { t: x[0], d: x[1], done: d, style: d ? 'text-decoration:line-through;color:#5B616B' : '', ds: s.mtab === 'overdue' ? 'color:#A8261B' : 'color:#5B616B', toggle: () => { this.setState({ done: Object.assign({}, this.state.done, { [key]: !d }) }); if (!d) this.flash('Task completed'); } }; });
    const myTaskTabs = [['overdue', 'Overdue (3)', 'background:#FBE9E7;color:#A8261B;border-color:#FBE9E7'], ['today', 'Due today (2)', 'background:#FCF0DC;color:#8A4B08;border-color:#FCF0DC'], ['up', 'Upcoming (2)', 'background:#F4F3EF']].map(x => ({ label: x[1], style: x[2] + (x[0] === s.mtab ? ';outline:2px solid ' + accent : ''), pick: () => this.setState({ mtab: x[0] }) }));
    const aeAttn = [at('Overdue tasks', 'Follow-up needed on 4 tasks', 4, 'high', 'Main.dc.html'), at('Renewals due (next 30 days)', '8 client renewals need action', 8, 'med', 'Renewals.dc.html'), at('Claims with no activity', '3 claims with no activity in 7+ days', 3, 'high', 'ClaimDetail.dc.html'), at('Insurer response pending', '5 quotations waiting on insurers', 5, 'med', 'QuoteComparison.dc.html'), at('Tender review required', '2 tenders need your review', 2, 'high', 'Tender.dc.html')];
    const T = { ceo: ['Executive dashboard', 'Strategic view of the whole brokerage · Patrick Nkurunziza, Managing Director'], mgr: ['Management dashboard', 'Team performance, operational control and accountability · Aline Mukamana, Sales manager'], ae: ['My dashboard', 'Your performance and daily priorities · Kevin Rumanyika, Account executive'] }[s.role];
    return {
      accent, toast: s.toast, title: T[0], subtitle: T[1], is: { ceo: s.role === 'ceo', mgr: s.role === 'mgr', ae: s.role === 'ae' },
      roles: [['ceo', 'CEO / MD'], ['mgr', 'Team manager'], ['ae', 'Account executive']].map(x => ({ label: x[1], style: x[0] === s.role ? 'background:#FFFFFF;color:' + accent + ';font-weight:600' : 'background:transparent;color:#5B616B', pick: () => this.setState({ role: x[0] }) })),
      period: s.period, setPeriod: e => this.setState({ period: this.val(e) }), branch: s.branch, setBranch: e => this.setState({ branch: this.val(e) }), exportDash: () => this.flash(T[0] + ' exported as PDF'),
      ceoK, trend, ceoFunnel, pipeTotal: M(850e6 / F * F), premShort: M(480e6), mix, seg, ren, clm, pAging, cAging, premRecv: this.rwf(720e6 * B), commRecv: this.rwf(90e6 * B), topIns: topI, topCli: topC, tSnap, teamPerf, ceoAttn, recent,
      mgrK, teamBars, mgrFunnel, teamPipe: this.rwf(1.2e9 * B), targets, renDue, teamClaims, teamTasks, taskTabs, mgrAttn,
      aeK, aeFunnel, myPipe: this.rwf(340e6 * B), myRen, myPerf, myQuotes, myClaims, today, myTasks, myTaskTabs, aeAttn
    };
  }

  view(V) {
    return (
      <>
      <div className="w-full h-screen flex font-sans text-[#1B1F24] bg-[#F4F3EF] overflow-hidden relative">
        <Sidebar active="dashboard" accent={V.accent} />
        <div className="grow flex flex-col min-w-0">
          <Topbar accent={V.accent} />
          <main className="grow p-[24px_28px] box-border flex flex-col gap-[18px] min-h-0 overflow-auto">
            <div className="flex items-end justify-between gap-[16px]">
              <div className="flex flex-col gap-[4px]">
                <h1 className="m-0 text-[26px] font-semibold tracking-[-0.015em]">
                  {V.title}
                </h1>
                <div className="text-[14px] text-[#5B616B]">
                  {V.subtitle}
                </div>
              </div>
              <div className="flex gap-[8px] items-center">
                <div role="tablist" aria-label="Dashboard" className="flex bg-[#ECEAE3] rounded-[10px] p-[3px] gap-[2px]">
                  {(V.roles || []).map((_rl, _rl_i) => (
                    <React.Fragment key={_rl_i}>
                      <button role="tab" onClick={_rl?.pick} className="h-[32px] border-0" style={css(`${_rl?.style ?? ''}`)}>
                        {_rl?.label}
                      </button>
                    </React.Fragment>
                  ))}
                </div>
                <select value={V.period ?? ''} onChange={V.setPeriod} aria-label="Period" className="h-[36px]">
                  <option value="m">
                    September 2026
                  </option>
                  <option value="q">
                    Q3 2026
                  </option>
                  <option value="y">
                    Year to date
                  </option>
                </select>
                <select value={V.branch ?? ''} onChange={V.setBranch} aria-label="Branch or team" className="h-[36px]">
                  <option>
                    All branches
                  </option>
                  <option>
                    Kigali head office
                  </option>
                  <option>
                    Musanze
                  </option>
                  <option>
                    Rubavu
                  </option>
                </select>
                <button onClick={V.exportDash}>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M12 4v12M7 11l5 5 5-5M4 20h16" />
                  </svg>
                  Export
                </button>
              </div>
            </div>
            {V.is?.ceo ? (
              <>
                <div className="grid grid-cols-[repeat(8,minmax(0,1fr))] gap-[10px]">
                  {(V.ceoK || []).map((_kp, _kp_i) => (
                    <React.Fragment key={_kp_i}>
                      <div className="bg-[#FFFFFF] border border-[#DEDBD2] rounded-[12px] p-[12px_14px] flex flex-col gap-[2px] min-w-0">
                        <span className="text-[12px] font-medium text-[#5B616B]">
                          {_kp?.label}
                        </span>
                        <span className="text-[20px] font-semibold tracking-[-0.01em] whitespace-nowrap" style={css(`${_kp?.valStyle ?? ''}`)}>
                          {_kp?.val}
                        </span>
                        <span className="text-[12px]" style={css(`${_kp?.subStyle ?? ''}`)}>
                          {_kp?.sub}
                        </span>
                        {_kp?.hasBar ? (
                          <>
                            <span className="h-[5px] bg-[#ECEAE3] rounded-[3px] block mt-[3px]">
                              <span className="block h-[5px] rounded-[3px] bg-[#1baf7a]" style={css(`${_kp?.bar ?? ''}`)} />
                            </span>
                          </>
                        ) : null}
                      </div>
                    </React.Fragment>
                  ))}
                </div>
                <div className="grid grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)_minmax(0,1fr)_minmax(0,1fr)] gap-[12px]">
                  <div className="bg-[#FFFFFF] border border-[#DEDBD2] rounded-[12px] p-[14px_16px] flex flex-col gap-[8px] min-w-0">
                    <div className="flex justify-between items-center">
                      <h2 className="m-0 text-[15px] font-semibold">
                        Premium and commission trend
                      </h2>
                    </div>
                    <div className="flex gap-[14px] text-[12px] text-[#5B616B]">
                      <span className="flex items-center gap-[5px]">
                        <span className="w-[10px] h-[10px] rounded-[2px] bg-[#2a78d6]" />
                        Premium placed
                      </span>
                      <span className="flex items-center gap-[5px]">
                        <span className="w-[10px] h-[10px] rounded-[2px] bg-[#1baf7a]" />
                        Commission earned
                      </span>
                      <span className="ml-auto">
                        RWF M
                      </span>
                    </div>
                    <div className="flex items-end gap-[10px] h-[150px] border-b border-b-[#DEDBD2]">
                      {(V.trend || []).map((_br, _br_i) => (
                        <React.Fragment key={_br_i}>
                          <div title={_br?.tip} className="grow basis-0 h-full flex items-end justify-center gap-[3px]">
                            <span className="flex flex-col items-center gap-[2px]">
                              <span className="text-[10px] font-semibold">
                                {_br?.av}
                              </span>
                              <span className="w-[18px] rounded-[4px_4px_0_0] bg-[#2a78d6]" style={css(`${_br?.a ?? ''}`)} />
                            </span>
                            <span className="flex flex-col items-center gap-[2px]">
                              <span className="text-[10px] text-[#5B616B]">
                                {_br?.bv}
                              </span>
                              <span className="w-[18px] rounded-[4px_4px_0_0] bg-[#1baf7a]" style={css(`${_br?.b ?? ''}`)} />
                            </span>
                          </div>
                        </React.Fragment>
                      ))}
                    </div>
                    <div className="flex gap-[10px]">
                      {(V.trend || []).map((_br, _br_i) => (
                        <React.Fragment key={_br_i}>
                          <span className="grow basis-0 text-center text-[11px] text-[#5B616B]">
                            {_br?.l}
                          </span>
                        </React.Fragment>
                      ))}
                    </div>
                  </div>
                  <div className="bg-[#FFFFFF] border border-[#DEDBD2] rounded-[12px] p-[14px_16px] flex flex-col gap-[8px] min-w-0">
                    <div className="flex justify-between items-center">
                      <h2 className="m-0 text-[15px] font-semibold">
                        Sales pipeline
                      </h2>
                      <A href="Pipeline.dc.html" className="text-[12px] font-medium">
                        View all
                      </A>
                    </div>
                    <div className="text-[13px]">
                      {"Total pipeline "}
                      <b>
                        {V.pipeTotal}
                      </b>
                    </div>
                    {(V.ceoFunnel || []).map((_fn, _fn_i) => (
                      <React.Fragment key={_fn_i}>
                        <div title={_fn?.tip} className="grid grid-cols-[minmax(0,1fr)_150px] gap-[10px] items-center">
                          <span className="flex justify-center">
                            <span className="h-[22px] rounded-[4px]" style={css(`background: ${_fn?.color ?? ''}; ${_fn?.bar ?? ''}`)} />
                          </span>
                          <span className="text-[12px]">
                            <b>
                              {_fn?.n}
                            </b>
                            {" "}{_fn?.name}{" "}
                            <span className="text-[#5B616B]">
                              {_fn?.v}
                            </span>
                          </span>
                        </div>
                      </React.Fragment>
                    ))}
                  </div>
                  <div className="bg-[#FFFFFF] border border-[#DEDBD2] rounded-[12px] p-[14px_16px] flex flex-col gap-[8px] min-w-0">
                    <div className="flex justify-between items-center">
                      <h2 className="m-0 text-[15px] font-semibold">
                        Business mix (premium)
                      </h2>
                    </div>
                    <div className="flex flex-wrap gap-y-[12px] gap-x-[14px] items-center">
                      <div className="w-[112px] h-[112px] rounded-full shrink-0 relative" style={css(`${V.mix?.bg ?? ''}`)}>
                        <div className="absolute inset-[18px] rounded-full bg-[#FFFFFF] flex flex-col items-center justify-center">
                          <span className="text-[14px] font-semibold whitespace-nowrap">
                            {V.premShort}
                          </span>
                          <span className="text-[11px] text-[#5B616B]">
                            placed
                          </span>
                        </div>
                      </div>
                      <div className="grow min-w-[150px] flex flex-col gap-[5px]">
                        {(V.mix?.items || []).map((_di, _di_i) => (
                          <React.Fragment key={_di_i}>
                            <div className="grid grid-cols-[12px_minmax(0,1fr)_auto] gap-[8px] items-center text-[12px]">
                              <span className="w-[10px] h-[10px] rounded-[2px]" style={css(`background: ${_di?.c ?? ''}`)} />
                              <span>
                                {_di?.l}
                              </span>
                              <span className="font-semibold">
                                {_di?.v}
                              </span>
                            </div>
                          </React.Fragment>
                        ))}
                      </div>
                    </div>
                  </div>
                  <div className="bg-[#FFFFFF] border border-[#DEDBD2] rounded-[12px] p-[14px_16px] flex flex-col gap-[8px] min-w-0">
                    <div className="flex justify-between items-center">
                      <h2 className="m-0 text-[15px] font-semibold">
                        Client segments
                      </h2>
                    </div>
                    <div className="flex flex-wrap gap-y-[12px] gap-x-[14px] items-center">
                      <div className="w-[112px] h-[112px] rounded-full shrink-0 relative" style={css(`${V.seg?.bg ?? ''}`)}>
                        <div className="absolute inset-[18px] rounded-full bg-[#FFFFFF] flex flex-col items-center justify-center">
                          <span className="text-[14px] font-semibold whitespace-nowrap">
                            1,248
                          </span>
                          <span className="text-[11px] text-[#5B616B]">
                            clients
                          </span>
                        </div>
                      </div>
                      <div className="grow min-w-[150px] flex flex-col gap-[5px]">
                        {(V.seg?.items || []).map((_di, _di_i) => (
                          <React.Fragment key={_di_i}>
                            <div className="grid grid-cols-[12px_minmax(0,1fr)_auto] gap-[8px] items-center text-[12px]">
                              <span className="w-[10px] h-[10px] rounded-[2px]" style={css(`background: ${_di?.c ?? ''}`)} />
                              <span>
                                {_di?.l}
                              </span>
                              <span className="font-semibold">
                                {_di?.v}
                              </span>
                            </div>
                          </React.Fragment>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
                <div className="grid grid-cols-[repeat(4,minmax(0,1fr))] gap-[12px]">
                  <div className="bg-[#FFFFFF] border border-[#DEDBD2] rounded-[12px] p-[14px_16px] flex flex-col gap-[8px] min-w-0">
                    <div className="flex justify-between items-center">
                      <h2 className="m-0 text-[15px] font-semibold">
                        Renewals summary
                      </h2>
                      <A href="Renewals.dc.html" className="text-[12px] font-medium">
                        View all
                      </A>
                    </div>
                    <div className="flex flex-wrap gap-y-[12px] gap-x-[14px] items-center">
                      <div className="w-[112px] h-[112px] rounded-full shrink-0 relative" style={css(`${V.ren?.bg ?? ''}`)}>
                        <div className="absolute inset-[18px] rounded-full bg-[#FFFFFF] flex flex-col items-center justify-center">
                          <span className="text-[14px] font-semibold whitespace-nowrap">
                            102
                          </span>
                          <span className="text-[11px] text-[#5B616B]">
                            renewals
                          </span>
                        </div>
                      </div>
                      <div className="grow min-w-[150px] flex flex-col gap-[5px]">
                        {(V.ren?.items || []).map((_di, _di_i) => (
                          <React.Fragment key={_di_i}>
                            <div className="grid grid-cols-[12px_minmax(0,1fr)_auto] gap-[8px] items-center text-[12px]">
                              <span className="w-[10px] h-[10px] rounded-[2px]" style={css(`background: ${_di?.c ?? ''}`)} />
                              <span>
                                {_di?.l}
                              </span>
                              <span className="font-semibold">
                                {_di?.v}
                              </span>
                            </div>
                          </React.Fragment>
                        ))}
                      </div>
                    </div>
                  </div>
                  <div className="bg-[#FFFFFF] border border-[#DEDBD2] rounded-[12px] p-[14px_16px] flex flex-col gap-[8px] min-w-0">
                    <div className="flex justify-between items-center">
                      <h2 className="m-0 text-[15px] font-semibold">
                        Premium receivables aging
                      </h2>
                    </div>
                    <div className="text-[13px]">
                      {"Total "}
                      <b>
                        {V.premRecv}
                      </b>
                    </div>
                    {(V.pAging || []).map((_hb, _hb_i) => (
                      <React.Fragment key={_hb_i}>
                        <div className="grid grid-cols-[74px_minmax(0,1fr)_34px_78px] gap-[8px] items-center text-[12px]">
                          <span>
                            {_hb?.l}
                          </span>
                          <span className="h-[12px] bg-[#ECEAE3] rounded-[3px] block">
                            <span className="block h-[12px] rounded-[3px]" style={css(`${_hb?.bar ?? ''}`)} />
                          </span>
                          <span className="text-right">
                            {_hb?.pct}
                          </span>
                          <span className="text-right font-semibold whitespace-nowrap">
                            {_hb?.v}
                          </span>
                        </div>
                      </React.Fragment>
                    ))}
                  </div>
                  <div className="bg-[#FFFFFF] border border-[#DEDBD2] rounded-[12px] p-[14px_16px] flex flex-col gap-[8px] min-w-0">
                    <div className="flex justify-between items-center">
                      <h2 className="m-0 text-[15px] font-semibold">
                        Commission receivables aging
                      </h2>
                      <A href="Commission.dc.html" className="text-[12px] font-medium">
                        Commission
                      </A>
                    </div>
                    <div className="text-[13px]">
                      {"Total "}
                      <b>
                        {V.commRecv}
                      </b>
                    </div>
                    {(V.cAging || []).map((_hb, _hb_i) => (
                      <React.Fragment key={_hb_i}>
                        <div className="grid grid-cols-[74px_minmax(0,1fr)_34px_78px] gap-[8px] items-center text-[12px]">
                          <span>
                            {_hb?.l}
                          </span>
                          <span className="h-[12px] bg-[#ECEAE3] rounded-[3px] block">
                            <span className="block h-[12px] rounded-[3px]" style={css(`${_hb?.bar ?? ''}`)} />
                          </span>
                          <span className="text-right">
                            {_hb?.pct}
                          </span>
                          <span className="text-right font-semibold whitespace-nowrap">
                            {_hb?.v}
                          </span>
                        </div>
                      </React.Fragment>
                    ))}
                  </div>
                  <div className="bg-[#FFFFFF] border border-[#DEDBD2] rounded-[12px] p-[14px_16px] flex flex-col gap-[8px] min-w-0">
                    <div className="flex justify-between items-center">
                      <h2 className="m-0 text-[15px] font-semibold">
                        Claims overview
                      </h2>
                      <A href="ClaimDetail.dc.html" className="text-[12px] font-medium">
                        View all
                      </A>
                    </div>
                    <div className="flex flex-wrap gap-y-[12px] gap-x-[14px] items-center">
                      <div className="w-[112px] h-[112px] rounded-full shrink-0 relative" style={css(`${V.clm?.bg ?? ''}`)}>
                        <div className="absolute inset-[18px] rounded-full bg-[#FFFFFF] flex flex-col items-center justify-center">
                          <span className="text-[14px] font-semibold whitespace-nowrap">
                            36
                          </span>
                          <span className="text-[11px] text-[#5B616B]">
                            claims
                          </span>
                        </div>
                      </div>
                      <div className="grow min-w-[150px] flex flex-col gap-[5px]">
                        {(V.clm?.items || []).map((_di, _di_i) => (
                          <React.Fragment key={_di_i}>
                            <div className="grid grid-cols-[12px_minmax(0,1fr)_auto] gap-[8px] items-center text-[12px]">
                              <span className="w-[10px] h-[10px] rounded-[2px]" style={css(`background: ${_di?.c ?? ''}`)} />
                              <span>
                                {_di?.l}
                              </span>
                              <span className="font-semibold">
                                {_di?.v}
                              </span>
                            </div>
                          </React.Fragment>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
                <div className="grid grid-cols-[repeat(4,minmax(0,1fr))] gap-[12px]">
                  <div className="bg-[#FFFFFF] border border-[#DEDBD2] rounded-[12px] p-[14px_16px] flex flex-col gap-[8px] min-w-0">
                    <div className="flex justify-between items-center">
                      <h2 className="m-0 text-[15px] font-semibold">
                        Top 5 insurers (premium placed)
                      </h2>
                    </div>
                    <div className="grid grid-cols-[16px_minmax(0,1fr)_70px_70px] gap-[8px] text-[11px] font-semibold text-[#5B616B] pb-[4px]">
                      <span>
                        #
                      </span>
                      <span>
                        Insurer
                      </span>
                      <span>
                        Premium
                      </span>
                      <span>
                        Share
                      </span>
                    </div>
                    {(V.topIns || []).map((_r, _r_i) => (
                      <React.Fragment key={_r_i}>
                        <div className="grid grid-cols-[16px_minmax(0,1fr)_70px_70px] gap-[8px] items-center p-[6px_0] border-t border-t-[#DEDBD2] text-[12px]">
                          <span className="text-[#5B616B]">
                            {_r?.i}
                          </span>
                          <span>
                            {_r?.n}
                          </span>
                          <span className="font-semibold">
                            {_r?.v}
                          </span>
                          <span className="flex items-center gap-[4px]">
                            <span className="h-[8px] rounded-[2px] bg-[#2a78d6]" style={css(`${_r?.bar ?? ''}`)} />
                            <span className="text-[11px]">
                              {_r?.p}
                            </span>
                          </span>
                        </div>
                      </React.Fragment>
                    ))}
                  </div>
                  <div className="bg-[#FFFFFF] border border-[#DEDBD2] rounded-[12px] p-[14px_16px] flex flex-col gap-[8px] min-w-0">
                    <div className="flex justify-between items-center">
                      <h2 className="m-0 text-[15px] font-semibold">
                        Top 5 clients (premium placed)
                      </h2>
                    </div>
                    <div className="grid grid-cols-[16px_minmax(0,1fr)_70px_70px] gap-[8px] text-[11px] font-semibold text-[#5B616B] pb-[4px]">
                      <span>
                        #
                      </span>
                      <span>
                        Client
                      </span>
                      <span>
                        Premium
                      </span>
                      <span>
                        Share
                      </span>
                    </div>
                    {(V.topCli || []).map((_r, _r_i) => (
                      <React.Fragment key={_r_i}>
                        <div className="grid grid-cols-[16px_minmax(0,1fr)_70px_70px] gap-[8px] items-center p-[6px_0] border-t border-t-[#DEDBD2] text-[12px]">
                          <span className="text-[#5B616B]">
                            {_r?.i}
                          </span>
                          <span>
                            {_r?.n}
                          </span>
                          <span className="font-semibold">
                            {_r?.v}
                          </span>
                          <span className="flex items-center gap-[4px]">
                            <span className="h-[8px] rounded-[2px] bg-[#6250d6]" style={css(`${_r?.bar ?? ''}`)} />
                            <span className="text-[11px]">
                              {_r?.p}
                            </span>
                          </span>
                        </div>
                      </React.Fragment>
                    ))}
                  </div>
                  <div className="bg-[#FFFFFF] border border-[#DEDBD2] rounded-[12px] p-[14px_16px] flex flex-col gap-[8px] min-w-0">
                    <div className="flex justify-between items-center">
                      <h2 className="m-0 text-[15px] font-semibold">
                        Tenders snapshot
                      </h2>
                      <A href="Tender.dc.html" className="text-[12px] font-medium">
                        View all
                      </A>
                    </div>
                    <div className="grid grid-cols-[minmax(0,1fr)_50px_70px] gap-[8px] text-[11px] font-semibold text-[#5B616B] pb-[4px]">
                      <span>
                        Status
                      </span>
                      <span>
                        Count
                      </span>
                      <span>
                        Value
                      </span>
                    </div>
                    {(V.tSnap || []).map((_r, _r_i) => (
                      <React.Fragment key={_r_i}>
                        <div className="grid grid-cols-[minmax(0,1fr)_50px_70px] gap-[8px] items-center p-[6px_0] border-t border-t-[#DEDBD2] text-[12px]">
                          <span className="flex items-center gap-[6px]">
                            <span className="w-[8px] h-[8px] rounded-full" style={css(`background: ${_r?.c ?? ''}`)} />
                            {_r?.n}
                          </span>
                          <span>
                            {_r?.k}
                          </span>
                          <span className="font-semibold">
                            {_r?.v}
                          </span>
                        </div>
                      </React.Fragment>
                    ))}
                  </div>
                  <div className="bg-[#FFFFFF] border border-[#DEDBD2] rounded-[12px] p-[14px_16px] flex flex-col gap-[8px] min-w-0">
                    <div className="flex justify-between items-center">
                      <h2 className="m-0 text-[15px] font-semibold">
                        Team performance (premium placed)
                      </h2>
                    </div>
                    <div className="grid grid-cols-[minmax(0,1fr)_56px_56px_80px] gap-[8px] text-[11px] font-semibold text-[#5B616B] pb-[4px]">
                      <span>
                        Team
                      </span>
                      <span>
                        Target
                      </span>
                      <span>
                        Actual
                      </span>
                      <span />
                    </div>
                    {(V.teamPerf || []).map((_r, _r_i) => (
                      <React.Fragment key={_r_i}>
                        <div className="grid grid-cols-[minmax(0,1fr)_56px_56px_80px] gap-[8px] items-center p-[6px_0] border-t border-t-[#DEDBD2] text-[12px]">
                          <span>
                            {_r?.n}
                          </span>
                          <span className="text-[#5B616B]">
                            {_r?.t}
                          </span>
                          <span className="font-semibold">
                            {_r?.a}
                          </span>
                          <span className="flex items-center gap-[4px]">
                            <span className="grow h-[8px] bg-[#ECEAE3] rounded-[2px]">
                              <span className="block h-[8px] rounded-[2px]" style={css(`${_r?.bar ?? ''}`)} />
                            </span>
                            <span className="text-[11px]">
                              {_r?.p}
                            </span>
                          </span>
                        </div>
                      </React.Fragment>
                    ))}
                  </div>
                </div>
                <div className="grid grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)] gap-[12px]">
                  <div className="bg-[#FFFFFF] border border-[#DEDBD2] rounded-[12px] p-[14px_16px] flex flex-col gap-[8px] min-w-0">
                    <div className="flex justify-between items-center">
                      <h2 className="m-0 text-[15px] font-semibold">
                        <span className="flex gap-[8px] items-center">
                          <span className="text-[#A8261B]">
                            <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                              <path d="M12 3l10 18H2z" />
                              <path d="M12 10v4M12 17v.5" />
                            </svg>
                          </span>
                          Management attention required
                        </span>
                      </h2>
                    </div>
                    {(V.ceoAttn || []).map((_at, _at_i) => (
                      <React.Fragment key={_at_i}>
                        <A href={_at?.href} className="grid grid-cols-[30px_minmax(0,1fr)_auto] gap-[10px] items-center p-[7px_0] border-t border-t-[#DEDBD2] no-underline text-[#1B1F24]">
                          <span className="w-[28px] h-[28px] rounded-[8px] flex items-center justify-center" style={css(`${_at?.iconStyle ?? ''}`)}>
                            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                              <path d="M12 3l10 18H2z" />
                              <path d="M12 10v4M12 17v.5" />
                            </svg>
                          </span>
                          <span>
                            <span className="block text-[13px] font-semibold">
                              {_at?.t}
                            </span>
                            <span className="block text-[12px] text-[#5B616B]">
                              {_at?.s}
                            </span>
                          </span>
                          <span className="text-[13px] font-semibold p-[2px_10px] rounded-[10px]" style={css(`${_at?.tone ?? ''}`)}>
                            {_at?.n}
                          </span>
                        </A>
                      </React.Fragment>
                    ))}
                  </div>
                  <div className="bg-[#FFFFFF] border border-[#DEDBD2] rounded-[12px] p-[14px_16px] flex flex-col gap-[8px] min-w-0">
                    <div className="flex justify-between items-center">
                      <h2 className="m-0 text-[15px] font-semibold">
                        Recent activities
                      </h2>
                    </div>
                    <div className="grid grid-cols-[110px_minmax(0,1fr)_minmax(0,1.3fr)_110px] gap-[8px] text-[11px] font-semibold text-[#5B616B] pb-[4px]">
                      <span>
                        Date and time
                      </span>
                      <span>
                        Activity
                      </span>
                      <span>
                        Details
                      </span>
                      <span>
                        Owner
                      </span>
                    </div>
                    {(V.recent || []).map((_r, _r_i) => (
                      <React.Fragment key={_r_i}>
                        <div className="grid grid-cols-[110px_minmax(0,1fr)_minmax(0,1.3fr)_110px] gap-[8px] items-center p-[6px_0] border-t border-t-[#DEDBD2] text-[12px]">
                          <span className="text-[#5B616B]">
                            {_r?.w}
                          </span>
                          <span>
                            {_r?.a}
                          </span>
                          <span>
                            {_r?.d}
                          </span>
                          <span>
                            {_r?.o}
                          </span>
                        </div>
                      </React.Fragment>
                    ))}
                  </div>
                </div>
              </>
            ) : null}
            {V.is?.mgr ? (
              <>
                <div className="grid grid-cols-[repeat(6,minmax(0,1fr))] gap-[10px]">
                  {(V.mgrK || []).map((_kp, _kp_i) => (
                    <React.Fragment key={_kp_i}>
                      <div className="bg-[#FFFFFF] border border-[#DEDBD2] rounded-[12px] p-[12px_14px] flex flex-col gap-[2px] min-w-0">
                        <span className="text-[12px] font-medium text-[#5B616B]">
                          {_kp?.label}
                        </span>
                        <span className="text-[20px] font-semibold tracking-[-0.01em] whitespace-nowrap" style={css(`${_kp?.valStyle ?? ''}`)}>
                          {_kp?.val}
                        </span>
                        <span className="text-[12px]" style={css(`${_kp?.subStyle ?? ''}`)}>
                          {_kp?.sub}
                        </span>
                        {_kp?.hasBar ? (
                          <>
                            <span className="h-[5px] bg-[#ECEAE3] rounded-[3px] block mt-[3px]">
                              <span className="block h-[5px] rounded-[3px] bg-[#1baf7a]" style={css(`${_kp?.bar ?? ''}`)} />
                            </span>
                          </>
                        ) : null}
                      </div>
                    </React.Fragment>
                  ))}
                </div>
                <div className="grid grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)_minmax(0,1.1fr)] gap-[12px]">
                  <div className="bg-[#FFFFFF] border border-[#DEDBD2] rounded-[12px] p-[14px_16px] flex flex-col gap-[8px] min-w-0">
                    <div className="flex justify-between items-center">
                      <h2 className="m-0 text-[15px] font-semibold">
                        Team performance (premium placed)
                      </h2>
                    </div>
                    <div className="flex gap-[14px] text-[12px] text-[#5B616B]">
                      <span className="flex items-center gap-[5px]">
                        <span className="w-[10px] h-[10px] rounded-[2px] bg-[#2a78d6]" />
                        Actual
                      </span>
                      <span className="flex items-center gap-[5px]">
                        <span className="w-[10px] h-[10px] rounded-[2px] bg-[#1baf7a]" />
                        Target
                      </span>
                      <span className="ml-auto">
                        RWF M
                      </span>
                    </div>
                    <div className="flex items-end gap-[10px] h-[150px] border-b border-b-[#DEDBD2]">
                      {(V.teamBars || []).map((_br, _br_i) => (
                        <React.Fragment key={_br_i}>
                          <div title={_br?.tip} className="grow basis-0 h-full flex items-end justify-center gap-[3px]">
                            <span className="flex flex-col items-center gap-[2px]">
                              <span className="text-[10px] font-semibold">
                                {_br?.av}
                              </span>
                              <span className="w-[18px] rounded-[4px_4px_0_0] bg-[#2a78d6]" style={css(`${_br?.a ?? ''}`)} />
                            </span>
                            <span className="flex flex-col items-center gap-[2px]">
                              <span className="text-[10px] text-[#5B616B]">
                                {_br?.bv}
                              </span>
                              <span className="w-[18px] rounded-[4px_4px_0_0] bg-[#1baf7a]" style={css(`${_br?.b ?? ''}`)} />
                            </span>
                          </div>
                        </React.Fragment>
                      ))}
                    </div>
                    <div className="flex gap-[10px]">
                      {(V.teamBars || []).map((_br, _br_i) => (
                        <React.Fragment key={_br_i}>
                          <span className="grow basis-0 text-center text-[11px] text-[#5B616B]">
                            {_br?.l}
                          </span>
                        </React.Fragment>
                      ))}
                    </div>
                  </div>
                  <div className="bg-[#FFFFFF] border border-[#DEDBD2] rounded-[12px] p-[14px_16px] flex flex-col gap-[8px] min-w-0">
                    <div className="flex justify-between items-center">
                      <h2 className="m-0 text-[15px] font-semibold">
                        Pipeline by stage
                      </h2>
                      <A href="Pipeline.dc.html" className="text-[12px] font-medium">
                        View all
                      </A>
                    </div>
                    <div className="text-[13px]">
                      {"Team pipeline "}
                      <b>
                        {V.teamPipe}
                      </b>
                    </div>
                    {(V.mgrFunnel || []).map((_fn, _fn_i) => (
                      <React.Fragment key={_fn_i}>
                        <div title={_fn?.tip} className="grid grid-cols-[minmax(0,1fr)_150px] gap-[10px] items-center">
                          <span className="flex justify-center">
                            <span className="h-[22px] rounded-[4px]" style={css(`background: ${_fn?.color ?? ''}; ${_fn?.bar ?? ''}`)} />
                          </span>
                          <span className="text-[12px]">
                            <b>
                              {_fn?.n}
                            </b>
                            {" "}{_fn?.name}{" "}
                            <span className="text-[#5B616B]">
                              {_fn?.v}
                            </span>
                          </span>
                        </div>
                      </React.Fragment>
                    ))}
                  </div>
                  <div className="bg-[#FFFFFF] border border-[#DEDBD2] rounded-[12px] p-[14px_16px] flex flex-col gap-[8px] min-w-0">
                    <div className="flex justify-between items-center">
                      <h2 className="m-0 text-[15px] font-semibold">
                        Team targets (YTD)
                      </h2>
                    </div>
                    <div className="grid grid-cols-[minmax(0,1fr)_56px_56px_110px] gap-[8px] text-[11px] font-semibold text-[#5B616B] pb-[4px]">
                      <span>
                        Broker
                      </span>
                      <span>
                        Target
                      </span>
                      <span>
                        Actual
                      </span>
                      <span>
                        Achievement
                      </span>
                    </div>
                    {(V.targets || []).map((_r, _r_i) => (
                      <React.Fragment key={_r_i}>
                        <div className="grid grid-cols-[minmax(0,1fr)_56px_56px_110px] gap-[8px] items-center p-[6px_0] border-t border-t-[#DEDBD2] text-[12px]">
                          <span style={css(`${_r?.ns ?? ''}`)}>
                            {_r?.n}
                          </span>
                          <span>
                            {_r?.t}
                          </span>
                          <span className="font-semibold">
                            {_r?.a}
                          </span>
                          <span className="flex items-center gap-[4px]">
                            <span className="text-[11px] w-[30px]">
                              {_r?.p}
                            </span>
                            <span className="grow h-[8px] bg-[#ECEAE3] rounded-[2px]">
                              <span className="block h-[8px] rounded-[2px]" style={css(`${_r?.bar ?? ''}`)} />
                            </span>
                          </span>
                        </div>
                      </React.Fragment>
                    ))}
                  </div>
                </div>
                <div className="grid grid-cols-[repeat(2,minmax(0,1fr))] gap-[12px]">
                  <div className="bg-[#FFFFFF] border border-[#DEDBD2] rounded-[12px] p-[14px_16px] flex flex-col gap-[8px] min-w-0">
                    <div className="flex justify-between items-center">
                      <h2 className="m-0 text-[15px] font-semibold">
                        Renewals due (team)
                      </h2>
                      <A href="Renewals.dc.html" className="text-[12px] font-medium">
                        View all
                      </A>
                    </div>
                    <div className="grid grid-cols-[minmax(0,1fr)_100px_70px_70px_110px_90px] gap-[8px] text-[11px] font-semibold text-[#5B616B] pb-[4px]">
                      <span>
                        Client
                      </span>
                      <span>
                        Policy
                      </span>
                      <span>
                        Expiry
                      </span>
                      <span>
                        Premium
                      </span>
                      <span>
                        Broker
                      </span>
                      <span>
                        Status
                      </span>
                    </div>
                    {(V.renDue || []).map((_r, _r_i) => (
                      <React.Fragment key={_r_i}>
                        <div className="grid grid-cols-[minmax(0,1fr)_100px_70px_70px_110px_90px] gap-[8px] items-center p-[6px_0] border-t border-t-[#DEDBD2] text-[12px]">
                          <span className="font-medium">
                            {_r?.c}
                          </span>
                          <span className="font-mono text-[11px]">
                            {_r?.p}
                          </span>
                          <span>
                            {_r?.e}
                          </span>
                          <span>
                            {_r?.v}
                          </span>
                          <span>
                            {_r?.b}
                          </span>
                          <span className="text-[11px] font-semibold p-[2px_8px] rounded-[6px] whitespace-nowrap" style={css(`${_r?.tone ?? ''}`)}>
                            {_r?.s}
                          </span>
                        </div>
                      </React.Fragment>
                    ))}
                  </div>
                  <div className="bg-[#FFFFFF] border border-[#DEDBD2] rounded-[12px] p-[14px_16px] flex flex-col gap-[8px] min-w-0">
                    <div className="flex justify-between items-center">
                      <h2 className="m-0 text-[15px] font-semibold">
                        Open claims (team)
                      </h2>
                      <A href="ClaimDetail.dc.html" className="text-[12px] font-medium">
                        View all
                      </A>
                    </div>
                    <div className="grid grid-cols-[90px_minmax(0,1fr)_70px_100px_120px] gap-[8px] text-[11px] font-semibold text-[#5B616B] pb-[4px]">
                      <span>
                        Claim
                      </span>
                      <span>
                        Client
                      </span>
                      <span>
                        Class
                      </span>
                      <span>
                        Handler
                      </span>
                      <span>
                        Status
                      </span>
                    </div>
                    {(V.teamClaims || []).map((_r, _r_i) => (
                      <React.Fragment key={_r_i}>
                        <div className="grid grid-cols-[90px_minmax(0,1fr)_70px_100px_120px] gap-[8px] items-center p-[6px_0] border-t border-t-[#DEDBD2] text-[12px]">
                          <span className="font-mono text-[11px] text-[#1F5F8B]">
                            {_r?.r}
                          </span>
                          <span className="font-medium">
                            {_r?.c}
                          </span>
                          <span>
                            {_r?.k}
                          </span>
                          <span>
                            {_r?.h}
                          </span>
                          <span className="text-[11px] font-semibold p-[2px_8px] rounded-[6px] whitespace-nowrap" style={css(`${_r?.tone ?? ''}`)}>
                            {_r?.s}
                          </span>
                        </div>
                      </React.Fragment>
                    ))}
                  </div>
                </div>
                <div className="grid grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)] gap-[12px]">
                  <div className="bg-[#FFFFFF] border border-[#DEDBD2] rounded-[12px] p-[14px_16px] flex flex-col gap-[8px] min-w-0">
                    <div className="flex justify-between items-center">
                      <h2 className="m-0 text-[15px] font-semibold">
                        Tasks and activities (my team)
                      </h2>
                      <A href="Main.dc.html" className="text-[12px] font-medium">
                        Open My team
                      </A>
                    </div>
                    <div className="flex gap-[16px] border-b border-b-[#DEDBD2]">
                      {(V.taskTabs || []).map((_tt, _tt_i) => (
                        <React.Fragment key={_tt_i}>
                          <button onClick={_tt?.pick} className="h-[32px] p-[0_2px] border-0 rounded-[0] bg-transparent text-[13px]" style={css(`${_tt?.style ?? ''}`)}>
                            {_tt?.label}
                          </button>
                        </React.Fragment>
                      ))}
                    </div>
                    <div className="grid grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)_120px_70px_70px] gap-[8px] text-[11px] font-semibold text-[#5B616B] pb-[4px]">
                      <span>
                        Task
                      </span>
                      <span>
                        Client
                      </span>
                      <span>
                        Assigned to
                      </span>
                      <span>
                        Due
                      </span>
                      <span>
                        Priority
                      </span>
                    </div>
                    {(V.teamTasks || []).map((_r, _r_i) => (
                      <React.Fragment key={_r_i}>
                        <div className="grid grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)_120px_70px_70px] gap-[8px] items-center p-[6px_0] border-t border-t-[#DEDBD2] text-[12px]">
                          <span>
                            {_r?.t}
                          </span>
                          <span>
                            {_r?.c}
                          </span>
                          <span>
                            {_r?.a}
                          </span>
                          <span style={css(`${_r?.ds ?? ''}`)}>
                            {_r?.d}
                          </span>
                          <span className="text-[11px] font-semibold p-[2px_8px] rounded-[6px] whitespace-nowrap" style={css(`${_r?.tone ?? ''}`)}>
                            {_r?.p}
                          </span>
                        </div>
                      </React.Fragment>
                    ))}
                  </div>
                  <div className="bg-[#FFFFFF] border border-[#DEDBD2] rounded-[12px] p-[14px_16px] flex flex-col gap-[8px] min-w-0">
                    <div className="flex justify-between items-center">
                      <h2 className="m-0 text-[15px] font-semibold">
                        Manager action required
                      </h2>
                    </div>
                    {(V.mgrAttn || []).map((_at, _at_i) => (
                      <React.Fragment key={_at_i}>
                        <A href={_at?.href} className="grid grid-cols-[30px_minmax(0,1fr)_auto] gap-[10px] items-center p-[7px_0] border-t border-t-[#DEDBD2] no-underline text-[#1B1F24]">
                          <span className="w-[28px] h-[28px] rounded-[8px] flex items-center justify-center" style={css(`${_at?.iconStyle ?? ''}`)}>
                            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                              <path d="M12 3l10 18H2z" />
                              <path d="M12 10v4M12 17v.5" />
                            </svg>
                          </span>
                          <span>
                            <span className="block text-[13px] font-semibold">
                              {_at?.t}
                            </span>
                            <span className="block text-[12px] text-[#5B616B]">
                              {_at?.s}
                            </span>
                          </span>
                          <span className="text-[13px] font-semibold p-[2px_10px] rounded-[10px]" style={css(`${_at?.tone ?? ''}`)}>
                            {_at?.n}
                          </span>
                        </A>
                      </React.Fragment>
                    ))}
                  </div>
                </div>
              </>
            ) : null}
            {V.is?.ae ? (
              <>
                <div className="grid grid-cols-[repeat(5,minmax(0,1fr))] gap-[10px]">
                  {(V.aeK || []).map((_kp, _kp_i) => (
                    <React.Fragment key={_kp_i}>
                      <div className="bg-[#FFFFFF] border border-[#DEDBD2] rounded-[12px] p-[12px_14px] flex flex-col gap-[2px] min-w-0">
                        <span className="text-[12px] font-medium text-[#5B616B]">
                          {_kp?.label}
                        </span>
                        <span className="text-[20px] font-semibold tracking-[-0.01em] whitespace-nowrap" style={css(`${_kp?.valStyle ?? ''}`)}>
                          {_kp?.val}
                        </span>
                        <span className="text-[12px]" style={css(`${_kp?.subStyle ?? ''}`)}>
                          {_kp?.sub}
                        </span>
                        {_kp?.hasBar ? (
                          <>
                            <span className="h-[5px] bg-[#ECEAE3] rounded-[3px] block mt-[3px]">
                              <span className="block h-[5px] rounded-[3px] bg-[#1baf7a]" style={css(`${_kp?.bar ?? ''}`)} />
                            </span>
                          </>
                        ) : null}
                      </div>
                    </React.Fragment>
                  ))}
                </div>
                <div className="grid grid-cols-[repeat(3,minmax(0,1fr))] gap-[12px]">
                  <div className="bg-[#FFFFFF] border border-[#DEDBD2] rounded-[12px] p-[14px_16px] flex flex-col gap-[8px] min-w-0">
                    <div className="flex justify-between items-center">
                      <h2 className="m-0 text-[15px] font-semibold">
                        My pipeline
                      </h2>
                      <A href="Pipeline.dc.html" className="text-[12px] font-medium">
                        View all
                      </A>
                    </div>
                    <div className="text-[13px]">
                      {"Total pipeline "}
                      <b>
                        {V.myPipe}
                      </b>
                    </div>
                    {(V.aeFunnel || []).map((_fn, _fn_i) => (
                      <React.Fragment key={_fn_i}>
                        <div title={_fn?.tip} className="grid grid-cols-[minmax(0,1fr)_150px] gap-[10px] items-center">
                          <span className="flex justify-center">
                            <span className="h-[22px] rounded-[4px]" style={css(`background: ${_fn?.color ?? ''}; ${_fn?.bar ?? ''}`)} />
                          </span>
                          <span className="text-[12px]">
                            <b>
                              {_fn?.n}
                            </b>
                            {" "}{_fn?.name}{" "}
                            <span className="text-[#5B616B]">
                              {_fn?.v}
                            </span>
                          </span>
                        </div>
                      </React.Fragment>
                    ))}
                  </div>
                  <div className="bg-[#FFFFFF] border border-[#DEDBD2] rounded-[12px] p-[14px_16px] flex flex-col gap-[8px] min-w-0">
                    <div className="flex justify-between items-center">
                      <h2 className="m-0 text-[15px] font-semibold">
                        My renewals (next 90 days)
                      </h2>
                      <A href="Renewals.dc.html" className="text-[12px] font-medium">
                        View all
                      </A>
                    </div>
                    <div className="flex flex-wrap gap-y-[12px] gap-x-[14px] items-center">
                      <div className="w-[112px] h-[112px] rounded-full shrink-0 relative" style={css(`${V.myRen?.bg ?? ''}`)}>
                        <div className="absolute inset-[18px] rounded-full bg-[#FFFFFF] flex flex-col items-center justify-center">
                          <span className="text-[14px] font-semibold whitespace-nowrap">
                            24
                          </span>
                          <span className="text-[11px] text-[#5B616B]">
                            renewals
                          </span>
                        </div>
                      </div>
                      <div className="grow min-w-[150px] flex flex-col gap-[5px]">
                        {(V.myRen?.items || []).map((_di, _di_i) => (
                          <React.Fragment key={_di_i}>
                            <div className="grid grid-cols-[12px_minmax(0,1fr)_auto] gap-[8px] items-center text-[12px]">
                              <span className="w-[10px] h-[10px] rounded-[2px]" style={css(`background: ${_di?.c ?? ''}`)} />
                              <span>
                                {_di?.l}
                              </span>
                              <span className="font-semibold">
                                {_di?.v}
                              </span>
                            </div>
                          </React.Fragment>
                        ))}
                      </div>
                    </div>
                  </div>
                  <div className="bg-[#FFFFFF] border border-[#DEDBD2] rounded-[12px] p-[14px_16px] flex flex-col gap-[8px] min-w-0">
                    <div className="flex justify-between items-center">
                      <h2 className="m-0 text-[15px] font-semibold">
                        My performance (YTD)
                      </h2>
                    </div>
                    <div className="flex gap-[14px] text-[12px] text-[#5B616B]">
                      <span className="flex items-center gap-[5px]">
                        <span className="w-[10px] h-[10px] rounded-[2px] bg-[#2a78d6]" />
                        Target
                      </span>
                      <span className="flex items-center gap-[5px]">
                        <span className="w-[10px] h-[10px] rounded-[2px] bg-[#1baf7a]" />
                        Actual
                      </span>
                      <span className="ml-auto">
                        RWF M
                      </span>
                    </div>
                    <div className="flex items-end gap-[10px] h-[150px] border-b border-b-[#DEDBD2]">
                      {(V.myPerf || []).map((_br, _br_i) => (
                        <React.Fragment key={_br_i}>
                          <div title={_br?.tip} className="grow basis-0 h-full flex items-end justify-center gap-[3px]">
                            <span className="flex flex-col items-center gap-[2px]">
                              <span className="text-[10px] font-semibold">
                                {_br?.av}
                              </span>
                              <span className="w-[18px] rounded-[4px_4px_0_0] bg-[#2a78d6]" style={css(`${_br?.a ?? ''}`)} />
                            </span>
                            <span className="flex flex-col items-center gap-[2px]">
                              <span className="text-[10px] text-[#5B616B]">
                                {_br?.bv}
                              </span>
                              <span className="w-[18px] rounded-[4px_4px_0_0] bg-[#1baf7a]" style={css(`${_br?.b ?? ''}`)} />
                            </span>
                          </div>
                        </React.Fragment>
                      ))}
                    </div>
                    <div className="flex gap-[10px]">
                      {(V.myPerf || []).map((_br, _br_i) => (
                        <React.Fragment key={_br_i}>
                          <span className="grow basis-0 text-center text-[11px] text-[#5B616B]">
                            {_br?.l}
                          </span>
                        </React.Fragment>
                      ))}
                    </div>
                  </div>
                </div>
                <div className="grid grid-cols-[repeat(2,minmax(0,1fr))] gap-[12px]">
                  <div className="bg-[#FFFFFF] border border-[#DEDBD2] rounded-[12px] p-[14px_16px] flex flex-col gap-[8px] min-w-0">
                    <div className="flex justify-between items-center">
                      <h2 className="m-0 text-[15px] font-semibold">
                        My quotations
                      </h2>
                      <A href="QuoteComparison.dc.html" className="text-[12px] font-medium">
                        View all
                      </A>
                    </div>
                    <div className="grid grid-cols-[minmax(0,1fr)_110px_80px_110px_70px] gap-[8px] text-[11px] font-semibold text-[#5B616B] pb-[4px]">
                      <span>
                        Client
                      </span>
                      <span>
                        Class
                      </span>
                      <span>
                        Premium
                      </span>
                      <span>
                        Status
                      </span>
                      <span>
                        Due
                      </span>
                    </div>
                    {(V.myQuotes || []).map((_r, _r_i) => (
                      <React.Fragment key={_r_i}>
                        <div className="grid grid-cols-[minmax(0,1fr)_110px_80px_110px_70px] gap-[8px] items-center p-[6px_0] border-t border-t-[#DEDBD2] text-[12px]">
                          <span className="font-medium">
                            {_r?.c}
                          </span>
                          <span>
                            {_r?.k}
                          </span>
                          <span>
                            {_r?.v}
                          </span>
                          <span className="text-[11px] font-semibold p-[2px_8px] rounded-[6px] whitespace-nowrap" style={css(`${_r?.tone ?? ''}`)}>
                            {_r?.s}
                          </span>
                          <span style={css(`${_r?.ds ?? ''}`)}>
                            {_r?.d}
                          </span>
                        </div>
                      </React.Fragment>
                    ))}
                  </div>
                  <div className="bg-[#FFFFFF] border border-[#DEDBD2] rounded-[12px] p-[14px_16px] flex flex-col gap-[8px] min-w-0">
                    <div className="flex justify-between items-center">
                      <h2 className="m-0 text-[15px] font-semibold">
                        My claims
                      </h2>
                      <A href="ClaimDetail.dc.html" className="text-[12px] font-medium">
                        View all
                      </A>
                    </div>
                    <div className="grid grid-cols-[90px_minmax(0,1fr)_80px_120px_70px] gap-[8px] text-[11px] font-semibold text-[#5B616B] pb-[4px]">
                      <span>
                        Claim
                      </span>
                      <span>
                        Client
                      </span>
                      <span>
                        Class
                      </span>
                      <span>
                        Status
                      </span>
                      <span>
                        Opened
                      </span>
                    </div>
                    {(V.myClaims || []).map((_r, _r_i) => (
                      <React.Fragment key={_r_i}>
                        <div className="grid grid-cols-[90px_minmax(0,1fr)_80px_120px_70px] gap-[8px] items-center p-[6px_0] border-t border-t-[#DEDBD2] text-[12px]">
                          <span className="font-mono text-[11px] text-[#1F5F8B]">
                            {_r?.r}
                          </span>
                          <span className="font-medium">
                            {_r?.c}
                          </span>
                          <span>
                            {_r?.k}
                          </span>
                          <span className="text-[11px] font-semibold p-[2px_8px] rounded-[6px] whitespace-nowrap" style={css(`${_r?.tone ?? ''}`)}>
                            {_r?.s}
                          </span>
                          <span>
                            {_r?.d}
                          </span>
                        </div>
                      </React.Fragment>
                    ))}
                  </div>
                </div>
                <div className="grid grid-cols-[repeat(3,minmax(0,1fr))] gap-[12px]">
                  <div className="bg-[#FFFFFF] border border-[#DEDBD2] rounded-[12px] p-[14px_16px] flex flex-col gap-[8px] min-w-0">
                    <div className="flex justify-between items-center">
                      <h2 className="m-0 text-[15px] font-semibold">
                        Today's activities
                      </h2>
                      <A href="Main.dc.html" className="text-[12px] font-medium">
                        My day
                      </A>
                    </div>
                    <div className="grid grid-cols-[50px_110px_minmax(0,1fr)] gap-[8px] text-[11px] font-semibold text-[#5B616B] pb-[4px]">
                      <span>
                        Time
                      </span>
                      <span>
                        Activity
                      </span>
                      <span>
                        Client and details
                      </span>
                    </div>
                    {(V.today || []).map((_r, _r_i) => (
                      <React.Fragment key={_r_i}>
                        <div className="grid grid-cols-[50px_110px_minmax(0,1fr)] gap-[8px] items-center p-[6px_0] border-t border-t-[#DEDBD2] text-[12px]">
                          <span className="text-[#5B616B]">
                            {_r?.t}
                          </span>
                          <span className="flex items-center gap-[6px]">
                            <span className="w-[8px] h-[8px] rounded-full" style={css(`background: ${_r?.c ?? ''}`)} />
                            {_r?.a}
                          </span>
                          <span>
                            {_r?.d}
                          </span>
                        </div>
                      </React.Fragment>
                    ))}
                  </div>
                  <div className="bg-[#FFFFFF] border border-[#DEDBD2] rounded-[12px] p-[14px_16px] flex flex-col gap-[8px] min-w-0">
                    <div className="flex justify-between items-center">
                      <h2 className="m-0 text-[15px] font-semibold">
                        My tasks
                      </h2>
                      <A href="Main.dc.html" className="text-[12px] font-medium">
                        View all
                      </A>
                    </div>
                    <div className="flex gap-[6px]">
                      {(V.myTaskTabs || []).map((_tt, _tt_i) => (
                        <React.Fragment key={_tt_i}>
                          <button onClick={_tt?.pick} className="h-[30px] grow justify-center" style={css(`${_tt?.style ?? ''}`)}>
                            {_tt?.label}
                          </button>
                        </React.Fragment>
                      ))}
                    </div>
                    {(V.myTasks || []).map((_mt, _mt_i) => (
                      <React.Fragment key={_mt_i}>
                        <label className="flex-row items-center gap-[8px] text-[#1B1F24] text-[13px] p-[6px_0] border-t border-t-[#DEDBD2]">
                          <input type="checkbox" checked={!!(_mt?.done)} onChange={_mt?.toggle} />
                          <span className="grow" style={css(`${_mt?.style ?? ''}`)}>
                            {_mt?.t}
                          </span>
                          <span className="text-[12px]" style={css(`${_mt?.ds ?? ''}`)}>
                            {_mt?.d}
                          </span>
                        </label>
                      </React.Fragment>
                    ))}
                  </div>
                  <div className="bg-[#FFFFFF] border border-[#DEDBD2] rounded-[12px] p-[14px_16px] flex flex-col gap-[8px] min-w-0">
                    <div className="flex justify-between items-center">
                      <h2 className="m-0 text-[15px] font-semibold">
                        My key alerts
                      </h2>
                    </div>
                    {(V.aeAttn || []).map((_at, _at_i) => (
                      <React.Fragment key={_at_i}>
                        <A href={_at?.href} className="grid grid-cols-[30px_minmax(0,1fr)_auto] gap-[10px] items-center p-[7px_0] border-t border-t-[#DEDBD2] no-underline text-[#1B1F24]">
                          <span className="w-[28px] h-[28px] rounded-[8px] flex items-center justify-center" style={css(`${_at?.iconStyle ?? ''}`)}>
                            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                              <path d="M12 3l10 18H2z" />
                              <path d="M12 10v4M12 17v.5" />
                            </svg>
                          </span>
                          <span>
                            <span className="block text-[13px] font-semibold">
                              {_at?.t}
                            </span>
                            <span className="block text-[12px] text-[#5B616B]">
                              {_at?.s}
                            </span>
                          </span>
                          <span className="text-[13px] font-semibold p-[2px_10px] rounded-[10px]" style={css(`${_at?.tone ?? ''}`)}>
                            {_at?.n}
                          </span>
                        </A>
                      </React.Fragment>
                    ))}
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
