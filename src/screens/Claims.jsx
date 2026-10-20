import React from 'react';
import { DCLogic, A, css } from '../lib/dc.jsx';
import Sidebar from '../components/Sidebar.jsx';
import Topbar from '../components/Topbar.jsx';
import Toast from '../components/Toast.jsx';

// Generated from the BrokerDesk design mockup (ClaimDetail.dc.html). Logic below is the screen's state and actions;
// view() is the markup. Replace the in-memory sample data with API calls when wiring a backend.
export default class Claims extends DCLogic {
  static screenKey = 'claims';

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
    const D = (names, got) => names.map((n, i) => ({ name: n, got: i < got }));
    const H = (when, who, what) => ({ when, who, what });
    const C = o => Object.assign({ payments: [], parties: [], timeline: [], excess: 0, admitted: 0, closeReason: '', third: false, reporter: '', notified: '', escalated: false, priority: 'Medium', stageSince: '2026-09-15', closedOn: '' }, o);
    this.state = { view: 'list', sub: 'table', selId: null, qpId: null, tab: 'docs', q: '', chip: 'Open', toast: '', nextId: 442, er: {}, newDoc: '', note: '', f: { handler: '', insurer: '', cls: '', priority: '', idle: '' },
      pf: { type: 'Interim payment', to: 'Client', amount: '' }, ptf: { role: 'Assessor', name: '', contact: '' }, cf: { outcome: 'Settled', reason: '' },
      policies: { 'Rwanda Transport Ltd': [['POL-2026-002', 'Motor', 'Britam', '2026-02-15', '2027-02-14']], 'Musanze Agro Ltd': [['POL-2026-004', 'Property', 'Sanlam', '2025-09-30', '2026-09-30']], 'City Hotels Group': [['POL-2026-001', 'Medical', 'Sanlam', '2026-01-01', '2026-12-31']], 'Kigali Estates Ltd': [['POL-2026-005', 'Property', 'Radiant', '2025-10-24', '2026-10-23']], 'Akagera Resort': [['POL-2026-003', 'Liability', 'Radiant', '2026-03-01', '2027-02-28']] },
      claims: [
        C({ id: 431, client: 'Musanze Agro Ltd', title: 'Fire in packaging hall', type: 'Fire', item: 'Factory, Muhoza', policy: 'POL-2026-004', cls: 'Property', insurer: 'Sanlam', insRef: 'SAN-FA-2025-1187', loss: '2026-08-28', notified: '2026-08-28', stage: 'Documents outstanding', stageSince: '2026-09-01', est: 240e6, handler: 'Jane Kariuki', last: '2026-09-13', priority: 'High', next: 'Chase documents from client',
          desc: 'Electrical fire in packaging hall; stock and one packing line damaged.', docs: D(['Claim form', 'Photos and videos', 'Initial loss estimate', 'Final repair quotes', 'Fire brigade report'], 3), timeline: [H('13 Sep', 'Jane Kariuki', 'Requested final repair quotes and witness statements'), H('28 Aug', 'Jane Kariuki', 'Claim reported to Sanlam'), H('28 Aug', 'Jane Kariuki', 'FNOL logged: email from client with photos')] }),
        C({ id: 418, client: 'Kigali Estates Ltd', title: 'Theft of equipment', type: 'Theft', item: 'Building C, Nyarugenge', policy: 'POL-2026-005', cls: 'Property', insurer: 'Radiant', insRef: 'RAD-PR-3310', loss: '2026-08-30', stage: 'Reported to insurer', stageSince: '2026-09-02', est: 12.4e6, handler: 'Alex Mugisha', last: '2026-09-16', priority: 'Medium', next: 'Follow up with insurer', desc: 'Generator and tools stolen from the basement store.', docs: D(['Police report (RIB)', 'Proof of ownership', 'Photos of site security'], 1), timeline: [H('16 Sep', 'Alex Mugisha', 'Sent RIB police report to Radiant')] }),
        C({ id: 407, client: 'Karibu Hotels Ltd', title: 'Water damage, hotel rooms', type: 'Water damage', item: 'Rubavu hotel, 2nd floor', policy: 'POL-2026-012', cls: 'Property', insurer: 'Sanlam', insRef: 'SAN-PR-0407', loss: '2026-08-10', stage: 'Offer to review', stageSince: '2026-09-22', est: 85e6, admitted: 78e6, excess: 2e6, handler: 'Jane Kariuki', last: '2026-09-22', priority: 'High', next: 'Review insurer offer with client', desc: 'Burst pipe flooded 6 rooms.', docs: D(['Claim form', 'Photos', 'Repair quotes', 'Loss adjuster report'], 4), timeline: [H('22 Sep', 'System', 'Sanlam offered RWF 78M less RWF 2M excess')] }),
        C({ id: 402, client: 'Rwanda Transport Ltd', title: 'Motor accident, truck RAD 214 B', type: 'Motor accident', item: 'RAD 214 B', policy: 'POL-2026-002', cls: 'Motor', insurer: 'Britam', insRef: 'BR-MT-7731', loss: '2026-09-02', stage: 'Assessment', stageSince: '2026-09-10', est: 31e6, admitted: 0, excess: 0.5e6, handler: 'Kevin Rumanyika', last: '2026-09-23', priority: 'Medium', third: true, reporter: 'Alice Uwimana, fleet manager', next: 'Await engineer report', desc: 'Truck rear-ended at Nyabugogo junction in slow traffic. No injuries.', docs: D(['Police report (Traffic)', 'Driver licence copy', 'Repair estimate', 'Assessor report'], 3), payments: [{ date: '2026-09-12', type: 'Interim payment', to: 'Client', amount: 5e6 }], parties: [{ role: 'Assessor', name: 'Kigali Loss Adjusters', contact: 'reports@kla.example' }, { role: 'Repairer', name: 'Gikondo Motors', contact: '+250 788 300 100' }], timeline: [H('23 Sep', 'Kevin Rumanyika', 'Called Britam motor claims'), H('12 Sep', 'Kevin Rumanyika', 'Interim payment RWF 5M recorded')] }),
        C({ id: 399, client: 'Kigali City Council', title: 'Public liability claim', type: 'Liability', item: 'Car Free Zone', policy: 'POL-2026-020', cls: 'Liability', insurer: 'Britam', insRef: 'BR-PL-0399', loss: '2026-08-29', stage: 'Reported to insurer', stageSince: '2026-09-01', est: 92e6, handler: 'Alex Mugisha', last: '2026-09-15', priority: 'High', next: 'Chase insurer for update', desc: 'Member of public injured by falling signage.', docs: D(['Claim letter from third party', 'Incident report', 'Witness statements'], 2) }),
        C({ id: 391, client: 'ABC Retail Ltd', title: 'Burglary at retail store', type: 'Theft', item: 'Kimironko shop', policy: 'POL-2026-021', cls: 'Property', insurer: 'Old Mutual', insRef: 'OM-PR-391', loss: '2026-08-20', stage: 'Awaiting settlement', stageSince: '2026-09-21', est: 18e6, admitted: 16e6, excess: 1e6, handler: 'Jane Kariuki', last: '2026-09-21', priority: 'Low', next: 'Confirm settlement date', desc: 'Night burglary, stock taken.', docs: D(['Police report (RIB)', 'Stock records'], 2) }),
        C({ id: 387, client: 'BNR Staff Housing', title: 'Storm damage to roofs', type: 'Water damage', item: 'Kacyiru estate', policy: 'POL-2026-023', cls: 'Property', insurer: 'SONARWA', insRef: 'SON-PR-387', loss: '2026-08-25', stage: 'Documents outstanding', stageSince: '2026-09-05', est: 56e6, handler: 'Alex Mugisha', last: '2026-09-18', priority: 'Medium', next: 'Obtain final invoices', desc: 'Storm lifted roof sheets on 3 blocks.', docs: D(['Photos', 'Repair quotes', 'Final invoices'], 2) }),
        C({ id: 418.5, ref: 'CLM-0418A', client: 'City Hotels Group', title: 'Inpatient claim, member 112', type: 'Medical (inpatient)', item: 'Member 112', policy: 'POL-2026-001', cls: 'Medical', insurer: 'Sanlam', insRef: 'SAN-MD-5521', loss: '2026-09-10', stage: 'Assessment', stageSince: '2026-09-17', est: 3.2e6, handler: 'Kevin Rumanyika', last: '2026-09-20', priority: 'Medium', next: 'Insurer approval pending', desc: 'Admission at King Faisal Hospital, 4 days.', docs: D(['Claim form', 'Hospital invoice', 'Discharge summary'], 3) }),
        C({ id: 379, client: 'Rwanda Medical Centre', title: 'Equipment damage', type: 'Fire', item: 'X-ray unit', policy: 'POL-2026-025', cls: 'Property', insurer: 'Prime Insurance', insRef: 'PRM-EQ-379', loss: '2026-07-12', stage: 'Settled', stageSince: '2026-09-12', closedOn: '2026-09-12', est: 14.5e6, admitted: 14.5e6, excess: 0.5e6, handler: 'Jane Kariuki', last: '2026-09-12', priority: 'Low', next: '—', closeReason: 'Paid in full less excess.', desc: 'Power surge damaged X-ray unit.', docs: D(['Engineer report', 'Invoice'], 2), payments: [{ date: '2026-09-12', type: 'Final settlement', to: 'Client', amount: 14e6 }] }),
        C({ id: 352, client: 'Prime Retail Ltd', title: 'Water damage in office', type: 'Water damage', item: 'Head office', policy: 'POL-2026-007', cls: 'Liability', insurer: 'Britam', insRef: 'BR-0544', loss: '2026-02-03', stage: 'Rejected', stageSince: '2026-04-10', closedOn: '2026-04-10', est: 3.1e6, handler: 'Jane Kariuki', last: '2026-04-10', priority: 'Low', next: '—', closeReason: 'Gradual leak is excluded under the policy.', desc: 'Leaking pipe under kitchen floor.', docs: D(['Plumber report', 'Photos'], 2) })
      ] };
  }
  ref(c) { return c.ref || 'CLM-0' + c.id; }
  docsFor(t) { return ({ 'Motor accident': ['Police report (Traffic)', 'Driver licence copy', 'Repair estimate', 'Photos of damage'], 'Theft': ['Police report (RIB)', 'Proof of ownership', 'Photos of site security'], 'Fire': ['Fire brigade report', 'Photos of damage', 'Repair or replacement quotes'], 'Water damage': ['Photos of damage', 'Cause report', 'Repair quotes'], 'Cargo damage': ['Consignment note', 'Commercial invoice', 'Survey report'], 'Medical (inpatient)': ['Claim form', 'Hospital invoice', 'Discharge summary'], 'Liability': ['Claim letter from third party', 'Incident report', 'Witness statements'] })[t] || []; }
  blank() { const p = this.state.policies['Rwanda Transport Ltd'][0]; return { client: 'Rwanda Transport Ltd', policy: p[0], type: 'Motor accident', loss: '', notified: '2026-09-24', item: '', est: '', reporter: '', desc: '', third: false, handler: 'Jane Kariuki', report: 'yes', priority: 'Medium' }; }
  upd(id, fn, msg, hist) { this.setState({ claims: this.state.claims.map(c => { if (c.id !== id) return c; const x = JSON.parse(JSON.stringify(c)); fn(x); if (hist) { x.timeline.unshift({ when: '24 Sep', who: 'Kevin Rumanyika', what: hist }); x.last = '2026-09-24'; } return x; }) }); if (msg) this.flash(msg); }
  renderVals() {
    const s = this.state, accent = this.props.accent ?? '#1F5F8B';
    const flow = ['Notified', 'Reported to insurer', 'Documents outstanding', 'Assessment', 'Offer to review', 'Awaiting settlement', 'Settled'];
    const closedSt = ['Settled', 'Rejected', 'Withdrawn'];
    const sla = { 'Notified': 1, 'Reported to insurer': 7, 'Documents outstanding': 10, 'Assessment': 14, 'Offer to review': 3, 'Awaiting settlement': 7 };
    const tones = { 'Notified': 'grey', 'Reported to insurer': 'blue', 'Documents outstanding': 'amber', 'Assessment': 'blue', 'Offer to review': 'violet', 'Awaiting settlement': 'green', 'Settled': 'green', 'Rejected': 'red', 'Withdrawn': 'grey' };
    const prT = { High: 'red', Medium: 'amber', Low: 'green' };
    const paid = c => c.payments.reduce((a, p) => a + Number(p.amount), 0);
    const out = c => closedSt.indexOf(c.stage) >= 0 ? 0 : Math.max(0, (c.admitted || c.est) - (c.excess || 0) - paid(c));
    const idle = c => -this.dd(c.last), isOpen = c => closedSt.indexOf(c.stage) < 0;
    const slaLeft = c => isOpen(c) ? sla[c.stage] - (-this.dd(c.stageSince)) : null;
    const reasons = c => { const r = []; if (isOpen(c) && idle(c) >= 7) r.push(idle(c) + ' days no activity'); if (c.stage === 'Offer to review') r.push('Offer to review'); if (isOpen(c) && c.stage === 'Reported to insurer' && -this.dd(c.stageSince) > 7) r.push('Insurer response overdue'); if (isOpen(c) && slaLeft(c) < 0 && r.length === 0) r.push('Stage target missed'); return r; };
    const f = s.f, q = s.q.trim().toLowerCase();
    const base = s.claims.filter(c => (!f.handler || c.handler === f.handler) && (!f.insurer || c.insurer === f.insurer) && (!f.cls || c.cls === f.cls) && (!f.priority || c.priority === f.priority) && (!f.idle || (isOpen(c) && idle(c) >= Number(f.idle))) && (!q || (this.ref(c) + ' ' + c.client + ' ' + c.policy + ' ' + c.item + ' ' + c.title + ' ' + c.type).toLowerCase().includes(q)));
    const chipDefs = ['All', 'Open', 'Reported to insurer', 'Documents outstanding', 'Assessment', 'Offer to review', 'Awaiting settlement', 'Closed', 'Escalated', 'Attention today'];
    const inChip = (c, ch) => ch === 'All' || (ch === 'Open' ? isOpen(c) : ch === 'Closed' ? !isOpen(c) : ch === 'Escalated' ? c.escalated : ch === 'Attention today' ? reasons(c).length > 0 : c.stage === ch);
    const deco = c => { const sl = slaLeft(c), id = idle(c);
      return Object.assign({}, c, { ref: this.ref(c), tone: this.tone(tones[c.stage]), prTone: this.tone(prT[c.priority]), estS: this.rwf(c.est), outS: this.rwf(out(c)), hIni: c.handler.split(' ').map(x => x[0]).join(''),
        actText: id === 0 ? 'Today' : id === 1 ? '1 day ago' : id + ' days ago', lastS: this.fmtS(c.last), actStyle: isOpen(c) && id >= 7 ? 'color:#A8261B;font-weight:600' : '',
        nextText: c.next, slaText: sl === null ? '—' : sl >= 3 ? 'On track' : sl < 0 ? Math.abs(sl) + 'd over' : sl + 'd left', slaStyle: sl === null ? 'color:#5B616B' : sl < 0 ? 'color:#A8261B' : sl < 3 ? 'color:#8A4B08' : 'color:#1E6B3A',
        rowStyle: c.id === s.qpId ? 'background:#E3EDF5' : '', select: () => this.setState({ qpId: c.id }) }); };
    const rows = base.filter(c => inChip(c, s.chip)).sort((a, b) => (isOpen(a) ? 0 : 1) - (isOpen(b) ? 0 : 1) || idle(b) - idle(a)).map(deco);
    const stChips = chipDefs.map(ch => ({ label: ch, count: base.filter(c => inChip(c, ch)).length, style: ch === s.chip ? this.pill(true, accent) : ch === 'Attention today' ? 'color:#8A4B08;border-color:#F3DDB5' : '', pick: () => this.setState({ chip: ch, sub: 'table' }) }));
    const openC = s.claims.filter(isOpen);
    const attnAll = openC.filter(c => reasons(c).length).sort((a, b) => (a.priority === 'High' ? 0 : 1) - (b.priority === 'High' ? 0 : 1) || idle(b) - idle(a));
    const attn = attnAll.slice(0, 4).map(c => ({ ref: this.ref(c), client: c.client, reason: reasons(c)[0], priority: c.priority, prTone: this.tone(prT[c.priority]), select: () => this.setState({ qpId: c.id, sub: 'table' }) }));
    const closedTat = s.claims.filter(c => c.closedOn).map(c => -this.dd(c.loss) + this.dd(c.closedOn));
    const offers = openC.filter(c => c.stage === 'Offer to review');
    const m = { open: openC.length, openSub: openC.filter(c => c.priority === 'High').length + ' high priority', outstanding: this.rwf(openC.reduce((a, c) => a + out(c), 0)), stale: openC.filter(c => idle(c) >= 7).length, offers: offers.length, offersSub: this.rwf(offers.reduce((a, c) => a + c.admitted, 0)) + ' total',
      paid: this.rwf(s.claims.reduce((a, c) => a + paid(c), 0) + 180e6), tat: '18 days' };
    const TI = [['All insurers', 18], ['Sanlam', 14], ['Britam', 17], ['Old Mutual', 15], ['Prime Insurance', 21], ['Radiant', 24], ['SONARWA', 26]];
    const tatIns = TI.map((x, i) => ({ name: x[0], days: x[1], bar: 'width:' + Math.round(x[1] / 30 * 100) + '%;background:' + (i === 0 ? '#5B616B' : x[1] > 20 ? '#eb6834' : '#2a78d6') }));
    const TC = [['Medical', 9], ['Motor', 19], ['Property', 27], ['Liability', 34], ['Marine', 22]];
    const tatCls = TC.map(x => ({ name: x[0], days: x[1], bar: 'width:' + Math.round(x[1] / 36 * 100) + '%;background:' + (x[1] > 25 ? '#eb6834' : '#2a78d6') }));
    const TS = [['Reported to insurer', 5, 7], ['Documents outstanding', 12, 10], ['Assessment', 11, 14], ['Offer to review', 2, 3], ['Awaiting settlement', 6, 7]];
    const tatStage = TS.map(x => ({ name: x[0], text: x[1] + ' / ' + x[2] + ' days', bar: 'width:' + Math.min(100, Math.round(x[1] / 14 * 100)) + '%;background:' + (x[1] > x[2] ? '#e34948' : '#1baf7a'), style: x[1] > x[2] ? 'color:#A8261B;font-weight:600' : '' }));
    // quick panel
    const qr = s.claims.find(c => c.id === s.qpId);
    let qp = {};
    if (qr) { const x = deco(qr); const pidx = ['Notified', 'Reported to insurer', 'Documents outstanding', 'Assessment', 'Offer to review', 'Awaiting settlement', 'Settled'].indexOf(qr.stage);
      const steps = [['FNOL logged', 0], ['Insurer notified', 1], ['Documents', 3], ['Assessment', 4], ['Settlement', 6]];
      const doneN = closedSt.indexOf(qr.stage) >= 0 ? 5 : steps.filter(st => pidx >= st[1]).length;
      const missing = qr.docs.filter(d => !d.got).length, sl = slaLeft(qr);
      qp = Object.assign(x, { lossF: this.fmtD(qr.loss), estF: this.rwfF(qr.est), outF: this.rwfF(out(qr)), prLabel: qr.priority + ' priority', actShort: isOpen(qr) && idle(qr) >= 7 ? idle(qr) + ' days no activity' : isOpen(qr) ? 'Active' : qr.stage, actTone: this.tone(isOpen(qr) && idle(qr) >= 7 ? 'red' : isOpen(qr) ? 'green' : 'grey'),
        progText: doneN + ' of 5 completed', prog: steps.map((st, i) => ({ label: st[0], style: i < doneN ? 'background:#1E6B3A;color:#FFFFFF' : 'background:#FFFFFF;border:1.5px solid #C9C5BA;color:#FFFFFF' })),
        docProgress: (qr.docs.length - missing) + ' of ' + qr.docs.length + ' received', docs: qr.docs.map((d, i) => ({ name: d.name, missing: !d.got, iconStyle: d.got ? 'color:#1E6B3A' : 'color:#C9C5BA', request: () => this.upd(qr.id, () => {}, 'Request for "' + d.name + '" sent to the client', 'Requested ' + d.name + ' from client') })),
        nextBox: sl !== null && sl < 0 ? 'background:#FBE9E7;color:#A8261B' : 'background:#FCF0DC;color:#8A4B08', nextDue: sl === null ? 'Closed' : sl < 0 ? 'Stage target missed by ' + Math.abs(sl) + ' days' : 'Due in ' + sl + ' days', recent: qr.timeline.slice(0, 3) }); }
    const qa = { log: () => this.setState({ view: 'detail', selId: qr.id, tab: 'timeline' }), upload: () => this.setState({ view: 'detail', selId: qr.id, tab: 'docs' }),
      chase: () => qr && this.upd(qr.id, () => {}, 'Chase email sent to ' + qr.insurer, 'Chased ' + qr.insurer + ' for an update'),
      update: () => qr && this.upd(qr.id, () => {}, 'Status update emailed to ' + qr.client, 'Status update sent to client'),
      escalate: () => qr && this.upd(qr.id, x => { x.escalated = true; x.priority = 'High'; }, 'Escalated to Aline Mukamana', 'Claim escalated to the team manager'),
      full: () => this.setState({ view: 'detail', selId: qr.id, tab: 'docs' }) };
    // register form
    const nf = s.nf || this.blank(), pols = s.policies[nf.client] || [];
    const polList = pols.map(p => ({ num: p[0], cls: p[1], insurer: p[2], style: p[0] === nf.policy ? 'background:#E3EDF5;color:#174766;border-color:' + accent : '', pick: () => this.setState({ nf: Object.assign({}, nf, { policy: p[0] }) }) }));
    const selPol = pols.find(p => p[0] === nf.policy);
    let coverMsg = { show: false };
    if (selPol && nf.loss) coverMsg = nf.loss >= selPol[3] && nf.loss <= selPol[4] ? { show: true, text: 'Loss date is within the policy period (' + this.fmtD(selPol[3]) + ' to ' + this.fmtD(selPol[4]) + ').', style: 'background:#E4F2E8;color:#1E6B3A' } : { show: true, text: 'Loss date is outside the policy period (' + this.fmtD(selPol[3]) + ' to ' + this.fmtD(selPol[4]) + '). The insurer may decline cover.', style: 'background:#FBE9E7;color:#A8261B' };
    const on = {}; Object.keys(this.blank()).forEach(k => on[k] = e => { const fx = Object.assign({}, this.state.nf || this.blank()); fx[k] = this.val(e); if (k === 'client') fx.policy = (this.state.policies[fx.client][0] || [''])[0]; const er = Object.assign({}, this.state.er); delete er[k]; this.setState({ nf: fx, er: er }); });
    const er = {}, es = {}; ['loss', 'est', 'desc', 'notified', 'item', 'reporter'].forEach(k => { er[k] = s.er[k] || ''; es[k] = s.er[k] ? 'border-color:#A8261B' : ''; });
    // detail
    const raw = s.claims.find(c => c.id === s.selId);
    let c = {}, stages = [], tabs = [];
    if (raw) { const closed = !isOpen(raw), idx = flow.indexOf(raw.stage), next = !closed && idx < flow.length - 1 ? flow[idx + 1] : '';
      const docsMissing = raw.docs.filter(d => !d.got).length; let hint = '';
      if (next === 'Assessment' && docsMissing) hint = 'Collect the remaining ' + docsMissing + ' document(s) before moving to Assessment.';
      if (next === 'Offer to review' && !raw.admitted) hint = 'Enter the insurer\'s admitted amount (Payments tab) before moving to Offer to review.';
      const got = raw.docs.filter(d => d.got).length;
      c = Object.assign(deco(raw), { insRef: raw.insRef || 'not yet assigned', lossF: this.fmtD(raw.loss), estF: this.rwf(raw.est), admF: raw.admitted ? this.rwf(raw.admitted) : 'Pending', paidF: this.rwf(paid(raw)), outF: this.rwf(out(raw)),
        isOpen: !closed, closed: closed, stageLower: raw.stage.toLowerCase(), nextStage: next, canAdvance: !!next && next !== 'Settled', advanceBlocked: !!hint, advanceHint: hint,
        actLong: closed ? raw.stage : idle(raw) >= 7 ? 'No activity for ' + idle(raw) + ' days' : 'Last activity ' + this.fmtS(raw.last), actTone: this.tone(closed ? tones[raw.stage] : idle(raw) >= 7 ? 'red' : 'grey'), docProgress: got + ' of ' + raw.docs.length + ' received',
        docs: raw.docs.map((d, i) => ({ name: d.name, iconStyle: d.got ? 'color:#1E6B3A' : 'color:#C9C5BA', statusText: d.got ? 'Received' : 'Outstanding', tone: this.tone(d.got ? 'green' : 'amber'), action: d.got ? 'Undo' : 'Mark received', toggle: () => this.upd(raw.id, x => { x.docs[i].got = !x.docs[i].got; }, d.got ? null : d.name + ' received', d.got ? d.name + ' marked outstanding' : d.name + ' received') })),
        facts: [{ l: 'Loss type', v: raw.type }, { l: 'Insured item, plate or member', v: raw.item || '—' }, { l: 'Date notified', v: this.fmtD(raw.notified || raw.loss) }, { l: 'Reported by', v: raw.reporter || '—' }, { l: 'Third party involved', v: raw.third ? 'Yes' : 'No' }, { l: 'Description', v: raw.desc }],
        payments: raw.payments.map(p => Object.assign({}, p, { dateF: this.fmtS(p.date), amountF: this.rwfF(p.amount) })), noPayments: raw.payments.length === 0,
        parties: raw.parties.map((p, i) => Object.assign({}, p, { remove: () => this.upd(raw.id, x => x.parties.splice(i, 1), 'Party removed') })),
        closeHint: s.cf.outcome === 'Settled' ? (out(raw) > 0 ? this.rwfF(out(raw)) + ' is still outstanding. Record the final payment first, or close with a summary.' : 'All money is paid. Ready to close.') : 'The client is told the outcome by email.', cantClose: !s.cf.reason.trim() });
      stages = (closed && raw.stage !== 'Settled' ? flow.slice(0, 6).concat([raw.stage]) : flow).map((st, i) => ({ label: st, style: closed ? (st === raw.stage ? 'background:' + (raw.stage === 'Settled' ? '#1E6B3A' : '#A8261B') + ';color:#FFFFFF' : 'background:#E4F2E8;color:#1E6B3A') : i < idx ? 'background:#E4F2E8;color:#1E6B3A' : i === idx ? 'background:' + accent + ';color:#FFFFFF;font-weight:600' : 'background:#ECEAE3;color:#5B616B' }));
      tabs = [['docs', 'Documents · ' + got + '/' + raw.docs.length], ['money', 'Payments and reserve'], ['parties', 'Parties · ' + raw.parties.length], ['timeline', 'Timeline and notes'], ['close', 'Close claim']].map(t => ({ label: t[1], style: this.tabSt(t[0] === s.tab, accent), pick: () => this.setState({ tab: t[0] }) })); }
    const tab = {}; ['docs', 'money', 'parties', 'timeline', 'close'].forEach(t => tab[t] = s.tab === t);
    const setObj = (key, k) => e => this.setState({ [key]: Object.assign({}, this.state[key], { [k]: this.val(e) }) });
    return {
      accent, toast: s.toast, v: { list: s.view === 'list', form: s.view === 'form', detail: s.view === 'detail' && !!raw },
      m, k: { open: () => this.setState({ chip: 'Open', sub: 'table' }), stale: () => this.setState({ f: Object.assign({}, s.f, { idle: '7' }), chip: 'Open', sub: 'table' }), offer: () => this.setState({ chip: 'Offer to review', sub: 'table' }), tat: () => this.setState({ sub: 'tat' }), attn: () => this.setState({ chip: 'Attention today', sub: 'table' }) },
      attn, attnCount: attnAll.length, views: [['table', 'Claims list'], ['tat', 'Turnaround analysis']].map(x => ({ label: x[1], style: x[0] === s.sub ? 'background:#FFFFFF;color:' + accent + ';font-weight:600' : 'background:transparent;color:#5B616B', pick: () => this.setState({ sub: x[0] }) })),
      showTable: s.sub === 'table', showTat: s.sub === 'tat', tatIns, tatCls, tatStage,
      q: s.q, setQ: e => this.setState({ q: this.val(e) }), f: s.f, fon: { handler: setObj('f', 'handler'), insurer: setObj('f', 'insurer'), cls: setObj('f', 'cls'), priority: setObj('f', 'priority'), idle: setObj('f', 'idle') },
      clearAll: () => this.setState({ f: { handler: '', insurer: '', cls: '', priority: '', idle: '' }, q: '', chip: 'All' }), stChips, rows, none: rows.length === 0, rowsCount: rows.length, totalCount: s.claims.length,
      exportList: () => this.flash('Claims list exported (Excel), ' + rows.length + ' rows'),
      qpOpen: !!qr && s.view === 'list', qp, qa, closeQp: () => this.setState({ qpId: null }),
      newClaim: () => this.setState({ view: 'form', nf: this.blank(), er: {}, qpId: null }), toList: () => this.setState({ view: 'list' }),
      nf, on, polList, coverMsg, er, es, previewDocs: this.docsFor(nf.type),
      saveClaim: () => { const e = {}; if (!nf.loss) e.loss = 'Required'; else if (nf.loss > '2026-09-24') e.loss = 'Cannot be in the future'; if (!Number(nf.est)) e.est = 'Required'; if (!nf.desc.trim()) e.desc = 'Describe what happened';
        if (Object.keys(e).length) { this.setState({ er: e }); return this.flash('Please complete the highlighted fields'); }
        const p = pols.find(x => x[0] === nf.policy) || pols[0]; const id = s.nextId; const rep = nf.report === 'yes';
        const cl = { id: id, client: nf.client, title: nf.type + (nf.item ? ', ' + nf.item : ''), type: nf.type, item: nf.item, policy: p[0], cls: p[1], insurer: p[2], insRef: '', loss: nf.loss, notified: nf.notified, stage: rep ? 'Reported to insurer' : 'Notified', stageSince: '2026-09-24', est: Number(nf.est), admitted: 0, excess: 0, handler: nf.handler, last: '2026-09-24', priority: nf.priority, reporter: nf.reporter, third: nf.third, desc: nf.desc, closeReason: '', escalated: false, closedOn: '', next: rep ? 'Await insurer acknowledgement' : 'Collect documents',
          docs: this.docsFor(nf.type).map(n => ({ name: n, got: false })), payments: [], parties: [], timeline: (rep ? [{ when: '24 Sep', who: 'System', what: 'Loss notification emailed to ' + p[2] }] : []).concat([{ when: '24 Sep', who: 'Kevin Rumanyika', what: 'Claim registered. Follow-up task created for ' + nf.handler }]) };
        this.setState({ claims: [cl].concat(s.claims), nextId: id + 1, view: 'detail', selId: id, tab: 'docs', chip: 'Open' }); this.flash('CLM-0' + id + ' registered' + (rep ? ' and reported to ' + p[2] : '')); },
      c, stages, tabs, tab, newDoc: s.newDoc, note: s.note, pf: s.pf, ptf: s.ptf, cf: s.cf,
      pon: { type: setObj('pf', 'type'), to: setObj('pf', 'to'), amount: setObj('pf', 'amount') }, pton: { role: setObj('ptf', 'role'), name: setObj('ptf', 'name'), contact: setObj('ptf', 'contact') }, con: { outcome: setObj('cf', 'outcome'), reason: setObj('cf', 'reason') },
      setNewDoc: e => this.setState({ newDoc: this.val(e) }), setNote: e => this.setState({ note: this.val(e) }),
      addDoc: () => { const n = s.newDoc.trim(); if (!n) return; this.upd(raw.id, x => x.docs.push({ name: n, got: false }), n + ' added to the checklist', 'Document requested: ' + n); this.setState({ newDoc: '' }); },
      addNote: () => { const n = s.note.trim(); if (!n) return; this.upd(raw.id, () => {}, 'Note added', n); this.setState({ note: '' }); },
      chase: () => this.upd(raw.id, () => {}, 'Chase email sent to ' + (raw ? raw.insurer : ''), 'Chased ' + (raw ? raw.insurer : '') + ' for an update'),
      advance: () => { const nx = c.nextStage; this.upd(raw.id, x => { x.stage = nx; x.stageSince = '2026-09-24'; }, 'Moved to ' + nx, 'Moved to ' + nx); },
      setAdmitted: e => this.upd(raw.id, x => { x.admitted = Number(this.val(e)); }), setExcess: e => this.upd(raw.id, x => { x.excess = Number(this.val(e)); }),
      addPayment: () => { const a = Number(s.pf.amount); if (!a) return this.flash('Enter an amount'); this.upd(raw.id, x => x.payments.push({ date: '2026-09-24', type: s.pf.type, to: s.pf.to, amount: a }), this.rwfF(a) + ' payment recorded', s.pf.type + ' of ' + this.rwfF(a) + ' to ' + s.pf.to.toLowerCase()); this.setState({ pf: Object.assign({}, s.pf, { amount: '' }) }); },
      addParty: () => { const p = s.ptf; if (!p.name.trim()) return this.flash('Add a name'); this.upd(raw.id, x => x.parties.push({ role: p.role, name: p.name, contact: p.contact }), p.role + ' added', p.role + ' added: ' + p.name); this.setState({ ptf: { role: 'Assessor', name: '', contact: '' } }); },
      closeClaim: () => { const o = s.cf.outcome; this.upd(raw.id, x => { x.stage = o; x.closeReason = s.cf.reason; x.closedOn = '2026-09-24'; x.next = '—'; }, 'Claim ' + o.toLowerCase() + ' and closed', 'Claim closed as ' + o + ': ' + s.cf.reason); this.setState({ cf: { outcome: 'Settled', reason: '' } }); },
      reopen: () => this.upd(raw.id, x => { x.stage = 'Assessment'; x.closeReason = ''; x.closedOn = ''; x.stageSince = '2026-09-24'; }, 'Claim reopened', 'Claim reopened')
    };
  }

  view(V) {
    return (
      <>
      <div className="w-full h-screen flex font-sans text-[#1B1F24] bg-[#F4F3EF] overflow-hidden relative">
        <Sidebar active="claims" accent={V.accent} />
        <div className="grow flex flex-col min-w-0">
          <Topbar accent={V.accent} />
          <main className="grow p-[24px_28px] box-border flex flex-col gap-[18px] min-h-0 overflow-auto">
            {V.v?.list ? (
              <>
                <div className="flex items-end justify-between">
                  <div className="flex flex-col gap-[4px]">
                    <h1 className="m-0 text-[26px] font-semibold">
                      Claims
                    </h1>
                    <div className="text-[14px] text-[#5B616B]">
                      First notice of loss, insurer follow-up, documents, reserves and settlements.
                    </div>
                  </div>
                  <div className="flex gap-[8px]">
                    <button onClick={V.exportList}>
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M12 4v12M7 11l5 5 5-5M4 20h16" />
                      </svg>
                      Export
                    </button>
                    <button onClick={V.newClaim} className="text-[#FFFFFF]" style={css(`background: ${V.accent ?? ''}; border-color: ${V.accent ?? ''}`)}>
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M12 5v14M5 12h14" />
                      </svg>
                      Register claim
                    </button>
                  </div>
                </div>
                <div className="grid grid-cols-[repeat(6,minmax(0,1fr))] gap-[10px]">
                  <button onClick={V.k?.open} className="h-auto p-[14px_16px] text-left font-normal whitespace-normal items-start justify-start bg-[#FFFFFF] border border-[#DEDBD2] rounded-[12px] flex gap-[12px] min-w-0">
                    <span className="w-[36px] h-[36px] shrink-0 rounded-[10px] bg-[#E3EDF5] text-[#174766] flex items-center justify-center">
                      <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M7 3h7l5 5v13H7z" />
                        <path d="M14 3v5h5" />
                      </svg>
                    </span>
                    <span className="flex flex-col gap-[2px] min-w-0">
                      <span className="text-[12px] font-medium text-[#5B616B]">
                        Open claims
                      </span>
                      <span className="text-[21px] font-semibold tracking-[-0.01em] text-[#1B1F24] whitespace-nowrap">
                        {V.m?.open}
                      </span>
                      <span className="text-[12px] text-[#5B616B]">
                        {V.m?.openSub}
                      </span>
                    </span>
                  </button>
                  <div className="p-[14px_16px] bg-[#FFFFFF] border border-[#DEDBD2] rounded-[12px] flex gap-[12px] min-w-0">
                    <span className="w-[36px] h-[36px] shrink-0 rounded-[10px] bg-[#FCF0DC] text-[#8A4B08] flex items-center justify-center">
                      <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <ellipse cx="12" cy="6" rx="7" ry="3" />
                        <path d="M5 6v6c0 1.7 3.1 3 7 3s7-1.3 7-3V6M5 12v6c0 1.7 3.1 3 7 3s7-1.3 7-3v-6" />
                      </svg>
                    </span>
                    <span className="flex flex-col gap-[2px] min-w-0">
                      <span className="text-[12px] font-medium text-[#5B616B]">
                        Outstanding reserve
                      </span>
                      <span className="text-[21px] font-semibold tracking-[-0.01em] text-[#1B1F24] whitespace-nowrap">
                        {V.m?.outstanding}
                      </span>
                      <span className="text-[12px] text-[#5B616B]">
                        Admitted less paid
                      </span>
                    </span>
                  </div>
                  <button onClick={V.k?.stale} className="h-auto p-[14px_16px] text-left font-normal whitespace-normal items-start justify-start bg-[#FFFFFF] border border-[#DEDBD2] rounded-[12px] flex gap-[12px] min-w-0">
                    <span className="w-[36px] h-[36px] shrink-0 rounded-[10px] bg-[#FBE9E7] text-[#A8261B] flex items-center justify-center">
                      <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M12 3l10 18H2z" />
                        <path d="M12 10v4M12 17v.5" />
                      </svg>
                    </span>
                    <span className="flex flex-col gap-[2px] min-w-0">
                      <span className="text-[12px] font-medium text-[#5B616B]">
                        No activity 7+ days
                      </span>
                      <span className="text-[21px] font-semibold tracking-[-0.01em] text-[#1B1F24] whitespace-nowrap">
                        {V.m?.stale}
                      </span>
                      <span className="text-[12px] text-[#5B616B]">
                        View claims
                      </span>
                    </span>
                  </button>
                  <button onClick={V.k?.offer} className="h-auto p-[14px_16px] text-left font-normal whitespace-normal items-start justify-start bg-[#FFFFFF] border border-[#DEDBD2] rounded-[12px] flex gap-[12px] min-w-0">
                    <span className="w-[36px] h-[36px] shrink-0 rounded-[10px] bg-[#EEE8F6] text-[#5B3F8C] flex items-center justify-center">
                      <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <rect x="5" y="4" width="14" height="17" rx="2" />
                        <path d="M9 4h6v3H9zM9 12h6M9 16h4" />
                      </svg>
                    </span>
                    <span className="flex flex-col gap-[2px] min-w-0">
                      <span className="text-[12px] font-medium text-[#5B616B]">
                        Offers awaiting decision
                      </span>
                      <span className="text-[21px] font-semibold tracking-[-0.01em] text-[#1B1F24] whitespace-nowrap">
                        {V.m?.offers}
                      </span>
                      <span className="text-[12px] text-[#5B616B]">
                        {V.m?.offersSub}
                      </span>
                    </span>
                  </button>
                  <div className="p-[14px_16px] bg-[#FFFFFF] border border-[#DEDBD2] rounded-[12px] flex gap-[12px] min-w-0">
                    <span className="w-[36px] h-[36px] shrink-0 rounded-[10px] bg-[#E4F2E8] text-[#1E6B3A] flex items-center justify-center">
                      <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M12 4v12M7 11l5 5 5-5M4 20h16" />
                      </svg>
                    </span>
                    <span className="flex flex-col gap-[2px] min-w-0">
                      <span className="text-[12px] font-medium text-[#5B616B]">
                        Paid this year
                      </span>
                      <span className="text-[21px] font-semibold tracking-[-0.01em] text-[#1B1F24] whitespace-nowrap">
                        {V.m?.paid}
                      </span>
                      <span className="text-[12px] text-[#5B616B]">
                        To clients and repairers
                      </span>
                    </span>
                  </div>
                  <button onClick={V.k?.tat} className="h-auto p-[14px_16px] text-left font-normal whitespace-normal items-start justify-start bg-[#FFFFFF] border border-[#DEDBD2] rounded-[12px] flex gap-[12px] min-w-0">
                    <span className="w-[36px] h-[36px] shrink-0 rounded-[10px] bg-[#E3EDF5] text-[#174766] flex items-center justify-center">
                      <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <circle cx="12" cy="12" r="9" />
                        <path d="M12 7v5l3 2" />
                      </svg>
                    </span>
                    <span className="flex flex-col gap-[2px] min-w-0">
                      <span className="text-[12px] font-medium text-[#5B616B]">
                        Average turnaround
                      </span>
                      <span className="text-[21px] font-semibold tracking-[-0.01em] text-[#1B1F24] whitespace-nowrap">
                        {V.m?.tat}
                      </span>
                      <span className="text-[12px] text-[#5B616B]">
                        Notification to settlement
                      </span>
                    </span>
                  </button>
                </div>
                <div className="bg-[#FCF0DC] rounded-[12px] p-[12px_14px] flex flex-col gap-[10px]">
                  <div className="flex items-center gap-[8px] text-[#8A4B08]">
                    <span>
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M6 16v-5a6 6 0 0 1 12 0v5l2 2H4z" />
                        <path d="M10 20a2 2 0 0 0 4 0" />
                      </svg>
                    </span>
                    <span className="text-[15px] font-semibold grow">
                      {"Claims requiring attention today ("}{V.attnCount}{")"}
                    </span>
                    <button onClick={V.k?.attn} className="h-[30px] border-0 bg-transparent text-[#8A4B08]">
                      {"View all "}
                      <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M9 6l6 6-6 6" />
                      </svg>
                    </button>
                  </div>
                  <div className="grid grid-cols-[repeat(4,minmax(0,1fr))] gap-[10px]">
                    {(V.attn || []).map((_a, _a_i) => (
                      <React.Fragment key={_a_i}>
                        <button onClick={_a?.select} className="h-auto p-[10px_12px] bg-[#FFFFFF] border border-[#F3DDB5] rounded-[10px] flex-col items-stretch gap-[3px] text-left font-normal whitespace-normal">
                          <span className="flex justify-between items-center">
                            <span className="font-mono text-[#1F5F8B] text-[12px] font-semibold">
                              {_a?.ref}
                            </span>
                            <span className="text-[11px] font-semibold p-[2px_8px] rounded-[6px] whitespace-nowrap" style={css(`${_a?.prTone ?? ''}`)}>
                              {_a?.priority}
                            </span>
                          </span>
                          <span className="text-[13px] text-[#A8261B] font-semibold">
                            {_a?.reason}
                          </span>
                          <span className="text-[12px] text-[#5B616B]">
                            {_a?.client}
                          </span>
                        </button>
                      </React.Fragment>
                    ))}
                  </div>
                </div>
                <div className="flex gap-[8px] items-center flex-wrap">
                  <div role="tablist" aria-label="View" className="flex bg-[#ECEAE3] rounded-[10px] p-[3px] gap-[2px]">
                    {(V.views || []).map((_vw, _vw_i) => (
                      <React.Fragment key={_vw_i}>
                        <button role="tab" onClick={_vw?.pick} className="h-[32px] border-0" style={css(`${_vw?.style ?? ''}`)}>
                          {_vw?.label}
                        </button>
                      </React.Fragment>
                    ))}
                  </div>
                  <input type="search" value={V.q ?? ''} onChange={V.setQ} placeholder="Search claim no., client, policy, plate or loss type" aria-label="Search claims" className="grow h-[36px]" />
                </div>
                <div className="grid grid-cols-[repeat(5,minmax(0,1fr))_auto] gap-[10px] items-end">
                  <label className="text-[12px]">
                    Handler
                    <select value={V.f?.handler ?? ''} onChange={V.fon?.handler} className="h-[34px]">
                      <option value="">
                        All
                      </option>
                      <option>
                        Jane Kariuki
                      </option>
                      <option>
                        Alex Mugisha
                      </option>
                      <option>
                        Kevin Rumanyika
                      </option>
                    </select>
                  </label>
                  <label className="text-[12px]">
                    Insurer
                    <select value={V.f?.insurer ?? ''} onChange={V.fon?.insurer} className="h-[34px]">
                      <option value="">
                        All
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
                    Insurance class
                    <select value={V.f?.cls ?? ''} onChange={V.fon?.cls} className="h-[34px]">
                      <option value="">
                        All
                      </option>
                      <option>
                        Motor
                      </option>
                      <option>
                        Property
                      </option>
                      <option>
                        Medical
                      </option>
                      <option>
                        Liability
                      </option>
                      <option>
                        Marine
                      </option>
                      <option>
                        Agriculture
                      </option>
                    </select>
                  </label>
                  <label className="text-[12px]">
                    Priority
                    <select value={V.f?.priority ?? ''} onChange={V.fon?.priority} className="h-[34px]">
                      <option value="">
                        All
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
                  <label className="text-[12px]">
                    Inactivity
                    <select value={V.f?.idle ?? ''} onChange={V.fon?.idle} className="h-[34px]">
                      <option value="">
                        All claims
                      </option>
                      <option value="7">
                        No activity 7+ days
                      </option>
                      <option value="14">
                        No activity 14+ days
                      </option>
                    </select>
                  </label>
                  <button onClick={V.clearAll} className="h-[34px]">
                    Clear all
                  </button>
                </div>
                {V.showTable ? (
                  <>
                    <div className="flex gap-[6px] flex-wrap">
                      {(V.stChips || []).map((_sc, _sc_i) => (
                        <React.Fragment key={_sc_i}>
                          <button onClick={_sc?.pick} className="h-[30px] rounded-[16px]" style={css(`${_sc?.style ?? ''}`)}>
                            {_sc?.label}
                            <span className="text-[11px] opacity-[0.8]">
                              {_sc?.count}
                            </span>
                          </button>
                        </React.Fragment>
                      ))}
                    </div>
                    <div className="bg-[#FFFFFF] border border-[#DEDBD2] rounded-[12px] overflow-hidden">
                      <div className="grid grid-cols-[96px_minmax(0,1.4fr)_minmax(0,1fr)_40px_140px_86px_100px_100px_104px_minmax(0,1fr)_60px] gap-[8px] p-[9px_14px] text-[12px] font-medium text-[#5B616B] bg-[#F4F3EF]">
                        <span>
                          Claim no.
                        </span>
                        <span>
                          Client and loss
                        </span>
                        <span>
                          Policy
                        </span>
                        <span />
                        <span>
                          Stage
                        </span>
                        <span>
                          Priority
                        </span>
                        <span>
                          Estimated
                        </span>
                        <span>
                          Outstanding
                        </span>
                        <span>
                          Last activity
                        </span>
                        <span>
                          Next action
                        </span>
                        <span>
                          SLA
                        </span>
                      </div>
                      {(V.rows || []).map((_c, _c_i) => (
                        <React.Fragment key={_c_i}>
                          <button onClick={_c?.select} className="w-full h-auto border-0 border-t border-t-[#DEDBD2] rounded-[0] p-[9px_14px] grid grid-cols-[96px_minmax(0,1.4fr)_minmax(0,1fr)_40px_140px_86px_100px_100px_104px_minmax(0,1fr)_60px] gap-[8px] items-center text-left font-normal text-[12px] whitespace-normal" style={css(`${_c?.rowStyle ?? ''}`)}>
                            <span className="font-mono text-[#1F5F8B] font-semibold">
                              {_c?.ref}
                            </span>
                            <span>
                              <span className="block font-semibold text-[13px]">
                                {_c?.client}
                              </span>
                              <span className="block text-[#5B616B]">
                                {_c?.title}
                              </span>
                            </span>
                            <span>
                              <span className="block">
                                {_c?.cls}
                              </span>
                              <span className="block text-[#5B616B]">
                                {_c?.insurer}
                              </span>
                            </span>
                            <span title={_c?.handler} className="w-[28px] h-[28px] rounded-full bg-[#ECEAE3] text-[10px] font-semibold flex items-center justify-center">
                              {_c?.hIni}
                            </span>
                            <span>
                              <span className="text-[11px] font-semibold p-[2px_8px] rounded-[6px] whitespace-nowrap" style={css(`${_c?.tone ?? ''}`)}>
                                {_c?.stage}
                              </span>
                            </span>
                            <span>
                              <span className="text-[11px] font-semibold p-[2px_8px] rounded-[6px] whitespace-nowrap" style={css(`${_c?.prTone ?? ''}`)}>
                                {_c?.priority}
                              </span>
                            </span>
                            <span>
                              {_c?.estS}
                            </span>
                            <span>
                              {_c?.outS}
                            </span>
                            <span style={css(`${_c?.actStyle ?? ''}`)}>
                              {_c?.actText}
                              <span className="block text-[#5B616B] font-normal">
                                {_c?.lastS}
                              </span>
                            </span>
                            <span className="text-[#1F5F8B]">
                              {_c?.nextText}
                            </span>
                            <span className="font-semibold" style={css(`${_c?.slaStyle ?? ''}`)}>
                              {_c?.slaText}
                            </span>
                          </button>
                        </React.Fragment>
                      ))}
                      {V.none ? (
                        <>
                          <div className="p-[32px] text-center text-[#5B616B] border-t border-t-[#DEDBD2]">
                            No claims match these filters.
                          </div>
                        </>
                      ) : null}
                      <div className="p-[9px_14px] border-t border-t-[#DEDBD2] text-[12px] text-[#5B616B]">
                        {"Showing "}{V.rowsCount}{" of "}{V.totalCount}{" claims"}
                      </div>
                    </div>
                  </>
                ) : null}
                {V.showTat ? (
                  <>
                    <div className="grid grid-cols-[repeat(3,minmax(0,1fr))] gap-[14px]">
                      <div className="bg-[#FFFFFF] border border-[#DEDBD2] rounded-[12px] p-[14px_16px] flex flex-col gap-[8px]">
                        <h2 className="m-0 text-[15px] font-semibold">
                          Average turnaround by insurer
                        </h2>
                        <div className="text-[12px] text-[#5B616B]">
                          Days from notification to settlement, closed claims this year
                        </div>
                        {(V.tatIns || []).map((_ti, _ti_i) => (
                          <React.Fragment key={_ti_i}>
                            <div className="grid grid-cols-[110px_minmax(0,1fr)_60px] gap-[8px] items-center text-[12px]">
                              <span>
                                {_ti?.name}
                              </span>
                              <span className="h-[12px] bg-[#ECEAE3] rounded-[3px] block">
                                <span className="block h-[12px] rounded-[3px]" style={css(`${_ti?.bar ?? ''}`)} />
                              </span>
                              <span className="text-right font-semibold">
                                {_ti?.days}{" days"}
                              </span>
                            </div>
                          </React.Fragment>
                        ))}
                      </div>
                      <div className="bg-[#FFFFFF] border border-[#DEDBD2] rounded-[12px] p-[14px_16px] flex flex-col gap-[8px]">
                        <h2 className="m-0 text-[15px] font-semibold">
                          Average turnaround by class
                        </h2>
                        <div className="text-[12px] text-[#5B616B]">
                          Same period
                        </div>
                        {(V.tatCls || []).map((_ti, _ti_i) => (
                          <React.Fragment key={_ti_i}>
                            <div className="grid grid-cols-[110px_minmax(0,1fr)_60px] gap-[8px] items-center text-[12px]">
                              <span>
                                {_ti?.name}
                              </span>
                              <span className="h-[12px] bg-[#ECEAE3] rounded-[3px] block">
                                <span className="block h-[12px] rounded-[3px]" style={css(`${_ti?.bar ?? ''}`)} />
                              </span>
                              <span className="text-right font-semibold">
                                {_ti?.days}{" days"}
                              </span>
                            </div>
                          </React.Fragment>
                        ))}
                      </div>
                      <div className="bg-[#FFFFFF] border border-[#DEDBD2] rounded-[12px] p-[14px_16px] flex flex-col gap-[8px]">
                        <h2 className="m-0 text-[15px] font-semibold">
                          Time spent in each stage
                        </h2>
                        <div className="text-[12px] text-[#5B616B]">
                          Average days against the service target
                        </div>
                        {(V.tatStage || []).map((_ts, _ts_i) => (
                          <React.Fragment key={_ts_i}>
                            <div className="grid grid-cols-[140px_minmax(0,1fr)_80px] gap-[8px] items-center text-[12px]">
                              <span>
                                {_ts?.name}
                              </span>
                              <span className="h-[12px] bg-[#ECEAE3] rounded-[3px] block relative">
                                <span className="block h-[12px] rounded-[3px]" style={css(`${_ts?.bar ?? ''}`)} />
                              </span>
                              <span className="text-right" style={css(`${_ts?.style ?? ''}`)}>
                                {_ts?.text}
                              </span>
                            </div>
                          </React.Fragment>
                        ))}
                      </div>
                    </div>
                  </>
                ) : null}
              </>
            ) : null}
            {V.v?.form ? (
              <>
                <div className="flex items-end justify-between">
                  <div className="flex flex-col gap-[4px]">
                    <button onClick={V.toList} className="h-auto p-0 border-0 bg-transparent text-[#1F5F8B] self-start">
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M15 6l-6 6 6 6" />
                      </svg>
                      All claims
                    </button>
                    <h1 className="m-0 text-[26px] font-semibold">
                      Register a claim
                    </h1>
                    <div className="text-[14px] text-[#5B616B]">
                      The loss type sets the document checklist. A follow-up task is created for the handler.
                    </div>
                  </div>
                  <div className="flex gap-[8px]">
                    <button onClick={V.toList}>
                      Cancel
                    </button>
                    <button onClick={V.saveClaim} className="text-[#FFFFFF]" style={css(`background: ${V.accent ?? ''}; border-color: ${V.accent ?? ''}`)}>
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <circle cx="12" cy="12" r="9" />
                        <path d="M8 12l3 3 5-6" />
                      </svg>
                      Register claim
                    </button>
                  </div>
                </div>
                <div className="grid grid-cols-[minmax(0,1fr)_340px] gap-[16px] items-start">
                  <div className="flex flex-col gap-[16px]">
                    <div className="bg-[#FFFFFF] border border-[#DEDBD2] rounded-[12px] p-[18px]">
                      <h2 className="m-[0_0_12px] text-[16px] font-semibold">
                        Policy
                      </h2>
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
                            City Hotels Group
                          </option>
                          <option>
                            Kigali Estates Ltd
                          </option>
                          <option>
                            Akagera Resort
                          </option>
                        </select>
                      </label>
                      <div className="flex flex-col gap-[6px] mt-[12px]">
                        <span className="text-[13px] text-[#5B616B]">
                          {"Policy "}
                          <span className="text-[#A8261B]">
                            *
                          </span>
                        </span>
                        <div className="flex gap-[8px] flex-wrap">
                          {(V.polList || []).map((_pl, _pl_i) => (
                            <React.Fragment key={_pl_i}>
                              <button onClick={_pl?.pick} className="h-auto p-[10px_14px] flex-col items-start gap-[2px]" style={css(`${_pl?.style ?? ''}`)}>
                                <span>
                                  {_pl?.cls}{" \u00b7 "}{_pl?.insurer}
                                </span>
                                <span className="text-[12px] font-normal font-mono">
                                  {_pl?.num}
                                </span>
                              </button>
                            </React.Fragment>
                          ))}
                        </div>
                      </div>
                      {V.coverMsg?.show ? (
                        <>
                          <div className="mt-[12px] text-[13px] p-[10px_12px] rounded-[8px]" style={css(`${V.coverMsg?.style ?? ''}`)}>
                            {V.coverMsg?.text}
                          </div>
                        </>
                      ) : null}
                    </div>
                    <div className="bg-[#FFFFFF] border border-[#DEDBD2] rounded-[12px] p-[18px]">
                      <h2 className="m-[0_0_12px] text-[16px] font-semibold">
                        What happened
                      </h2>
                      <div className="grid grid-cols-[repeat(3,minmax(0,1fr))] gap-y-[12px] gap-x-[16px]">
                        <label>
                          Loss type
                          <select value={V.nf?.type ?? ''} onChange={V.on?.type}>
                            <option>
                              Motor accident
                            </option>
                            <option>
                              Theft
                            </option>
                            <option>
                              Fire
                            </option>
                            <option>
                              Water damage
                            </option>
                            <option>
                              Cargo damage
                            </option>
                            <option>
                              Medical (inpatient)
                            </option>
                            <option>
                              Liability
                            </option>
                          </select>
                        </label>
                        <label>
                          <span>
                            {"Date of loss "}
                            <span className="text-[#A8261B]">
                              *
                            </span>
                          </span>
                          <input type="date" value={V.nf?.loss ?? ''} onChange={V.on?.loss} placeholder="" style={css(`${V.es?.loss ?? ''}`)} />
                          {V.er?.loss ? (
                            <>
                              <span className="text-[12px] text-[#A8261B]">
                                {V.er?.loss}
                              </span>
                            </>
                          ) : null}
                        </label>
                        <label>
                          <span>
                            Date notified
                          </span>
                          <input type="date" value={V.nf?.notified ?? ''} onChange={V.on?.notified} placeholder="" style={css(`${V.es?.notified ?? ''}`)} />
                          {V.er?.notified ? (
                            <>
                              <span className="text-[12px] text-[#A8261B]">
                                {V.er?.notified}
                              </span>
                            </>
                          ) : null}
                        </label>
                        <label>
                          <span>
                            Insured item, plate or member
                          </span>
                          <input type="text" value={V.nf?.item ?? ''} onChange={V.on?.item} placeholder="e.g. RAD 214 B" style={css(`${V.es?.item ?? ''}`)} />
                          {V.er?.item ? (
                            <>
                              <span className="text-[12px] text-[#A8261B]">
                                {V.er?.item}
                              </span>
                            </>
                          ) : null}
                        </label>
                        <label>
                          <span>
                            {"Estimated amount (RWF) "}
                            <span className="text-[#A8261B]">
                              *
                            </span>
                          </span>
                          <input type="number" value={V.nf?.est ?? ''} onChange={V.on?.est} placeholder="" style={css(`${V.es?.est ?? ''}`)} />
                          {V.er?.est ? (
                            <>
                              <span className="text-[12px] text-[#A8261B]">
                                {V.er?.est}
                              </span>
                            </>
                          ) : null}
                        </label>
                        <label>
                          <span>
                            Reported by
                          </span>
                          <input type="text" value={V.nf?.reporter ?? ''} onChange={V.on?.reporter} placeholder="Name and role" style={css(`${V.es?.reporter ?? ''}`)} />
                          {V.er?.reporter ? (
                            <>
                              <span className="text-[12px] text-[#A8261B]">
                                {V.er?.reporter}
                              </span>
                            </>
                          ) : null}
                        </label>
                      </div>
                      <label className="mt-[12px]">
                        <span>
                          {"Description "}
                          <span className="text-[#A8261B]">
                            *
                          </span>
                        </span>
                        <textarea rows="3" value={V.nf?.desc ?? ''} onChange={V.on?.desc} placeholder="What happened, where, and who was involved" style={css(`${V.es?.desc ?? ''}`)} />
                      </label>
                      <div className="flex gap-[20px] mt-[10px]">
                        <label className="flex-row items-center gap-[8px] text-[#1B1F24]">
                          <input type="checkbox" checked={!!(V.nf?.third)} onChange={V.on?.third} />
                          A third party was involved
                        </label>
                        <label className="flex-row items-center gap-[8px] text-[#1B1F24]">
                          Priority
                          <select value={V.nf?.priority ?? ''} onChange={V.on?.priority} className="h-[32px]">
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
                      </div>
                    </div>
                  </div>
                  <div className="flex flex-col gap-[16px]">
                    <div className="bg-[#FFFFFF] border border-[#DEDBD2] rounded-[12px] p-[18px] flex flex-col gap-[12px]">
                      <h2 className="m-0 text-[16px] font-semibold">
                        Handling
                      </h2>
                      <label>
                        Claims handler
                        <select value={V.nf?.handler ?? ''} onChange={V.on?.handler}>
                          <option>
                            Jane Kariuki
                          </option>
                          <option>
                            Alex Mugisha
                          </option>
                          <option>
                            Kevin Rumanyika
                          </option>
                        </select>
                      </label>
                      <label>
                        Report to insurer now?
                        <select value={V.nf?.report ?? ''} onChange={V.on?.report}>
                          <option value="yes">
                            Yes, send the notification
                          </option>
                          <option value="no">
                            No, gather documents first
                          </option>
                        </select>
                      </label>
                    </div>
                    <div className="bg-[#F4F3EF] border border-dashed border-[#DEDBD2] rounded-[12px] p-[16px]">
                      <div className="text-[12px] font-semibold text-[#5B616B] tracking-[0.04em] uppercase mb-[6px]">
                        Documents that will be requested
                      </div>
                      {(V.previewDocs || []).map((_pd, _pd_i) => (
                        <React.Fragment key={_pd_i}>
                          <div className="text-[14px] p-[4px_0] flex gap-[8px] items-center">
                            <span className="text-[#5B616B]">
                              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                <path d="M7 3h7l5 5v13H7z" />
                                <path d="M14 3v5h5" />
                              </svg>
                            </span>
                            {_pd}
                          </div>
                        </React.Fragment>
                      ))}
                    </div>
                  </div>
                </div>
              </>
            ) : null}
            {V.v?.detail ? (
              <>
                <button onClick={V.toList} className="h-auto p-0 border-0 bg-transparent text-[#1F5F8B] self-start">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M15 6l-6 6 6 6" />
                  </svg>
                  All claims
                </button>
                <div className="flex justify-between items-start gap-[16px]">
                  <div className="flex flex-col gap-[4px]">
                    <div className="flex gap-[10px] items-center">
                      <h1 className="m-0 text-[24px] font-semibold">
                        {V.c?.title}
                      </h1>
                      <span className="font-mono text-[14px] text-[#5B616B]">
                        {V.c?.ref}
                      </span>
                      <span className="text-[11px] font-semibold p-[2px_8px] rounded-[6px] whitespace-nowrap" style={css(`${V.c?.prTone ?? ''}`)}>
                        {V.c?.priority}
                      </span>
                    </div>
                    <div className="text-[14px] text-[#5B616B]">
                      <A href="Client360.dc.html">
                        {V.c?.client}
                      </A>
                      {" \u00b7 Policy "}
                      <span className="font-mono">
                        {V.c?.policy}
                      </span>
                      {" \u00b7 "}{V.c?.insurer}{" claim "}
                      <span className="font-mono">
                        {V.c?.insRef}
                      </span>
                      {" \u00b7 Loss "}{V.c?.lossF}{" \u00b7 Handler "}{V.c?.handler}
                    </div>
                  </div>
                  <div className="flex gap-[8px] items-center">
                    <span className="text-[11px] font-semibold p-[2px_8px] rounded-[6px] whitespace-nowrap" style={css(`${V.c?.actTone ?? ''}`)}>
                      {V.c?.actLong}
                    </span>
                    {V.c?.isOpen ? (
                      <>
                        <button onClick={V.chase}>
                          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                            <rect x="3" y="5" width="18" height="14" rx="2" />
                            <path d="M3 7l9 6 9-6" />
                          </svg>
                          Chase insurer
                        </button>
                        {V.c?.canAdvance ? (
                          <>
                            <button onClick={V.advance} disabled={!!(V.c?.advanceBlocked)} title={V.c?.advanceHint} className="text-[#FFFFFF]" style={css(`background: ${V.accent ?? ''}; border-color: ${V.accent ?? ''}`)}>
                              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                <circle cx="12" cy="12" r="9" />
                                <path d="M8 12l3 3 5-6" />
                              </svg>
                              {"Move to "}{V.c?.nextStage}
                            </button>
                          </>
                        ) : null}
                      </>
                    ) : null}
                  </div>
                </div>
                <div className="flex gap-[3px] rounded-[10px] overflow-hidden">
                  {(V.stages || []).map((_sg, _sg_i) => (
                    <React.Fragment key={_sg_i}>
                      <div className="grow basis-0 text-center p-[9px_6px] text-[12px] font-medium" style={css(`${_sg?.style ?? ''}`)}>
                        {_sg?.label}
                      </div>
                    </React.Fragment>
                  ))}
                </div>
                {V.c?.advanceBlocked ? (
                  <>
                    <div className="text-[13px] text-[#8A4B08] bg-[#FCF0DC] p-[10px_14px] rounded-[8px]">
                      {V.c?.advanceHint}
                    </div>
                  </>
                ) : null}
                <div className="grid grid-cols-[repeat(4,minmax(0,1fr))] gap-[12px]">
                  <div className="bg-[#FFFFFF] border border-[#DEDBD2] rounded-[10px] p-[12px_14px]">
                    <div className="text-[12px] text-[#5B616B]">
                      Estimated
                    </div>
                    <div className="text-[20px] font-semibold">
                      {V.c?.estF}
                    </div>
                  </div>
                  <div className="bg-[#FFFFFF] border border-[#DEDBD2] rounded-[10px] p-[12px_14px]">
                    <div className="text-[12px] text-[#5B616B]">
                      Admitted by insurer
                    </div>
                    <div className="text-[20px] font-semibold">
                      {V.c?.admF}
                    </div>
                  </div>
                  <div className="bg-[#FFFFFF] border border-[#DEDBD2] rounded-[10px] p-[12px_14px]">
                    <div className="text-[12px] text-[#5B616B]">
                      Paid to date
                    </div>
                    <div className="text-[20px] font-semibold">
                      {V.c?.paidF}
                    </div>
                  </div>
                  <div className="bg-[#FFFFFF] border border-[#DEDBD2] rounded-[10px] p-[12px_14px]">
                    <div className="text-[12px] text-[#5B616B]">
                      Outstanding
                    </div>
                    <div className="text-[20px] font-semibold">
                      {V.c?.outF}
                    </div>
                  </div>
                </div>
                <div role="tablist" className="flex gap-[24px] border-b border-b-[#DEDBD2]">
                  {(V.tabs || []).map((_t, _t_i) => (
                    <React.Fragment key={_t_i}>
                      <button role="tab" onClick={_t?.pick} className="h-[40px] p-[0_2px] border-0 rounded-[0] bg-transparent text-[14px]" style={css(`${_t?.style ?? ''}`)}>
                        {_t?.label}
                      </button>
                    </React.Fragment>
                  ))}
                </div>
                {V.tab?.docs ? (
                  <>
                    <div className="grid grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)] gap-[16px] items-start">
                      <div className="bg-[#FFFFFF] border border-[#DEDBD2] rounded-[12px] p-[16px]">
                        <div className="flex justify-between items-center mb-[6px]">
                          <h2 className="m-0 text-[15px] font-semibold">
                            Document checklist
                          </h2>
                          <span className="text-[13px] text-[#5B616B]">
                            {V.c?.docProgress}
                          </span>
                        </div>
                        {(V.c?.docs || []).map((_d, _d_i) => (
                          <React.Fragment key={_d_i}>
                            <div className="grid grid-cols-[22px_minmax(0,1fr)_auto_auto] gap-[10px] items-center p-[9px_0] border-t border-t-[#DEDBD2] text-[14px]">
                              <span style={css(`${_d?.iconStyle ?? ''}`)}>
                                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                  <circle cx="12" cy="12" r="9" />
                                  <path d="M8 12l3 3 5-6" />
                                </svg>
                              </span>
                              <span>
                                {_d?.name}
                              </span>
                              <span className="text-[11px] font-semibold p-[2px_8px] rounded-[6px] whitespace-nowrap" style={css(`${_d?.tone ?? ''}`)}>
                                {_d?.statusText}
                              </span>
                              <button onClick={_d?.toggle} className="h-[30px] p-[0_10px]">
                                {_d?.action}
                              </button>
                            </div>
                          </React.Fragment>
                        ))}
                        <div className="flex gap-[8px] mt-[10px]">
                          <input value={V.newDoc ?? ''} onChange={V.setNewDoc} placeholder="Add another required document" aria-label="New document" className="grow" />
                          <button onClick={V.addDoc}>
                            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                              <path d="M12 5v14M5 12h14" />
                            </svg>
                            Add
                          </button>
                        </div>
                      </div>
                      <div className="bg-[#FFFFFF] border border-[#DEDBD2] rounded-[12px] p-[16px]">
                        <h2 className="m-[0_0_6px] text-[15px] font-semibold">
                          Loss details
                        </h2>
                        {(V.c?.facts || []).map((_fa, _fa_i) => (
                          <React.Fragment key={_fa_i}>
                            <div className="flex justify-between gap-[12px] p-[8px_0] border-t border-t-[#DEDBD2] text-[13px]">
                              <span className="text-[#5B616B]">
                                {_fa?.l}
                              </span>
                              <span className="text-right">
                                {_fa?.v}
                              </span>
                            </div>
                          </React.Fragment>
                        ))}
                      </div>
                    </div>
                  </>
                ) : null}
                {V.tab?.money ? (
                  <>
                    <div className="grid grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)] gap-[16px] items-start">
                      <div className="bg-[#FFFFFF] border border-[#DEDBD2] rounded-[12px] overflow-hidden">
                        <div className="p-[12px_16px]">
                          <h2 className="m-0 text-[15px] font-semibold">
                            Payments
                          </h2>
                        </div>
                        {(V.c?.payments || []).map((_p, _p_i) => (
                          <React.Fragment key={_p_i}>
                            <div className="grid grid-cols-[100px_minmax(0,1fr)_110px_130px] gap-[10px] p-[10px_16px] border-t border-t-[#DEDBD2] text-[13px]">
                              <span>
                                {_p?.dateF}
                              </span>
                              <span>
                                {_p?.type}
                              </span>
                              <span>
                                {_p?.to}
                              </span>
                              <span className="text-right font-medium">
                                {_p?.amountF}
                              </span>
                            </div>
                          </React.Fragment>
                        ))}
                        {V.c?.noPayments ? (
                          <>
                            <div className="p-[16px] text-[#5B616B] text-[13px] border-t border-t-[#DEDBD2]">
                              No payments yet.
                            </div>
                          </>
                        ) : null}
                        <div className="grid grid-cols-[150px_minmax(0,1fr)_140px_auto] gap-[8px] items-end p-[10px_16px] border-t border-t-[#DEDBD2] bg-[#F4F3EF]">
                          <label>
                            Type
                            <select value={V.pf?.type ?? ''} onChange={V.pon?.type}>
                              <option>
                                Interim payment
                              </option>
                              <option>
                                Final settlement
                              </option>
                              <option>
                                Repairer payment
                              </option>
                            </select>
                          </label>
                          <label>
                            Paid to
                            <select value={V.pf?.to ?? ''} onChange={V.pon?.to}>
                              <option>
                                Client
                              </option>
                              <option>
                                Repairer
                              </option>
                              <option>
                                Hospital
                              </option>
                              <option>
                                Third party
                              </option>
                            </select>
                          </label>
                          <label>
                            Amount (RWF)
                            <input type="number" value={V.pf?.amount ?? ''} onChange={V.pon?.amount} />
                          </label>
                          <button onClick={V.addPayment} disabled={!!(V.c?.closed)} className="text-[#FFFFFF]" style={css(`background: ${V.accent ?? ''}; border-color: ${V.accent ?? ''}`)}>
                            Record payment
                          </button>
                        </div>
                      </div>
                      <div className="bg-[#FFFFFF] border border-[#DEDBD2] rounded-[12px] p-[16px] flex flex-col gap-[10px]">
                        <h2 className="m-0 text-[15px] font-semibold">
                          Insurer position
                        </h2>
                        <label>
                          Admitted amount (RWF)
                          <input type="number" value={V.c?.admitted ?? ''} onChange={V.setAdmitted} />
                        </label>
                        <label>
                          Excess (RWF)
                          <input type="number" value={V.c?.excess ?? ''} onChange={V.setExcess} />
                        </label>
                        <div className="text-[12px] text-[#5B616B]">
                          {"Outstanding = admitted \u2212 excess \u2212 paid."}
                        </div>
                      </div>
                    </div>
                  </>
                ) : null}
                {V.tab?.parties ? (
                  <>
                    <div className="bg-[#FFFFFF] border border-[#DEDBD2] rounded-[12px] overflow-hidden">
                      {(V.c?.parties || []).map((_pt, _pt_i) => (
                        <React.Fragment key={_pt_i}>
                          <div className="grid grid-cols-[150px_minmax(0,1fr)_minmax(0,1fr)_90px] gap-[10px] items-center p-[10px_16px] border-t border-t-[#DEDBD2] text-[13px]">
                            <span className="text-[#5B616B]">
                              {_pt?.role}
                            </span>
                            <span className="font-medium">
                              {_pt?.name}
                            </span>
                            <span className="text-[#5B616B]">
                              {_pt?.contact}
                            </span>
                            <button onClick={_pt?.remove} className="h-[30px]">
                              Remove
                            </button>
                          </div>
                        </React.Fragment>
                      ))}
                      <div className="grid grid-cols-[150px_minmax(0,1fr)_minmax(0,1fr)_auto] gap-[8px] items-end p-[10px_16px] border-t border-t-[#DEDBD2] bg-[#F4F3EF]">
                        <label>
                          Role
                          <select value={V.ptf?.role ?? ''} onChange={V.pton?.role}>
                            <option>
                              Assessor
                            </option>
                            <option>
                              Repairer
                            </option>
                            <option>
                              Hospital
                            </option>
                            <option>
                              Third party
                            </option>
                            <option>
                              Witness
                            </option>
                          </select>
                        </label>
                        <label>
                          Name
                          <input value={V.ptf?.name ?? ''} onChange={V.pton?.name} />
                        </label>
                        <label>
                          Contact
                          <input value={V.ptf?.contact ?? ''} onChange={V.pton?.contact} />
                        </label>
                        <button onClick={V.addParty}>
                          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                            <path d="M12 5v14M5 12h14" />
                          </svg>
                          Add
                        </button>
                      </div>
                    </div>
                  </>
                ) : null}
                {V.tab?.timeline ? (
                  <>
                    <div className="bg-[#FFFFFF] border border-[#DEDBD2] rounded-[12px] p-[16px]">
                      <div className="flex gap-[8px] mb-[6px]">
                        <input value={V.note ?? ''} onChange={V.setNote} placeholder="Add a note or log a call" aria-label="Note" className="grow" />
                        <button onClick={V.addNote}>
                          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                            <path d="M4 5h16v11H9l-5 4z" />
                          </svg>
                          Add note
                        </button>
                      </div>
                      {(V.c?.timeline || []).map((_tl, _tl_i) => (
                        <React.Fragment key={_tl_i}>
                          <div className="flex gap-[12px] p-[9px_0] border-t border-t-[#DEDBD2]">
                            <span className="text-[#5B616B]">
                              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                <circle cx="12" cy="12" r="9" />
                                <path d="M12 7v5l3 2" />
                              </svg>
                            </span>
                            <div className="grow text-[13px]">
                              {_tl?.what}
                              <div className="text-[12px] text-[#5B616B]">
                                {_tl?.who}
                              </div>
                            </div>
                            <div className="text-[12px] text-[#5B616B]">
                              {_tl?.when}
                            </div>
                          </div>
                        </React.Fragment>
                      ))}
                    </div>
                  </>
                ) : null}
                {V.tab?.close ? (
                  <>
                    <div className="bg-[#FFFFFF] border border-[#DEDBD2] rounded-[12px] p-[16px] flex flex-col gap-[10px] max-w-[640px]">
                      {V.c?.closed ? (
                        <>
                          <div className="bg-[#E4F2E8] text-[#1E6B3A] p-[12px_14px] rounded-[8px] text-[14px]">
                            {"This claim is "}{V.c?.stageLower}{". "}{V.c?.closeReason}
                          </div>
                          <button onClick={V.reopen} className="self-start">
                            Reopen claim
                          </button>
                        </>
                      ) : null}
                      {V.c?.isOpen ? (
                        <>
                          <label>
                            Outcome
                            <select value={V.cf?.outcome ?? ''} onChange={V.con?.outcome}>
                              <option value="Settled">
                                Settled and paid
                              </option>
                              <option value="Rejected">
                                Rejected by insurer
                              </option>
                              <option value="Withdrawn">
                                Withdrawn by client
                              </option>
                            </select>
                          </label>
                          <label>
                            Reason or summary
                            <textarea rows="3" value={V.cf?.reason ?? ''} onChange={V.con?.reason} />
                          </label>
                          <div className="text-[13px] text-[#5B616B]">
                            {V.c?.closeHint}
                          </div>
                          <button onClick={V.closeClaim} disabled={!!(V.c?.cantClose)} className="self-start text-[#FFFFFF]" style={css(`background: ${V.accent ?? ''}; border-color: ${V.accent ?? ''}`)}>
                            Close claim
                          </button>
                        </>
                      ) : null}
                    </div>
                  </>
                ) : null}
              </>
            ) : null}
          </main>
        </div>
        {V.qpOpen ? (
          <>
            <div className="absolute top-[64px] right-[0] bottom-[0] w-[420px] bg-[#FFFFFF] border-l border-l-[#DEDBD2] shadow-[-12px_0_32px_rgba(27,31,36,0.10)] flex flex-col z-[15] overflow-auto">
              <div className="p-[18px_20px] flex flex-col gap-[12px]">
                <div className="flex items-center gap-[8px]">
                  <span className="font-mono text-[18px] font-semibold">
                    {V.qp?.ref}
                  </span>
                  <span className="text-[11px] font-semibold p-[2px_8px] rounded-[6px] whitespace-nowrap" style={css(`${V.qp?.actTone ?? ''}`)}>
                    {V.qp?.actShort}
                  </span>
                  <button onClick={V.closeQp} aria-label="Close" className="ml-auto w-[32px] h-[32px] p-0 justify-center">
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M6 6l12 12M18 6L6 18" />
                    </svg>
                  </button>
                </div>
                <div>
                  <div className="text-[16px] font-semibold">
                    {V.qp?.client}
                  </div>
                  <div className="text-[13px] text-[#5B616B]">
                    {V.qp?.title}
                  </div>
                </div>
                <div className="flex gap-[6px] flex-wrap">
                  <span className="text-[11px] font-semibold p-[2px_8px] rounded-[6px] whitespace-nowrap" style={css(`${V.qp?.prTone ?? ''}`)}>
                    {V.qp?.prLabel}
                  </span>
                  <span className="text-[11px] font-semibold p-[2px_8px] rounded-[6px] whitespace-nowrap" style={css(`${V.qp?.tone ?? ''}`)}>
                    {V.qp?.stage}
                  </span>
                  {V.qp?.escalated ? (
                    <>
                      <span className="text-[11px] font-semibold p-[2px_8px] rounded-[6px] text-[#A8261B] bg-[#FBE9E7]">
                        Escalated
                      </span>
                    </>
                  ) : null}
                </div>
                <div className="grid grid-cols-[repeat(2,minmax(0,1fr))] gap-y-[8px] gap-x-[14px] text-[13px] pt-[8px] border-t border-t-[#DEDBD2]">
                  <div>
                    <div className="text-[12px] text-[#5B616B]">
                      Insurer
                    </div>
                    {V.qp?.insurer}
                  </div>
                  <div>
                    <div className="text-[12px] text-[#5B616B]">
                      Loss date
                    </div>
                    {V.qp?.lossF}
                  </div>
                  <div>
                    <div className="text-[12px] text-[#5B616B]">
                      Policy
                    </div>
                    {V.qp?.policy}
                  </div>
                  <div>
                    <div className="text-[12px] text-[#5B616B]">
                      Handler
                    </div>
                    {V.qp?.handler}
                  </div>
                  <div>
                    <div className="text-[12px] text-[#5B616B]">
                      Estimated loss
                    </div>
                    {V.qp?.estF}
                  </div>
                  <div>
                    <div className="text-[12px] text-[#5B616B]">
                      Outstanding
                    </div>
                    {V.qp?.outF}
                  </div>
                </div>
                <div className="pt-[8px] border-t border-t-[#DEDBD2]">
                  <div className="flex justify-between text-[13px] font-semibold mb-[8px]">
                    <span>
                      Claim progress
                    </span>
                    <span className="text-[#5B616B] font-normal">
                      {V.qp?.progText}
                    </span>
                  </div>
                  <div className="grid grid-cols-[repeat(5,minmax(0,1fr))]">
                    {(V.qp?.prog || []).map((_pg, _pg_i) => (
                      <React.Fragment key={_pg_i}>
                        <div className="flex flex-col items-center gap-[4px] text-center">
                          <span className="w-[20px] h-[20px] rounded-full flex items-center justify-center" style={css(`${_pg?.style ?? ''}`)}>
                            <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                              <path d="M5 12l5 5 9-10" />
                            </svg>
                          </span>
                          <span className="text-[11px] text-[#5B616B]">
                            {_pg?.label}
                          </span>
                        </div>
                      </React.Fragment>
                    ))}
                  </div>
                </div>
                <div className="pt-[8px] border-t border-t-[#DEDBD2]">
                  <div className="flex justify-between text-[13px] font-semibold mb-[4px]">
                    <span>
                      Required documents
                    </span>
                    <span className="text-[#5B616B] font-normal">
                      {V.qp?.docProgress}
                    </span>
                  </div>
                  {(V.qp?.docs || []).map((_d, _d_i) => (
                    <React.Fragment key={_d_i}>
                      <div className="flex gap-[8px] items-center text-[13px] p-[4px_0]">
                        <span style={css(`${_d?.iconStyle ?? ''}`)}>
                          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                            <circle cx="12" cy="12" r="9" />
                            <path d="M8 12l3 3 5-6" />
                          </svg>
                        </span>
                        <span className="grow">
                          {_d?.name}
                        </span>
                        {_d?.missing ? (
                          <>
                            <button onClick={_d?.request} className="h-[26px] p-[0_8px] text-[12px] text-[#1F5F8B]">
                              Request
                            </button>
                          </>
                        ) : null}
                      </div>
                    </React.Fragment>
                  ))}
                </div>
                <div className="rounded-[10px] p-[10px_12px]" style={css(`${V.qp?.nextBox ?? ''}`)}>
                  <div className="text-[12px] font-semibold">
                    Next action
                  </div>
                  <div className="text-[14px] font-semibold text-[#1B1F24]">
                    {V.qp?.nextText}
                  </div>
                  <div className="text-[12px]">
                    {V.qp?.nextDue}
                  </div>
                </div>
                <div className="grid grid-cols-[repeat(2,minmax(0,1fr))] gap-[8px]">
                  <button onClick={V.qa?.log} className="justify-center text-[#FFFFFF]" style={css(`background: ${V.accent ?? ''}; border-color: ${V.accent ?? ''}`)}>
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M4 20h4L19 9l-4-4L4 16z" />
                      <path d="M13 7l4 4" />
                    </svg>
                    Log activity
                  </button>
                  <button onClick={V.qa?.upload} className="justify-center">
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M12 16V4M7 9l5-5 5 5M4 20h16" />
                    </svg>
                    Upload document
                  </button>
                  <button onClick={V.qa?.chase} className="justify-center">
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M21 3L10 14M21 3l-7 18-4-7-7-4z" />
                    </svg>
                    Chase insurer
                  </button>
                  <button onClick={V.qa?.update} className="justify-center">
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <rect x="3" y="5" width="18" height="14" rx="2" />
                      <path d="M3 7l9 6 9-6" />
                    </svg>
                    Send update to client
                  </button>
                </div>
                <button onClick={V.qa?.escalate} disabled={!!(V.qp?.escalated)} className="justify-center text-[#A8261B] border-[#F0C4BE]">
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M12 3l10 18H2z" />
                    <path d="M12 10v4M12 17v.5" />
                  </svg>
                  Escalate claim
                </button>
                <button onClick={V.qa?.full} className="justify-center">
                  {"Open full claim "}
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M9 6l6 6-6 6" />
                  </svg>
                </button>
                <div className="pt-[8px] border-t border-t-[#DEDBD2]">
                  <div className="text-[13px] font-semibold mb-[4px]">
                    Recent activity
                  </div>
                  {(V.qp?.recent || []).map((_tl, _tl_i) => (
                    <React.Fragment key={_tl_i}>
                      <div className="text-[12px] p-[5px_0]">
                        <span className="text-[#5B616B]">
                          {_tl?.when}
                        </span>
                        {" \u00b7 "}{_tl?.what}
                      </div>
                    </React.Fragment>
                  ))}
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
