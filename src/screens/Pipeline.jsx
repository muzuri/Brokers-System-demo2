import React from 'react';
import { DCLogic, A, css } from '../lib/dc.jsx';
import Sidebar from '../components/Sidebar.jsx';
import Topbar from '../components/Topbar.jsx';
import Toast from '../components/Toast.jsx';

// Generated from the BrokerDesk design mockup (Pipeline.dc.html). Logic below is the screen's state and actions;
// view() is the markup. Replace the in-memory sample data with API calls when wiring a backend.
export default class Pipeline extends DCLogic {
  static screenKey = 'pipeline';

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
    const C = (name, title, phone, email) => ({ contactName: name, contactTitle: title, phone: phone, email: email });
    const I = (name, rfq, due, status, premium) => ({ name, rfq, due, status, premium: premium || 0, draft: '' });
    const A = (when, who, type, text) => ({ when, who, type, text });
    const O = o => Object.assign({ status: 'Open', insurers: [], activities: [], docs: [], probOverride: '', probReason: '', strategic: false, lives: 0, rate: 10, notes: '', currentInsurer: 'None', placement: null, holdReason: '', lostReason: '', competitor: '', closedOn: '' }, o);
    this.state = { toast: '', view: 'kanban', biz: 'All', q: '', showFilters: false, f: { range: '', owner: '', cls: '', ctype: '', source: '', insurer: '', activity: '' }, chip: '', statusChip: 'Open',
      selId: null, dtab: 'over', editing: false, ed: {}, nextEdit: false, nx: { text: '', due: '' }, af: { type: 'Call', text: '' }, rfqIns: 'Sanlam', docType: 'Proposal form', lostOpen: false, lost: { reason: '', comp: '' },
      leadOpen: false, nf: {}, nfErr: '', nfStage: 'Enquiry', nextNum: 610, rr: 0,
      th: { firstContact: 1, inactive: 5, rfqDue: 5, insurerLate: 1, followUp: 3, escalate: 30 }, on: { r1: true, r2: true, r3: true, r4: true, r5: true, r6: true, r7: true, r8: true, r9: true, r10: true },
      probs: { 'Enquiry': 10, 'Request for info': 20, 'Quotation sent': 40, 'Follow up': 55, 'Negotiation': 75, 'On hold': 15 }, stageWarn: 10,
      opps: [
        O({ id: 101, client: 'Green Farm Ltd', industry: 'Agriculture', cls: 'Agriculture', product: 'Crop and livestock', premium: 25e6, stage: 'Enquiry', since: '2026-09-18', created: '2026-09-18', owner: 'Marie Uwase', close: '2026-11-15', next: { text: 'First contact call', due: '2026-09-25' }, last: '2026-09-18', source: 'Referral', ctype: 'SME', biz: 'New', location: 'Rwamagana, Eastern', ...C('Eric Mugabo', 'Managing director', '+250 788 410 221', 'eric@greenfarm.example') }),
        O({ id: 102, client: 'Rwanda Transport Ltd', industry: 'Logistics', cls: 'Motor fleet', product: 'Motor fleet comprehensive', lives: 48, premium: 50e6, stage: 'Enquiry', since: '2026-09-10', created: '2026-09-10', owner: 'Jean Bosco Niyonzima', close: '2026-11-28', next: { text: 'Collect fleet list and claims history', due: '2026-09-22' }, last: '2026-09-12', source: 'Website', ctype: 'Corporate', biz: 'New', currentInsurer: 'Britam', location: 'Gasabo, Kigali', ...C('Alice Uwimana', 'Fleet manager', '+250 788 552 310', 'fleet@rwtransport.example') }),
        O({ id: 103, client: 'Sunrise School', industry: 'Education', cls: 'Personal accident', product: 'Group personal accident (pupils)', lives: 620, premium: 18e6, stage: 'Enquiry', since: '2026-09-21', created: '2026-09-21', owner: 'Kevin Rumanyika', close: '2026-11-12', next: { text: 'Send proposal form', due: '2026-09-24' }, last: '2026-09-21', source: 'Walk-in', ctype: 'Institution', biz: 'New', location: 'Kicukiro, Kigali', ...C('Sr. Claudine Mukeshimana', 'Head teacher', '+250 788 901 117', 'office@sunrise.example') }),
        O({ id: 201, client: 'Kigali Estates Ltd', industry: 'Real estate', cls: 'Property', product: 'Commercial property all risks', premium: 75e6, stage: 'Request for info', since: '2026-09-08', created: '2026-08-30', owner: 'Kevin Rumanyika', close: '2026-10-20', next: { text: 'Get building valuations from client', due: '2026-09-23' }, last: '2026-09-15', source: 'Existing client', ctype: 'Corporate', biz: 'Cross-sell', currentInsurer: 'Radiant', location: 'Nyarugenge, Kigali', ...C('Patrick Habimana', 'Finance director', '+250 788 300 418', 'patrick@kigaliestates.example'), activities: [A('2026-09-15', 'Kevin Rumanyika', 'Email', 'Asked for valuations of the 4 buildings')] }),
        O({ id: 202, client: 'Kibagabaga Medical Centre', industry: 'Healthcare', cls: 'Liability', product: 'Medical malpractice', premium: 90e6, stage: 'Request for info', since: '2026-09-14', created: '2026-09-02', owner: 'Marie Uwase', close: '2026-10-18', next: { text: 'Receive 5-year claims history', due: '2026-09-29' }, last: '2026-09-20', source: 'Referral', ctype: 'Corporate', biz: 'New', location: 'Gasabo, Kigali', ...C('Dr. Jean Paul Nsengimana', 'Medical director', '+250 788 774 902', 'director@kmc.example') }),
        O({ id: 301, client: 'Musanze Agro Ltd', industry: 'Agro-processing', cls: 'Property', product: 'Factory fire and allied perils', premium: 40e6, stage: 'Quotation sent', since: '2026-09-02', created: '2026-08-12', owner: 'Jean Bosco Niyonzima', close: '2026-10-15', next: { text: 'Chase Radiant for outstanding quote', due: '2026-09-21' }, last: '2026-09-16', source: 'Website', ctype: 'SME', biz: 'New', location: 'Musanze, Northern', ...C('Innocent Ndayisaba', 'Owner', '+250 788 615 004', 'info@musanzeagro.example'),
          insurers: [I('Sanlam', '2026-09-02', '2026-09-09', 'Received', 41.2e6), I('Radiant', '2026-09-02', '2026-09-09', 'Awaiting'), I('Prime Insurance', '2026-09-02', '2026-09-09', 'Received', 39.5e6)] }),
        O({ id: 302, client: 'Prime Retail Ltd', industry: 'Retail', cls: 'Property', product: 'Stock and premises', premium: 55e6, stage: 'Quotation sent', since: '2026-09-17', created: '2026-08-05', owner: 'Kevin Rumanyika', close: '2026-10-22', next: { text: 'Present comparison to client', due: '2026-09-26' }, last: '2026-09-17', source: 'Existing client', ctype: 'Corporate', biz: 'Renewal', currentInsurer: 'Britam', location: 'Nyarugenge, Kigali', ...C('Diane Umutoni', 'Operations manager', '+250 788 220 965', 'diane@primeretail.example'),
          insurers: [I('Britam', '2026-09-10', '2026-09-15', 'Received', 54e6), I('Old Mutual', '2026-09-10', '2026-09-15', 'Received', 57e6), I('SONARWA', '2026-09-10', '2026-09-15', 'Received', 53.2e6)], docs: [{ name: 'Stock declaration 2026.pdf', date: '10 Sep' }] }),
        O({ id: 401, client: 'City Hotels Group', industry: 'Hospitality', cls: 'Medical', product: 'Medical – group cover', lives: 350, premium: 120e6, stage: 'Follow up', since: '2026-09-12', created: '2026-07-20', owner: 'Kevin Rumanyika', close: '2026-10-18', next: { text: 'Follow up client on the proposal', due: '2026-09-24' }, last: '2026-09-22', source: 'Existing client', ctype: 'Corporate', biz: 'Renewal', strategic: true, currentInsurer: 'Sanlam', location: 'Kigali, Rwanda', notes: 'Good claims experience. Interested in enhanced maternity cover.', ...C('Grace Uwayezu', 'CEO', '+250 788 123 456', 'grace@cityhotels.example'),
          insurers: [I('Sanlam', '2026-08-25', '2026-09-01', 'Received', 118e6), I('MUA', '2026-08-25', '2026-09-01', 'Received', 124e6), I('Britam', '2026-08-25', '2026-09-01', 'Received', 121e6)],
          activities: [A('2026-09-22', 'Kevin Rumanyika', 'Meeting', 'Presented the three options to Grace and the HR manager'), A('2026-09-12', 'Kevin Rumanyika', 'Email', 'Sent the proposal with Sanlam recommended'), A('2026-08-25', 'System', 'Note', 'RFQ sent to Sanlam, MUA and Britam')], docs: [{ name: 'Member census 2026.xlsx', date: '20 Aug' }, { name: 'Proposal City Hotels.pdf', date: '12 Sep' }] }),
        O({ id: 402, client: 'Global Logistics Rwanda', industry: 'Logistics', cls: 'Marine and cargo', product: 'Goods in transit', premium: 80e6, stage: 'Follow up', since: '2026-09-05', created: '2026-08-01', owner: 'Marie Uwase', close: '2026-10-25', next: { text: 'Client to confirm cover limits', due: '2026-09-19' }, last: '2026-09-10', source: 'Referral', ctype: 'Corporate', biz: 'New', location: 'Kicukiro, Kigali', ...C('Samuel Kagame', 'Logistics director', '+250 788 404 812', 'samuel@globallogistics.example'),
          insurers: [I('Old Mutual', '2026-08-18', '2026-08-23', 'Received', 78e6), I('Britam', '2026-08-18', '2026-08-23', 'Received', 82e6)] }),
        O({ id: 501, client: 'Horizon Energy Ltd', industry: 'Energy', cls: 'Property', product: 'Engineering all risks', premium: 70e6, stage: 'Negotiation', since: '2026-09-15', created: '2026-07-28', owner: 'Jean Bosco Niyonzima', close: '2026-10-20', next: { text: 'Negotiate deductible with Britam', due: '2026-09-25' }, last: '2026-09-23', source: 'Tender portal', ctype: 'Corporate', biz: 'New', location: 'Rubavu, Western', ...C('Yves Mugenzi', 'CFO', '+250 788 333 190', 'cfo@horizonenergy.example'),
          insurers: [I('Britam', '2026-08-20', '2026-08-25', 'Received', 70e6), I('Sanlam', '2026-08-20', '2026-08-25', 'Declined')] }),
        O({ id: 502, client: 'Akagera Resort', industry: 'Hospitality', cls: 'Liability', product: 'Public liability', premium: 40e6, stage: 'Negotiation', since: '2026-09-11', created: '2026-08-08', owner: 'Kevin Rumanyika', close: '2026-10-28', next: { text: 'Send revised terms', due: '2026-09-23' }, last: '2026-09-21', source: 'Existing client', ctype: 'Corporate', biz: 'Cross-sell', location: 'Kayonza, Eastern', ...C('Olivier Rukundo', 'General manager', '+250 788 650 288', 'gm@akageraresort.example'),
          insurers: [I('Radiant', '2026-08-20', '2026-08-25', 'Received', 40e6)] }),
        O({ id: 601, client: 'East Africa Traders Ltd', industry: 'Trading', cls: 'Marine and cargo', product: 'Marine cargo (imports)', premium: 60e6, stage: 'On hold', since: '2026-08-20', created: '2026-07-05', owner: 'Marie Uwase', close: '2026-12-15', next: { text: 'Check if client has resumed imports', due: '2026-10-05' }, last: '2026-08-20', source: 'Referral', ctype: 'SME', biz: 'New', holdReason: 'Client paused its import programme', location: 'Nyarugenge, Kigali', ...C('Hassan Mutabazi', 'Director', '+250 788 712 554', 'hassan@eatraders.example') }),
        O({ id: 90, client: 'Karibu Hotels Ltd', industry: 'Hospitality', cls: 'Property', product: 'Hotel property', premium: 85e6, stage: 'Negotiation', status: 'Won', closedOn: '2026-08-28', created: '2026-06-10', since: '2026-08-01', owner: 'Kevin Rumanyika', close: '2026-08-31', next: { text: 'Collect signed debit note', due: '2026-09-30' }, last: '2026-09-02', source: 'Existing client', ctype: 'Corporate', biz: 'Renewal', location: 'Rubavu, Western', ...C('Agnes Mukamana', 'Owner', '+250 788 220 001', 'agnes@karibuhotels.example'), placement: [true, true, false, false] }),
        O({ id: 85, client: 'Rwanda Logistics Ltd', industry: 'Logistics', cls: 'Motor fleet', product: 'Motor fleet', premium: 92e6, stage: 'Negotiation', status: 'Onboarded', closedOn: '2026-07-21', created: '2026-05-02', since: '2026-07-01', owner: 'Jean Bosco Niyonzima', close: '2026-07-31', next: { text: 'None', due: '2026-12-31' }, last: '2026-08-10', source: 'Referral', ctype: 'Corporate', biz: 'New', location: 'Kicukiro, Kigali', ...C('Emmanuel Nkusi', 'CEO', '+250 788 100 200', 'ceo@rwlogistics.example'), placement: [true, true, true, true] }),
        O({ id: 88, client: 'Vision Hospitals Ltd', industry: 'Healthcare', cls: 'Medical', product: 'Group medical', lives: 410, premium: 108e6, stage: 'Negotiation', status: 'Won', closedOn: '2026-09-10', created: '2026-06-20', since: '2026-08-20', owner: 'Marie Uwase', close: '2026-09-15', next: { text: 'Send member list to Sanlam', due: '2026-09-28' }, last: '2026-09-18', source: 'Tender portal', ctype: 'Corporate', biz: 'New', location: 'Gasabo, Kigali', ...C('Dr. Alice Ingabire', 'Administrator', '+250 788 555 909', 'admin@visionhospitals.example'), placement: [true, false, false, false] }),
        O({ id: 79, client: 'Kigali Towers Ltd', industry: 'Real estate', cls: 'Property', product: 'Property all risks', premium: 64e6, stage: 'Negotiation', status: 'Lost', closedOn: '2026-08-15', created: '2026-05-20', since: '2026-07-20', owner: 'Jean Bosco Niyonzima', close: '2026-08-15', next: { text: 'None', due: '2026-12-31' }, last: '2026-08-15', source: 'Website', ctype: 'Corporate', biz: 'New', lostReason: 'Price', competitor: 'Another local broker', location: 'Nyarugenge, Kigali', ...C('Robert Mugisha', 'Facilities manager', '+250 788 111 222', 'facilities@kigalitowers.example') }),
        O({ id: 71, client: 'Nyungwe Tea Estates', industry: 'Agriculture', cls: 'Agriculture', product: 'Crop insurance', premium: 22e6, stage: 'Quotation sent', status: 'Lost', closedOn: '2026-07-30', created: '2026-05-01', since: '2026-07-01', owner: 'Kevin Rumanyika', close: '2026-07-30', next: { text: 'None', due: '2026-12-31' }, last: '2026-07-30', source: 'Referral', ctype: 'SME', biz: 'New', lostReason: 'Insufficient cover', competitor: 'Direct with insurer', location: 'Nyamagabe, Southern', ...C('Jeanne Uwera', 'Manager', '+250 788 999 001', 'jeanne@nyungwetea.example') }),
        O({ id: 60, client: 'Huye Bakery Ltd', industry: 'Food', cls: 'Property', product: 'Property and business interruption', premium: 15e6, stage: 'Negotiation', status: 'Onboarded', closedOn: '2026-03-10', created: '2026-01-15', since: '2026-02-20', owner: 'Marie Uwase', close: '2026-03-10', next: { text: 'None', due: '2026-12-31' }, last: '2026-03-20', source: 'Walk-in', ctype: 'SME', biz: 'New', location: 'Huye, Southern', ...C('Bosco Gatete', 'Owner', '+250 788 444 777', 'bosco@huyebakery.example'), placement: [true, true, true, true] })
      ] };
  }
  stages() { return ['Enquiry', 'Request for info', 'Quotation sent', 'Follow up', 'Negotiation', 'On hold']; }
  prob(o) { return o.probOverride !== '' && o.probOverride !== null && o.probOverride !== undefined ? Number(o.probOverride) : (this.state.probs[o.stage] || 0); }
  since(d) { return -this.dd(d); }
  flags(o) { const s = this.state, th = s.th, on = s.on; const open = o.status === 'Open'; const idle = this.since(o.last);
    return { inactive: open && on.r2 && idle >= th.inactive, escalated: open && on.r10 && idle >= th.escalate, nextOverdue: open && o.next && this.dd(o.next.due) < 0, closeOverdue: open && on.r7 && this.dd(o.close) < 0,
      insurerLate: open && on.r4 && o.insurers.some(i => i.status === 'Awaiting' && this.dd(i.due) <= -th.insurerLate), allQuotes: open && on.r5 && o.insurers.filter(i => i.status !== 'Declined').length > 0 && o.insurers.every(i => i.status !== 'Awaiting'), idle: idle }; }
  ini(n) { return n.split(' ').map(x => x[0]).slice(0, 2).join(''); }
  upd(id, fn, msg) { this.setState({ opps: this.state.opps.map(o => { if (o.id !== id) return o; const x = JSON.parse(JSON.stringify(o)); fn(x); return x; }) }); if (msg) this.flash(msg); }
  blankLead(stage) { return { client: '', ctype: 'Corporate', industry: '', contactName: '', contactTitle: '', phone: '', email: '', location: '', source: 'Referral', cls: 'Medical', biz: 'New', currentInsurer: '', premium: '', lives: '', close: '', owner: 'Auto-assign (round robin)', notes: '' }; }
  renderVals() {
    const s = this.state, accent = this.props.accent ?? '#1F5F8B', th = s.th;
    const STG = this.stages();
    const colColors = ['#8FB8DE', '#A8D5D1', '#E6D38A', '#F2C58F', '#D5B8E3', '#C9C5BA'];
    const bizT = { 'New': 'blue', 'Renewal': 'violet', 'Cross-sell': 'green' };
    const stageTone = o => o.status === 'Won' ? 'green' : o.status === 'Onboarded' ? 'green' : o.status === 'Lost' ? 'red' : o.stage === 'On hold' ? 'grey' : 'blue';
    const stageLabel = o => o.status === 'Open' ? o.stage : o.status === 'Won' ? 'Won (closed)' : o.status;
    const q = s.q.trim().toLowerCase(), f = s.f;
    const inQ = d => d >= '2026-07-01' && d <= '2026-09-30';
    const base = s.opps.filter(o => {
      if (s.biz !== 'All' && o.biz !== s.biz) return false;
      if (q && !(o.client + ' OPP-' + o.id + ' ' + o.cls + ' ' + o.insurers.map(i => i.name).join(' ') + ' ' + o.currentInsurer).toLowerCase().includes(q)) return false;
      if (f.owner && o.owner !== f.owner) return false; if (f.cls && o.cls !== f.cls) return false; if (f.ctype && o.ctype !== f.ctype) return false; if (f.source && o.source !== f.source) return false;
      if (f.insurer && !(o.currentInsurer === f.insurer || o.insurers.some(i => i.name === f.insurer))) return false;
      const dl = this.dd(o.close);
      if (f.range === 'overdue' && !(dl < 0 && o.status === 'Open')) return false; if (f.range === '30' && !(dl >= 0 && dl <= 30)) return false; if (f.range === 'q4' && !(o.close >= '2026-10-01' && o.close <= '2026-12-31')) return false; if (f.range === '2027' && o.close < '2027-01-01') return false;
      const fl = this.flags(o);
      if (f.activity === 'Inactive' && !fl.inactive) return false; if (f.activity === 'Escalated' && !fl.escalated) return false; if (f.activity === 'Stage too long' && !(o.status === 'Open' && this.since(o.since) > s.stageWarn)) return false;
      return true; });
    const open = base.filter(o => o.status === 'Open');
    const deco = o => { const fl = this.flags(o), p = this.prob(o), age = this.since(o.since), nd = o.next ? this.dd(o.next.due) : 99;
      const nextBox = o.status !== 'Open' ? 'background:#F4F3EF;color:#5B616B' : nd < 0 ? 'background:#FBE9E7;color:#A8261B' : nd === 0 ? 'background:#FCF0DC;color:#8A4B08' : 'background:#F4F3EF;color:#1B1F24';
      const recv = o.insurers.filter(i => i.status === 'Received').length;
      return Object.assign({}, o, { ref: 'OPP-' + o.id, prob: p, premiumS: this.rwf(o.premium), commS: this.rwf(o.premium * o.rate / 100), clsLine: o.product + (o.lives ? ' · ' + o.lives + (o.cls === 'Motor fleet' ? ' vehicles' : ' lives') : ''),
        bizTone: this.tone(bizT[o.biz]), stageAge: age, ageWarn: o.status === 'Open' && age > s.stageWarn, ageStyle: o.status === 'Open' && age > s.stageWarn ? 'color:#8A4B08;font-weight:600' : 'color:#5B616B',
        nextText: o.next ? o.next.text : 'None', nextDue: o.status !== 'Open' ? '—' : nd < 0 ? Math.abs(nd) + ' day' + (Math.abs(nd) > 1 ? 's' : '') + ' overdue' : nd === 0 ? 'Due today' : 'Due ' + this.fmtS(o.next.due), nextBox: nextBox,
        nextStyle: o.status === 'Open' && nd < 0 ? 'color:#A8261B;font-weight:600' : '',
        insurersText: o.insurers.length ? o.insurers.map(i => i.name).join(' | ') + ' (' + recv + '/' + o.insurers.length + ' quoted)' : 'No RFQs yet',
        lastContactS: this.fmtS(o.last) + ' (' + fl.idle + 'd ago)', contactStyle: fl.inactive ? 'color:#A8261B;font-weight:600' : 'color:#5B616B',
        inactive: fl.inactive, inactiveText: fl.escalated ? 'Escalated: no activity for ' + fl.idle + ' days' : 'Inactive: no activity for ' + fl.idle + ' days',
        ownerIni: this.ini(o.owner), closeS: this.fmtS(o.close), closeStyle: fl.closeOverdue ? 'color:#A8261B;font-weight:600' : 'color:#5B616B',
        stageTone: this.tone(stageTone(o)), stageLabel: stageLabel(o), border: o.id === s.selId ? 'outline:2px solid ' + accent : fl.nextOverdue ? 'box-shadow:inset 3px 0 0 #A8261B' : '',
        select: () => this.setState({ selId: o.id, dtab: 'over', editing: false, nextEdit: false, lostOpen: false, lost: { reason: '', comp: '' } }) }); };
    const move = (o, d) => { const i = STG.indexOf(o.stage) + d; if (i < 0 || i >= STG.length) return; this.upd(o.id, x => { x.stage = STG[i]; x.since = '2026-09-24'; x.last = '2026-09-24'; if (STG[i] === 'Follow up' && s.on.r6) x.next = { text: 'Client follow-up on proposal', due: this.addDays(th.followUp) }; }, o.client + ' moved to ' + STG[i] + (STG[i] === 'Follow up' && s.on.r6 ? '. Client follow-up scheduled.' : '')); };
    const cols = STG.map((st, si) => { const cs = open.filter(o => o.stage === st);
      return { n: si + 1, name: st, color: colColors[si], count: cs.length, total: this.rwf(cs.reduce((a, o) => a + o.premium, 0)), weighted: this.rwf(cs.reduce((a, o) => a + o.premium * this.prob(o) / 100, 0)),
        add: () => this.setState({ leadOpen: true, nf: this.blankLead(), nfErr: '', nfStage: st }),
        cards: cs.sort((a, b) => this.dd(a.next.due) - this.dd(b.next.due)).map(o => Object.assign(deco(o), { first: si === 0, last: si === STG.length - 1, left: () => move(o, -1), right: () => move(o, 1) })) }; });
    // KPIs
    const sumP = a => a.reduce((t, o) => t + o.premium, 0), sumC = a => a.reduce((t, o) => t + o.premium * o.rate / 100, 0);
    const wonQ = base.filter(o => (o.status === 'Won' || o.status === 'Onboarded') && inQ(o.closedOn));
    const closed12 = base.filter(o => o.status !== 'Open' && o.closedOn >= '2025-09-24');
    const won12 = closed12.filter(o => o.status !== 'Lost');
    const target = 400e6, wonP = sumP(wonQ);
    const overdueList = open.filter(o => this.flags(o).nextOverdue);
    const m = { pipe: this.rwf(sumP(open)), pipeSub: open.length + ' open opportunities', comm: this.rwf(sumC(open)), commSub: 'Avg. ' + (open.length ? Math.round(sumC(open) / sumP(open) * 1000) / 10 : 0) + '% brokerage',
      wComm: this.rwf(open.reduce((t, o) => t + o.premium * o.rate / 100 * this.prob(o) / 100, 0)), won: this.rwf(wonP), targetBar: 'width:' + Math.min(100, Math.round(wonP / target * 100)) + '%', targetText: Math.round(wonP / target * 100) + '% of RWF 400M Q3 target · ' + wonQ.length + ' deals',
      conv: closed12.length ? Math.round(won12.length / closed12.length * 100) + '%' : '—', convSub: won12.length + ' won of ' + closed12.length + ' closed, 12 months', overdue: overdueList.length, overdueSub: open.filter(o => this.flags(o).inactive).length + ' deals inactive ' + th.inactive + '+ days' };
    // due tiles
    const dueCat = o => { const n = this.dd(o.next.due); return n < 0 ? 'past' : n === 0 ? 'today' : n <= 7 ? 'week' : 'later'; };
    const dueDefs = [['past', 'Past due', 'background:#FBE9E7;color:#A8261B;border-color:#FBE9E7'], ['today', 'Due today', 'background:#FCF0DC;color:#8A4B08;border-color:#FCF0DC'], ['week', 'Due this week', 'background:#FFFFFF;color:#1B1F24'], ['later', 'Later', 'background:#FFFFFF;color:#5B616B']];
    const dueTiles = dueDefs.map(d => ({ label: d[1], count: open.filter(o => dueCat(o) === d[0]).length, style: d[2] + (s.chip === 'due:' + d[0] ? ';outline:2px solid ' + accent : ''), pick: () => this.setState({ view: 'list', chip: 'due:' + d[0], statusChip: 'Open' }) }));
    // list
    const chipFilter = o => { const c = s.chip; if (!c) return true; if (c.indexOf('due:') === 0) return o.status === 'Open' && dueCat(o) === c.slice(4); if (c === 'wonQ') return (o.status === 'Won' || o.status === 'Onboarded') && inQ(o.closedOn); if (c === 'closed') return o.status !== 'Open'; if (c === 'overdue') return o.status === 'Open' && this.flags(o).nextOverdue; return true; };
    const chipNames = { 'due:past': 'Next action past due', 'due:today': 'Next action due today', 'due:week': 'Next action due this week', 'due:later': 'Next action later', wonQ: 'Won this quarter', closed: 'Closed in 12 months', overdue: 'Overdue actions' };
    const stChips = ['All', 'Open', 'On hold', 'Won', 'Onboarded', 'Lost'];
    const stMatch = (o, c) => c === 'All' || (c === 'Open' ? o.status === 'Open' && o.stage !== 'On hold' : c === 'On hold' ? o.status === 'Open' && o.stage === 'On hold' : o.status === c);
    const listBase = base.filter(chipFilter);
    const rows = listBase.filter(o => stMatch(o, s.statusChip)).sort((a, b) => (a.status === 'Open' ? 0 : 1) - (b.status === 'Open' ? 0 : 1) || a.next.due.localeCompare(b.next.due)).map(deco);
    const statusChips = stChips.map(c => ({ label: c, count: listBase.filter(o => stMatch(o, c)).length, style: this.pill(c === s.statusChip, accent), pick: () => this.setState({ statusChip: c }) }));
    // forecast
    const months = [['Past close date', o => this.dd(o.close) < 0], ['Oct 2026', o => o.close.slice(0, 7) === '2026-10'], ['Nov 2026', o => o.close.slice(0, 7) === '2026-11'], ['Dec 2026', o => o.close.slice(0, 7) === '2026-12'], ['2027', o => o.close >= '2027-01-01']];
    const fcRaw = months.map(mm => { const xs = open.filter(o => mm[1](o) && !(mm[0] !== 'Past close date' && this.dd(o.close) < 0)); const w = xs.reduce((t, o) => t + o.premium * this.prob(o) / 100, 0); return { label: mm[0], n: xs.length, p: sumP(xs), w: w, c: xs.reduce((t, o) => t + o.premium * o.rate / 100 * this.prob(o) / 100, 0) }; });
    const fmax = Math.max.apply(null, fcRaw.map(x => x.w).concat([1]));
    const fc = fcRaw.map(x => ({ label: x.label, n: x.n, pS: this.rwf(x.p), wS: this.rwf(x.w), cS: this.rwf(x.c), bar: 'height:' + Math.max(2, Math.round(x.w / fmax * 190)) + 'px', tip: x.label + ': ' + x.n + ' deals, weighted ' + this.rwf(x.w), labelStyle: x.label === 'Past close date' && x.n ? 'color:#A8261B' : '' }));
    const fcT = { n: open.length, pS: this.rwf(sumP(open)), wS: this.rwf(fcRaw.reduce((t, x) => t + x.w, 0)), cS: this.rwf(fcRaw.reduce((t, x) => t + x.c, 0)) };
    // dashboard
    const lostAll = base.filter(o => o.status === 'Lost');
    const dk = [['Pipeline premium', m.pipe, open.length + ' deals'], ['Pipeline commission', m.comm, 'Expected'], ['Weighted commission', m.wComm, 'Probability adjusted'], ['Business won', m.won, 'This quarter'], ['Conversion rate', m.conv, 'Won ÷ closed'], ['Target achievement', Math.round(wonP / target * 100) + '%', this.rwf(wonP) + ' / RWF 400M'], ['Overdue actions', String(m.overdue), 'Open deals', 'color:#A8261B'], ['Lost opportunities', String(lostAll.length), 'Last 12 months']].map(x => ({ label: x[0], val: x[1], sub: x[2], valStyle: x[3] || '' }));
    const blues = ['#BFD6F2', '#9DC0EA', '#7AAAE2', '#5794DA', '#2a78d6', '#1F5FA8'];
    const fmaxP = Math.max.apply(null, STG.map(st => sumP(open.filter(o => o.stage === st))).concat([1]));
    const tot = sumP(open) || 1;
    const funnel = STG.map((st, i) => { const xs = open.filter(o => o.stage === st), p = sumP(xs); return { name: st, n: xs.length, pS: this.rwf(p), color: blues[i], bar: 'width:' + Math.max(4, Math.round(p / fmaxP * 100)) + '%', tip: st + ': ' + xs.length + ' deals, ' + this.rwf(p) + ' (' + Math.round(p / tot * 100) + '%)' }; });
    const ageB = [['< 30 days', 0, 29], ['30–60 days', 30, 60], ['61–90 days', 61, 90], ['> 90 days', 91, 9999]];
    const agC = ageB.map(b => open.filter(o => { const a = this.since(o.created); return a >= b[1] && a <= b[2]; }).length);
    const agMax = Math.max.apply(null, agC.concat([1]));
    const aging = ageB.map((b, i) => ({ label: b[0], n: agC[i], bar: 'height:' + Math.max(2, Math.round(agC[i] / agMax * 120)) + 'px', tip: b[0] + ': ' + agC[i] + ' deals' }));
    const mon = [['Jan', 180, 18], ['Feb', 210, 21], ['Mar', 195, 20], ['Apr', 240, 24], ['May', 260, 26], ['Jun', 230, 23], ['Jul', 300, 31], ['Aug', 285, 29], ['Sep', 320, 33]];
    const monthly = mon.map(x => ({ m: x[0], pBar: 'height:' + Math.round(x[1] / 330 * 140) + 'px', cBar: 'height:' + Math.round(x[2] / 330 * 140) + 'px', tip: x[0] + ': premium RWF ' + x[1] + 'M, commission RWF ' + x[2] + 'M' }));
    const tatD = [['All insurers', 6], ['Sanlam', 4], ['Britam', 5], ['Old Mutual', 6], ['Prime Insurance', 7], ['Radiant', 9], ['MUA', 11]];
    const tat = tatD.map((x, i) => ({ name: x[0], days: x[1], bar: 'width:' + Math.round(x[1] / 12 * 100) + '%;background:' + (i === 0 ? '#5B616B' : x[1] > 8 ? '#eb6834' : '#2a78d6') }));
    const reasons = ['Price', 'Client chose competitor', 'No decision', 'Insufficient cover', 'Other'];
    const extraLost = { 'Price': 2, 'Client chose competitor': 2, 'No decision': 1, 'Insufficient cover': 0, 'Other': 1 };
    const rc = reasons.map(r => lostAll.filter(o => o.lostReason === r).length + extraLost[r]);
    const rmax = Math.max.apply(null, rc.concat([1]));
    const lostReasons = reasons.map((r, i) => ({ name: r, n: rc[i], bar: 'width:' + Math.round(rc[i] / rmax * 100) + '%' }));
    const urgent = overdueList.slice().sort((a, b) => a.next.due.localeCompare(b.next.due)).slice(0, 6).map(deco);
    // automation
    const fired = { r1: s.opps.filter(o => this.since(o.created) <= 7).length, r2: s.opps.filter(o => this.flags(o).inactive).length, r3: s.opps.reduce((t, o) => t + o.insurers.filter(i => i.status === 'Awaiting').length, 0), r4: s.opps.filter(o => this.flags(o).insurerLate).length, r5: s.opps.filter(o => this.flags(o).allQuotes).length, r6: s.opps.filter(o => o.status === 'Open' && o.stage === 'Follow up').length, r7: s.opps.filter(o => this.flags(o).closeOverdue).length, r8: s.opps.filter(o => o.status === 'Won').length, r9: s.opps.filter(o => o.status === 'Lost').length, r10: s.opps.filter(o => this.flags(o).escalated).length };
    const R = (k, a, nk, b, action) => ({ k, a, nk, b, action });
    const ruleDefs = [R('r1', 'New lead created', 'firstContact', 'day(s) to first contact', 'Assign owner (round robin) and create the first-contact task'), R('r2', 'No activity for', 'inactive', 'days', 'Notify the broker and flag the opportunity as inactive'), R('r3', 'RFQ sent to insurer', 'rfqDue', 'days to respond', 'Start insurer response tracking'), R('r4', 'Insurer response overdue by', 'insurerLate', 'day(s)', 'Generate a follow-up reminder for the broker'), R('r5', 'All quotations received', '', '', 'Prompt the broker to prepare the comparison'), R('r6', 'Proposal submitted, follow up after', 'followUp', 'days', 'Schedule the client follow-up'), R('r7', 'Closing date passed', '', '', 'Flag the opportunity as overdue'), R('r8', 'Opportunity won', '', '', 'Start policy placement and administration'), R('r9', 'Opportunity lost', '', '', 'Require loss reason and competitor'), R('r10', 'Inactive for', 'escalate', 'days', 'Escalate to the team manager for review')];
    const rules = ruleDefs.map(r => ({ a: r.a, b: r.b, hasN: !!r.nk, n: r.nk ? th[r.nk] : 0, action: r.action, on: s.on[r.k], fired: fired[r.k], rowStyle: s.on[r.k] ? '' : 'color:#5B616B',
      toggle: () => this.setState({ on: Object.assign({}, this.state.on, { [r.k]: !this.state.on[r.k] }) }),
      setN: e => { const v = Math.max(0, Number(this.val(e)) || 0); this.setState({ th: Object.assign({}, this.state.th, { [r.nk]: v }) }); } }));
    const probRows = STG.map(st => ({ name: st, p: s.probs[st], set: e => this.setState({ probs: Object.assign({}, this.state.probs, { [st]: Math.min(100, Math.max(0, Number(this.val(e)) || 0)) }) }) }));
    const autoLog = [];
    s.opps.forEach(o => { const fl = this.flags(o);
      if (fl.escalated) autoLog.push('OPP-' + o.id + ' ' + o.client + ': escalated to Aline Mukamana, no activity for ' + fl.idle + ' days');
      else if (fl.inactive) autoLog.push('OPP-' + o.id + ' ' + o.client + ': flagged inactive and ' + o.owner + ' notified (' + fl.idle + ' days)');
      if (fl.insurerLate) autoLog.push('OPP-' + o.id + ': follow-up reminder created, ' + o.insurers.filter(i => i.status === 'Awaiting').map(i => i.name).join(', ') + ' response overdue');
      if (fl.allQuotes && o.stage === 'Quotation sent') autoLog.push('OPP-' + o.id + ': all quotes in, comparison prompt sent to ' + o.owner);
      if (fl.closeOverdue) autoLog.push('OPP-' + o.id + ': closing date passed, flagged overdue'); });
    // drawer
    const raw = s.opps.find(o => o.id === s.selId);
    let d = {}, dtabs = [];
    if (raw) { const fl = this.flags(raw), x = deco(raw); const dl = this.dd(raw.close);
      const pl = ['Bind cover with the insurer', 'Issue debit note to client', 'Create the policy record', 'Complete client onboarding and KYC'];
      d = Object.assign(x, { status: raw.status === 'Open' ? (raw.stage === 'On hold' ? 'On hold' : 'Active') : stageLabel(raw), statusTone: this.tone(raw.status === 'Open' ? (raw.stage === 'On hold' ? 'grey' : 'green') : stageTone(raw)),
        livesText: raw.lives ? ' · ' + raw.lives + (raw.cls === 'Motor fleet' ? ' vehicles' : ' lives') : '', premiumF: this.rwfF(raw.premium), commF: this.rwfF(raw.premium * raw.rate / 100),
        probWhy: raw.probOverride !== '' ? 'Override: ' + (raw.probReason || 'no reason given') : 'Stage default', closeF: this.fmtD(raw.close), closeLeft: raw.status !== 'Open' ? 'closed' : dl < 0 ? Math.abs(dl) + ' days overdue' : dl + ' days left', closeStyle: fl.closeOverdue ? 'color:#A8261B' : '',
        ratePct: raw.rate, allQuotes: fl.allQuotes, isOpen: raw.status === 'Open', onHold: raw.stage === 'On hold' && raw.status === 'Open', notOnHold: raw.stage !== 'On hold', isWon: raw.status === 'Won' || raw.status === 'Onboarded', isWonOnly: raw.status === 'Won', isOnboarded: raw.status === 'Onboarded', isLost: raw.status === 'Lost', closedS: this.fmtD(raw.closedOn),
        activities: raw.activities.map(a => Object.assign({}, a, { whenS: this.fmtS(a.when) })),
        insurers: raw.insurers.map((i, k) => { const late = i.status === 'Awaiting' && this.dd(i.due) < 0; return Object.assign({}, i, { rfqS: this.fmtS(i.rfq), dueS: this.fmtS(i.due), premText: i.status === 'Received' ? ' · quoted ' + this.rwfF(i.premium) : '', statusText: late ? 'Overdue' : i.status, tone: this.tone(i.status === 'Received' ? 'green' : i.status === 'Declined' ? 'grey' : late ? 'red' : 'amber'), awaiting: i.status === 'Awaiting',
          setDraft: e => this.upd(raw.id, y => { y.insurers[k].draft = this.val(e); }),
          receive: () => { const v = Number(i.draft); if (!v) return this.flash('Enter the quoted premium'); this.upd(raw.id, y => { y.insurers[k].status = 'Received'; y.insurers[k].premium = v; y.last = '2026-09-24'; y.activities.unshift({ when: '2026-09-24', who: 'Kevin Rumanyika', type: 'Note', text: i.name + ' quoted ' + this.rwfF(v) }); if (y.stage === 'Enquiry' || y.stage === 'Request for info') { y.stage = 'Quotation sent'; y.since = '2026-09-24'; } }, i.name + ' quote recorded'); },
          chase: () => this.upd(raw.id, y => { y.last = '2026-09-24'; y.activities.unshift({ when: '2026-09-24', who: 'Kevin Rumanyika', type: 'Email', text: 'Chased ' + i.name + ' for the quote' }); }, 'Chase email sent to ' + i.name),
          decline: () => this.upd(raw.id, y => { y.insurers[k].status = 'Declined'; }, i.name + ' marked as declined') }); }),
        noInsurers: raw.insurers.length === 0, docs: raw.docs, noDocs: raw.docs.length === 0,
        placement: pl.map((n, k) => ({ name: n, done: !!(raw.placement && raw.placement[k]), toggle: () => this.upd(raw.id, y => { y.placement = y.placement || [false, false, false, false]; y.placement[k] = !y.placement[k]; }) })),
        placementOpen: !(raw.placement && raw.placement.every(Boolean)) });
      dtabs = [['over', 'Overview'], ['act', 'Activities · ' + raw.activities.length], ['rfq', 'RFQs and quotes · ' + raw.insurers.length], ['docs', 'Documents · ' + raw.docs.length], ['dec', 'Decision and placement']].map(t => ({ label: t[1], style: this.tabSt(t[0] === s.dtab, accent), pick: () => this.setState({ dtab: t[0] }) })); }
    const dt = {}; ['over', 'act', 'rfq', 'docs', 'dec'].forEach(k => dt[k] = s.dtab === k);
    const setEd = k => e => this.setState({ ed: Object.assign({}, this.state.ed, { [k]: this.val(e) }) });
    const nf = s.nf, nfon = {}, nfe = {}; Object.keys(this.blankLead()).forEach(k => { nfon[k] = e => this.setState({ nf: Object.assign({}, this.state.nf, { [k]: this.val(e) }), nfErr: '' }); nfe[k] = s.nfErr && ['client', 'contactName', 'phone', 'premium', 'close'].indexOf(k) >= 0 && !String(nf[k] || '').trim() ? 'border-color:#A8261B' : ''; });
    const fon = {}; Object.keys(s.f).forEach(k => fon[k] = e => this.setState({ f: Object.assign({}, this.state.f, { [k]: this.val(e) }) }));
    const nFilters = Object.keys(s.f).filter(k => s.f[k]).length;
    return {
      accent, toast: s.toast,
      bizTabs: [['All', 'All business'], ['New', 'New business'], ['Renewal', 'Renewals'], ['Cross-sell', 'Cross-sell']].map(b => ({ label: b[1], style: b[0] === s.biz ? 'background:#FFFFFF;color:' + accent + ';font-weight:600' : 'background:transparent;color:#5B616B', pick: () => this.setState({ biz: b[0] }) })),
      views: [['kanban', 'Kanban'], ['list', 'List'], ['forecast', 'Forecast'], ['dash', 'Dashboard'], ['auto', 'Automation']].map(v => ({ label: v[1], style: v[0] === s.view ? 'background:#FFFFFF;color:' + accent + ';font-weight:600' : 'background:transparent;color:#5B616B', pick: () => this.setState({ view: v[0] }) })),
      v: { kanban: s.view === 'kanban', list: s.view === 'list', forecast: s.view === 'forecast', dash: s.view === 'dash', auto: s.view === 'auto' },
      warn: { show: overdueList.length > 0 && s.view !== 'auto', count: overdueList.length, text: overdueList.slice(0, 3).map(o => o.client).join(', ') + (overdueList.length > 3 ? ' and others' : '') + ' need attention.', view: () => this.setState({ view: 'list', chip: 'overdue', statusChip: 'Open' }) },
      m, k: { open: () => this.setState({ view: 'list', chip: '', statusChip: 'Open' }), won: () => this.setState({ view: 'list', chip: 'wonQ', statusChip: 'All' }), closed: () => this.setState({ view: 'list', chip: 'closed', statusChip: 'All' }), overdue: () => this.setState({ view: 'list', chip: 'overdue', statusChip: 'Open' }) },
      dueTiles, q: s.q, setQ: e => this.setState({ q: this.val(e) }), showFilters: s.showFilters, toggleFilters: () => this.setState({ showFilters: !s.showFilters }), filterCount: nFilters ? ' · ' + nFilters : '', filterBtnStyle: nFilters ? 'border-color:' + accent + ';color:' + accent : '',
      f: s.f, fon, clearFilters: () => this.setState({ f: { range: '', owner: '', cls: '', ctype: '', source: '', insurer: '', activity: '' } }),
      hasActiveChip: !!s.chip && s.view === 'list', activeChip: chipNames[s.chip] || '', clearChip: () => this.setState({ chip: '' }),
      shownText: s.view === 'list' ? rows.length + ' shown' : open.length + ' open · ' + this.rwf(sumP(open)),
      cols, rows, noRows: rows.length === 0, statusChips, fc, fcT, dk, funnel, aging, monthly, tat, lostReasons, lostTotal: rc.reduce((a, b) => a + b, 0), urgent,
      rules, probRows, stageWarn: s.stageWarn, setStageWarn: e => this.setState({ stageWarn: Number(this.val(e)) || 0 }), autoLog: autoLog.length ? autoLog : ['Nothing triggered today.'], saveRules: () => this.flash('Automation rules saved'),
      drawerOpen: !!raw, d, dtabs, dt, closeDrawer: () => this.setState({ selId: null }),
      editing: s.editing, notEditing: !s.editing, editLabel: s.editing ? 'Cancel' : 'Edit', ed: s.ed, edon: { premium: setEd('premium'), rate: setEd('rate'), close: setEd('close'), owner: setEd('owner'), probOverride: setEd('probOverride'), probReason: setEd('probReason'), notes: setEd('notes') },
      toggleEdit: () => this.setState({ editing: !s.editing, ed: raw ? { premium: raw.premium, rate: raw.rate, close: raw.close, owner: raw.owner, probOverride: raw.probOverride, probReason: raw.probReason, notes: raw.notes } : {} }),
      saveEdit: () => { const e = s.ed; if (e.probOverride !== '' && !String(e.probReason || '').trim()) return this.flash('Give a reason for the probability override'); this.upd(raw.id, y => { y.premium = Number(e.premium) || y.premium; y.rate = Number(e.rate) || y.rate; y.close = e.close || y.close; y.owner = e.owner; y.probOverride = e.probOverride === '' ? '' : Number(e.probOverride); y.probReason = e.probReason; y.notes = e.notes; y.last = '2026-09-24'; }, 'Opportunity updated'); this.setState({ editing: false }); },
      nextEdit: s.nextEdit, notNextEdit: !s.nextEdit, nx: s.nx, nxon: { text: e => this.setState({ nx: Object.assign({}, this.state.nx, { text: this.val(e) }) }), due: e => this.setState({ nx: Object.assign({}, this.state.nx, { due: this.val(e) }) }) },
      completeNext: () => { this.upd(raw.id, y => { y.activities.unshift({ when: '2026-09-24', who: 'Kevin Rumanyika', type: 'Note', text: 'Completed: ' + y.next.text }); y.last = '2026-09-24'; }, 'Done. Set the next action.'); this.setState({ nextEdit: true, nx: { text: '', due: this.addDays(3) } }); },
      editNext: () => this.setState({ nextEdit: true, nx: { text: raw.next.text, due: raw.next.due } }), cancelNext: () => this.setState({ nextEdit: false }),
      saveNext: () => { if (!s.nx.text.trim() || !s.nx.due) return this.flash('Every open deal needs a next action and date'); this.upd(raw.id, y => { y.next = { text: s.nx.text, due: s.nx.due }; }, 'Next action saved'); this.setState({ nextEdit: false }); },
      af: s.af, afon: { type: e => this.setState({ af: Object.assign({}, this.state.af, { type: this.val(e) }) }), text: e => this.setState({ af: Object.assign({}, this.state.af, { text: this.val(e) }) }) },
      addActivity: () => { if (!s.af.text.trim()) return; this.upd(raw.id, y => { y.activities.unshift({ when: '2026-09-24', who: 'Kevin Rumanyika', type: s.af.type, text: s.af.text }); y.last = '2026-09-24'; }, s.af.type + ' logged. Inactivity clock reset.'); this.setState({ af: { type: 'Call', text: '' } }); },
      rfqIns: s.rfqIns, setRfqIns: e => this.setState({ rfqIns: this.val(e) }), rfqDays: th.rfqDue,
      sendRfq: () => { if (raw.insurers.some(i => i.name === s.rfqIns)) return this.flash(s.rfqIns + ' already has this RFQ'); this.upd(raw.id, y => { y.insurers.push({ name: s.rfqIns, rfq: '2026-09-24', due: this.addDays(th.rfqDue), status: 'Awaiting', premium: 0, draft: '' }); y.last = '2026-09-24'; y.activities.unshift({ when: '2026-09-24', who: 'System', type: 'Note', text: 'RFQ sent to ' + s.rfqIns + '. Response tracking started.' }); }, 'RFQ sent to ' + s.rfqIns + '. Response due in ' + th.rfqDue + ' days.'); },
      docType: s.docType, setDocType: e => this.setState({ docType: this.val(e) }), uploadDoc: () => this.upd(raw.id, y => { y.docs.unshift({ name: s.docType + '.pdf', date: '24 Sep' }); y.last = '2026-09-24'; }, s.docType + ' uploaded'),
      markWon: () => { this.upd(raw.id, y => { y.status = 'Won'; y.closedOn = '2026-09-24'; y.placement = [false, false, false, false]; y.next = { text: 'Bind cover with the insurer', due: this.addDays(2) }; }, raw.client + ' won. Placement tasks created for Eric Habimana.'); this.setState({ dtab: 'dec' }); },
      startLost: () => this.setState({ lostOpen: true }), lostOpen: s.lostOpen, lost: s.lost, lostInvalid: !s.lost.reason || !s.lost.comp.trim(),
      setReason: e => this.setState({ lost: Object.assign({}, s.lost, { reason: this.val(e) }) }), setComp: e => this.setState({ lost: Object.assign({}, s.lost, { comp: this.val(e) }) }),
      confirmLost: () => { this.upd(raw.id, y => { y.status = 'Lost'; y.closedOn = '2026-09-24'; y.lostReason = s.lost.reason; y.competitor = s.lost.comp; }, raw.client + ' marked lost (' + s.lost.reason + ')'); this.setState({ lostOpen: false }); },
      putOnHold: () => this.upd(raw.id, y => { y.stage = 'On hold'; y.since = '2026-09-24'; y.holdReason = 'Paused by broker'; }, 'Put on hold'),
      reactivate: () => this.upd(raw.id, y => { y.stage = 'Follow up'; y.since = '2026-09-24'; y.last = '2026-09-24'; }, 'Reactivated in Follow up'),
      markOnboarded: () => this.upd(raw.id, y => { y.status = 'Onboarded'; }, raw.client + ' onboarded. Policy created in Policy management.'),
      reopenDeal: () => this.upd(raw.id, y => { y.status = 'Open'; y.closedOn = ''; y.stage = 'Negotiation'; y.since = '2026-09-24'; }, 'Opportunity reopened'),
      leadOpen: s.leadOpen, nf, nfon, nfe, nfErr: s.nfErr, nfStage: s.nfStage, newLead: () => this.setState({ leadOpen: true, nf: this.blankLead(), nfErr: '', nfStage: 'Enquiry' }), closeLead: () => this.setState({ leadOpen: false }),
      saveLead: () => { const L = s.nf; const miss = ['client', 'contactName', 'phone', 'premium', 'close'].filter(k => !String(L[k] || '').trim()); if (miss.length) return this.setState({ nfErr: 'Fill in the highlighted fields: company, contact person, phone, premium and expected close.' });
        const brokers = ['Kevin Rumanyika', 'Marie Uwase', 'Jean Bosco Niyonzima']; const owner = L.owner.indexOf('Auto') === 0 ? brokers[s.rr % 3] : L.owner; const id = s.nextNum;
        const o = { id: id, client: L.client, industry: L.industry || '—', cls: L.cls, product: L.cls, lives: Number(L.lives) || 0, premium: Number(L.premium), rate: 10, stage: s.nfStage, since: '2026-09-24', created: '2026-09-24', owner: owner, close: L.close, next: { text: 'First contact with ' + L.contactName, due: this.addDays(th.firstContact) }, last: '2026-09-24', source: L.source, ctype: L.ctype, biz: L.biz, currentInsurer: L.currentInsurer || 'None', location: L.location || '—', contactName: L.contactName, contactTitle: L.contactTitle || '—', phone: L.phone, email: L.email || '—', notes: L.notes, status: 'Open', insurers: [], docs: [], probOverride: '', probReason: '', strategic: false, placement: null, holdReason: '', lostReason: '', competitor: '', closedOn: '',
          activities: [{ when: '2026-09-24', who: 'System', type: 'Note', text: 'Lead created and assigned to ' + owner + '. First-contact task due ' + this.fmtS(this.addDays(th.firstContact)) + '.' }] };
        this.setState({ opps: s.opps.concat([o]), leadOpen: false, nextNum: id + 1, rr: s.rr + 1, selId: id, dtab: 'over', view: 'kanban', biz: 'All' }); this.flash('Lead OPP-' + id + ' created and assigned to ' + owner); }
    };
  }
  addDays(n) { const d = new Date(2026, 8, 24 + Number(n || 0)); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); }

  view(V) {
    return (
      <>
      <div className="w-full h-screen flex font-sans text-[#1B1F24] bg-[#F4F3EF] overflow-hidden relative">
        <Sidebar active="pipeline" accent={V.accent} />
        <div className="grow flex flex-col min-w-0">
          <Topbar accent={V.accent} />
          <main className="grow p-[24px_28px] box-border flex flex-col gap-[18px] min-h-0 overflow-auto">
            <div className="flex items-end justify-between gap-[16px]">
              <div className="flex flex-col gap-[4px]">
                <h1 className="m-0 text-[26px] font-semibold tracking-[-0.015em]">
                  Sales pipeline
                </h1>
                <div className="text-[14px] text-[#5B616B]">
                  Leads, new business, renewals and cross-sell opportunities in one place.
                </div>
              </div>
              <div className="flex gap-[8px] items-center">
                <div role="group" aria-label="Business type" className="flex bg-[#ECEAE3] rounded-[10px] p-[3px] gap-[2px]">
                  {(V.bizTabs || []).map((_bt, _bt_i) => (
                    <React.Fragment key={_bt_i}>
                      <button onClick={_bt?.pick} className="h-[32px] border-0" style={css(`${_bt?.style ?? ''}`)}>
                        {_bt?.label}
                      </button>
                    </React.Fragment>
                  ))}
                </div>
                <button onClick={V.newLead} className="text-[#FFFFFF]" style={css(`background: ${V.accent ?? ''}; border-color: ${V.accent ?? ''}`)}>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M12 5v14M5 12h14" />
                  </svg>
                  New lead
                </button>
              </div>
            </div>
            {V.warn?.show ? (
              <>
                <div role="alert" className="flex items-center gap-[12px] p-[10px_14px] rounded-[10px] bg-[#FBE9E7] text-[#A8261B] text-[14px]">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M12 3l10 18H2z" />
                    <path d="M12 10v4M12 17v.5" />
                  </svg>
                  <span className="grow">
                    <b>
                      {V.warn?.count}{" overdue actions."}
                    </b>
                    {" "}{V.warn?.text}
                  </span>
                  <button onClick={V.warn?.view} className="h-[30px] text-[#A8261B] border-[#F0C4BE]">
                    Show them
                  </button>
                </div>
              </>
            ) : null}
            <div className="grid grid-cols-[repeat(6,minmax(0,1fr))] gap-[12px]">
              <button onClick={V.k?.open} className="h-auto p-[14px_16px] text-left font-normal whitespace-normal items-start justify-start bg-[#FFFFFF] border border-[#DEDBD2] rounded-[12px] flex gap-[12px] min-w-0">
                <span className="w-[36px] h-[36px] shrink-0 rounded-[10px] bg-[#E3EDF5] text-[#174766] flex items-center justify-center">
                  <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M12 3l9 5-9 5-9-5z" />
                    <path d="M3 13l9 5 9-5" />
                  </svg>
                </span>
                <span className="flex flex-col gap-[2px] min-w-0">
                  <span className="text-[12px] font-medium text-[#5B616B]">
                    Total pipeline
                  </span>
                  <span className="text-[21px] font-semibold tracking-[-0.01em] text-[#1B1F24] whitespace-nowrap">
                    {V.m?.pipe}
                  </span>
                  <span className="text-[12px] text-[#5B616B]">
                    {V.m?.pipeSub}
                  </span>
                </span>
              </button>
              <button onClick={V.k?.open} className="h-auto p-[14px_16px] text-left font-normal whitespace-normal items-start justify-start bg-[#FFFFFF] border border-[#DEDBD2] rounded-[12px] flex gap-[12px] min-w-0">
                <span className="w-[36px] h-[36px] shrink-0 rounded-[10px] bg-[#E4F2E8] text-[#1E6B3A] flex items-center justify-center">
                  <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <ellipse cx="12" cy="6" rx="7" ry="3" />
                    <path d="M5 6v6c0 1.7 3.1 3 7 3s7-1.3 7-3V6M5 12v6c0 1.7 3.1 3 7 3s7-1.3 7-3v-6" />
                  </svg>
                </span>
                <span className="flex flex-col gap-[2px] min-w-0">
                  <span className="text-[12px] font-medium text-[#5B616B]">
                    Expected commission
                  </span>
                  <span className="text-[21px] font-semibold tracking-[-0.01em] text-[#1B1F24] whitespace-nowrap">
                    {V.m?.comm}
                  </span>
                  <span className="text-[12px] text-[#5B616B]">
                    {V.m?.commSub}
                  </span>
                </span>
              </button>
              <button onClick={V.k?.open} className="h-auto p-[14px_16px] text-left font-normal whitespace-normal items-start justify-start bg-[#FFFFFF] border border-[#DEDBD2] rounded-[12px] flex gap-[12px] min-w-0">
                <span className="w-[36px] h-[36px] shrink-0 rounded-[10px] bg-[#EEE8F6] text-[#5B3F8C] flex items-center justify-center">
                  <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <circle cx="12" cy="12" r="9" />
                    <circle cx="12" cy="12" r="5" />
                    <circle cx="12" cy="12" r="1" />
                  </svg>
                </span>
                <span className="flex flex-col gap-[2px] min-w-0">
                  <span className="text-[12px] font-medium text-[#5B616B]">
                    Weighted commission
                  </span>
                  <span className="text-[21px] font-semibold tracking-[-0.01em] text-[#1B1F24] whitespace-nowrap">
                    {V.m?.wComm}
                  </span>
                  <span className="text-[12px] text-[#5B616B]">
                    Probability adjusted
                  </span>
                </span>
              </button>
              <button onClick={V.k?.won} className="h-auto p-[14px_16px] text-left font-normal whitespace-normal flex-col items-stretch gap-[4px] bg-[#E4F2E8] border border-[#E4F2E8] rounded-[12px]">
                <span className="flex justify-between text-[12px] font-medium text-[#1E6B3A]">
                  <span>
                    Won this quarter
                  </span>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M8 4h8v5a4 4 0 0 1-8 0z" />
                    <path d="M8 6H4a3 3 0 0 0 4 4M16 6h4a3 3 0 0 1-4 4M12 13v4M8 21h8M10 17h4" />
                  </svg>
                </span>
                <span className="text-[21px] font-semibold text-[#1E6B3A]">
                  {V.m?.won}
                </span>
                <span className="h-[6px] bg-[#FFFFFF] rounded-[3px] block overflow-hidden">
                  <span className="block h-[6px] bg-[#1E6B3A]" style={css(`${V.m?.targetBar ?? ''}`)} />
                </span>
                <span className="text-[12px] text-[#1E6B3A]">
                  {V.m?.targetText}
                </span>
              </button>
              <button onClick={V.k?.closed} className="h-auto p-[14px_16px] text-left font-normal whitespace-normal items-start justify-start bg-[#FFFFFF] border border-[#DEDBD2] rounded-[12px] flex gap-[12px] min-w-0">
                <span className="w-[36px] h-[36px] shrink-0 rounded-[10px] bg-[#E3EDF5] text-[#174766] flex items-center justify-center">
                  <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M3 17l6-6 4 4 8-8" />
                    <path d="M15 7h6v6" />
                  </svg>
                </span>
                <span className="flex flex-col gap-[2px] min-w-0">
                  <span className="text-[12px] font-medium text-[#5B616B]">
                    Conversion rate
                  </span>
                  <span className="text-[21px] font-semibold tracking-[-0.01em] text-[#1B1F24] whitespace-nowrap">
                    {V.m?.conv}
                  </span>
                  <span className="text-[12px] text-[#5B616B]">
                    {V.m?.convSub}
                  </span>
                </span>
              </button>
              <button onClick={V.k?.overdue} className="h-auto p-[14px_16px] text-left font-normal whitespace-normal items-start justify-start bg-[#FFFFFF] border border-[#DEDBD2] rounded-[12px] flex gap-[12px] min-w-0">
                <span className="w-[36px] h-[36px] shrink-0 rounded-[10px] bg-[#FBE9E7] text-[#A8261B] flex items-center justify-center">
                  <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M12 3l10 18H2z" />
                    <path d="M12 10v4M12 17v.5" />
                  </svg>
                </span>
                <span className="flex flex-col gap-[2px] min-w-0">
                  <span className="text-[12px] font-medium text-[#5B616B]">
                    Overdue actions
                  </span>
                  <span className="text-[21px] font-semibold tracking-[-0.01em] text-[#1B1F24] whitespace-nowrap">
                    {V.m?.overdue}
                  </span>
                  <span className="text-[12px] text-[#5B616B]">
                    {V.m?.overdueSub}
                  </span>
                </span>
              </button>
            </div>
            <div className="grid grid-cols-[repeat(4,minmax(0,1fr))] gap-[10px]">
              {(V.dueTiles || []).map((_dt, _dt_i) => (
                <React.Fragment key={_dt_i}>
                  <button onClick={_dt?.pick} className="h-auto p-[10px_14px] justify-between rounded-[10px]" style={css(`${_dt?.style ?? ''}`)}>
                    <span className="flex items-center gap-[8px]">
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <circle cx="12" cy="12" r="9" />
                        <path d="M12 7v5l3 2" />
                      </svg>
                      {_dt?.label}
                    </span>
                    <span className="text-[18px] font-semibold">
                      {_dt?.count}
                    </span>
                  </button>
                </React.Fragment>
              ))}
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
              <input type="search" value={V.q ?? ''} onChange={V.setQ} placeholder="Search client, ref or insurer" aria-label="Search opportunities" className="w-[240px] h-[36px]" />
              <button onClick={V.toggleFilters} style={css(`${V.filterBtnStyle ?? ''}`)}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M4 5h16l-6 8v6l-4-2v-4z" />
                </svg>
                {"Filters"}{V.filterCount}
              </button>
              {V.hasActiveChip ? (
                <>
                  <span className="inline-flex items-center gap-[6px] text-[13px] p-[4px_6px_4px_10px] rounded-[16px] bg-[#E3EDF5] text-[#174766]">
                    {V.activeChip}
                    <button onClick={V.clearChip} aria-label="Clear this filter" className="w-[22px] h-[22px] p-0 border-0 bg-transparent justify-center text-[#174766]">
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M6 6l12 12M18 6L6 18" />
                      </svg>
                    </button>
                  </span>
                </>
              ) : null}
              <span className="ml-auto text-[13px] text-[#5B616B]">
                {V.shownText}
              </span>
            </div>
            {V.showFilters ? (
              <>
                <div className="bg-[#FFFFFF] border border-[#DEDBD2] rounded-[12px] p-[12px_14px] grid grid-cols-[repeat(7,minmax(0,1fr))_auto] gap-[10px] items-end">
                  <label className="text-[12px]">
                    Expected close
                    <select value={V.f?.range ?? ''} onChange={V.fon?.range} className="h-[34px] text-[13px]">
                      <option value="">
                        Any time
                      </option>
                      <option value="overdue">
                        Past close date
                      </option>
                      <option value="30">
                        Next 30 days
                      </option>
                      <option value="q4">
                        Q4 2026
                      </option>
                      <option value="2027">
                        2027
                      </option>
                    </select>
                  </label>
                  <label className="text-[12px]">
                    Broker
                    <select value={V.f?.owner ?? ''} onChange={V.fon?.owner} className="h-[34px] text-[13px]">
                      <option value="">
                        All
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
                    Insurance class
                    <select value={V.f?.cls ?? ''} onChange={V.fon?.cls} className="h-[34px] text-[13px]">
                      <option value="">
                        All
                      </option>
                      <option>
                        Medical
                      </option>
                      <option>
                        Motor fleet
                      </option>
                      <option>
                        Property
                      </option>
                      <option>
                        Liability
                      </option>
                      <option>
                        Marine and cargo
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
                    Client type
                    <select value={V.f?.ctype ?? ''} onChange={V.fon?.ctype} className="h-[34px] text-[13px]">
                      <option value="">
                        All
                      </option>
                      <option>
                        Corporate
                      </option>
                      <option>
                        SME
                      </option>
                      <option>
                        Institution
                      </option>
                      <option>
                        Individual
                      </option>
                    </select>
                  </label>
                  <label className="text-[12px]">
                    Lead source
                    <select value={V.f?.source ?? ''} onChange={V.fon?.source} className="h-[34px] text-[13px]">
                      <option value="">
                        All
                      </option>
                      <option>
                        Referral
                      </option>
                      <option>
                        Existing client
                      </option>
                      <option>
                        Website
                      </option>
                      <option>
                        Tender portal
                      </option>
                      <option>
                        Walk-in
                      </option>
                    </select>
                  </label>
                  <label className="text-[12px]">
                    Insurer
                    <select value={V.f?.insurer ?? ''} onChange={V.fon?.insurer} className="h-[34px] text-[13px]">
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
                      <option>
                        MUA
                      </option>
                    </select>
                  </label>
                  <label className="text-[12px]">
                    Activity
                    <select value={V.f?.activity ?? ''} onChange={V.fon?.activity} className="h-[34px] text-[13px]">
                      <option value="">
                        All
                      </option>
                      <option>
                        Inactive
                      </option>
                      <option>
                        Escalated
                      </option>
                      <option>
                        Stage too long
                      </option>
                    </select>
                  </label>
                  <button onClick={V.clearFilters} className="h-[34px]">
                    Clear all
                  </button>
                </div>
              </>
            ) : null}
            {V.v?.kanban ? (
              <>
                <div className="overflow-x-auto pb-[6px]">
                  <div className="grid grid-cols-[repeat(6,236px)] gap-[12px] items-start">
                    {(V.cols || []).map((_col, _col_i) => (
                      <React.Fragment key={_col_i}>
                        <div className="bg-[#ECEAE3] rounded-[12px] p-[8px] flex flex-col gap-[8px]" style={css(`border-top: 3px solid ${_col?.color ?? ''}`)}>
                          <div className="p-[4px_6px]">
                            <div className="flex justify-between items-center text-[14px] font-semibold">
                              <span>
                                {_col?.n}{". "}{_col?.name}
                              </span>
                              <span className="text-[12px] bg-[#FFFFFF] rounded-[10px] p-[1px_8px]">
                                {_col?.count}
                              </span>
                            </div>
                            <div className="text-[12px] text-[#5B616B]">
                              {_col?.total}{" \u00b7 weighted "}{_col?.weighted}
                            </div>
                          </div>
                          {(_col?.cards || []).map((_o, _o_i) => (
                            <React.Fragment key={_o_i}>
                              <div className="bg-[#FFFFFF] rounded-[10px] p-[10px_12px] flex flex-col gap-[5px] text-[12px]" style={css(`${_o?.border ?? ''}`)}>
                                <div className="flex items-center gap-[6px]">
                                  <span className="font-mono text-[#5B616B]">
                                    {_o?.ref}
                                  </span>
                                  <span className="text-[11px] font-semibold p-[2px_7px] rounded-[6px] whitespace-nowrap" style={css(`${_o?.bizTone ?? ''}`)}>
                                    {_o?.biz}
                                  </span>
                                  {_o?.inactive ? (
                                    <>
                                      <span title={_o?.inactiveText} className="ml-auto text-[#A8261B] flex">
                                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                          <path d="M5 21V4M5 4h11l-2 4 2 4H5" />
                                        </svg>
                                      </span>
                                    </>
                                  ) : null}
                                </div>
                                <button onClick={_o?.select} className="h-auto p-0 border-0 bg-transparent flex-col items-start gap-[1px] text-left whitespace-normal">
                                  <span className="text-[14px] font-semibold">
                                    {_o?.client}
                                  </span>
                                  <span className="text-[12px] font-normal text-[#5B616B]">
                                    {_o?.clsLine}
                                  </span>
                                </button>
                                <div className="flex justify-between items-baseline">
                                  <span className="text-[14px] font-semibold">
                                    {_o?.premiumS}
                                  </span>
                                  <span className="text-[#5B616B]">
                                    {_o?.prob}{"%"}
                                  </span>
                                </div>
                                <div className="text-[#5B616B]">
                                  {"Brokerage "}
                                  <span className="text-[#1B1F24] font-medium">
                                    {_o?.commS}
                                  </span>
                                </div>
                                <div className="flex items-center gap-[4px]" style={css(`${_o?.ageStyle ?? ''}`)}>
                                  {"Stage age "}{_o?.stageAge}{" days"}
                                  {_o?.ageWarn ? (
                                    <>
                                      <span className="text-[#8A4B08] flex">
                                        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                          <path d="M12 3l10 18H2z" />
                                          <path d="M12 10v4M12 17v.5" />
                                        </svg>
                                      </span>
                                    </>
                                  ) : null}
                                </div>
                                <div className="p-[6px_8px] rounded-[8px]" style={css(`${_o?.nextBox ?? ''}`)}>
                                  <div className="font-medium">
                                    {_o?.nextText}
                                  </div>
                                  <div>
                                    {_o?.nextDue}
                                  </div>
                                </div>
                                <div className="text-[#5B616B]">
                                  {"Insurers: "}
                                  <span className="text-[#1B1F24]">
                                    {_o?.insurersText}
                                  </span>
                                </div>
                                <div style={css(`${_o?.contactStyle ?? ''}`)}>
                                  {"Last contact "}{_o?.lastContactS}
                                </div>
                                <div className="flex justify-between items-center pt-[4px] border-t border-t-[#DEDBD2]">
                                  <span className="flex items-center gap-[6px]">
                                    <span title={_o?.owner} className="w-[24px] h-[24px] rounded-full bg-[#E3EDF5] text-[#174766] text-[10px] font-semibold flex items-center justify-center">
                                      {_o?.ownerIni}
                                    </span>
                                    <span style={css(`${_o?.closeStyle ?? ''}`)}>
                                      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                        <rect x="3" y="5" width="18" height="16" rx="2" />
                                        <path d="M3 10h18M8 3v4M16 3v4" />
                                      </svg>
                                      {" "}{_o?.closeS}
                                    </span>
                                  </span>
                                  <span className="flex gap-[4px]">
                                    <button onClick={_o?.left} disabled={!!(_o?.first)} aria-label="Move back a stage" className="w-[26px] h-[26px] p-0 justify-center">
                                      <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                        <path d="M15 6l-6 6 6 6" />
                                      </svg>
                                    </button>
                                    <button onClick={_o?.right} disabled={!!(_o?.last)} aria-label="Move forward a stage" className="w-[26px] h-[26px] p-0 justify-center">
                                      <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                        <path d="M9 6l6 6-6 6" />
                                      </svg>
                                    </button>
                                  </span>
                                </div>
                              </div>
                            </React.Fragment>
                          ))}
                          <button onClick={_col?.add} className="border border-dashed border-[#C9C5BA] bg-transparent justify-center text-[#5B616B]">
                            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                              <path d="M12 5v14M5 12h14" />
                            </svg>
                            Add here
                          </button>
                        </div>
                      </React.Fragment>
                    ))}
                  </div>
                </div>
              </>
            ) : null}
            {V.v?.list ? (
              <>
                <div className="flex gap-[8px] items-center">
                  {(V.statusChips || []).map((_sc, _sc_i) => (
                    <React.Fragment key={_sc_i}>
                      <button onClick={_sc?.pick} className="h-[32px] rounded-[16px]" style={css(`${_sc?.style ?? ''}`)}>
                        {_sc?.label}
                        <span className="text-[12px] opacity-[0.8]">
                          {_sc?.count}
                        </span>
                      </button>
                    </React.Fragment>
                  ))}
                </div>
                <div className="bg-[#FFFFFF] border border-[#DEDBD2] rounded-[12px] overflow-hidden">
                  <div className="grid grid-cols-[96px_minmax(0,1.6fr)_90px_130px_110px_100px_60px_120px_minmax(0,1.3fr)_100px] gap-[10px] p-[10px_16px] text-[12px] font-medium text-[#5B616B] bg-[#F4F3EF]">
                    <span>
                      Ref
                    </span>
                    <span>
                      Client and class
                    </span>
                    <span>
                      Type
                    </span>
                    <span>
                      Stage
                    </span>
                    <span>
                      Premium
                    </span>
                    <span>
                      Commission
                    </span>
                    <span>
                      Prob.
                    </span>
                    <span>
                      Owner
                    </span>
                    <span>
                      Next action
                    </span>
                    <span>
                      Close
                    </span>
                  </div>
                  {(V.rows || []).map((_o, _o_i) => (
                    <React.Fragment key={_o_i}>
                      <button onClick={_o?.select} className="w-full h-auto border-0 border-t border-t-[#DEDBD2] rounded-[0] p-[10px_16px] grid grid-cols-[96px_minmax(0,1.6fr)_90px_130px_110px_100px_60px_120px_minmax(0,1.3fr)_100px] gap-[10px] items-center text-left font-normal text-[13px] whitespace-normal">
                        <span className="font-mono text-[#1F5F8B]">
                          {_o?.ref}
                        </span>
                        <span className="min-w-0">
                          <span className="block font-semibold text-[14px]">
                            {_o?.client}
                          </span>
                          <span className="block text-[#5B616B]">
                            {_o?.clsLine}
                          </span>
                        </span>
                        <span>
                          <span className="text-[11px] font-semibold p-[2px_7px] rounded-[6px] whitespace-nowrap" style={css(`${_o?.bizTone ?? ''}`)}>
                            {_o?.biz}
                          </span>
                        </span>
                        <span>
                          <span className="text-[11px] font-semibold p-[2px_7px] rounded-[6px] whitespace-nowrap" style={css(`${_o?.stageTone ?? ''}`)}>
                            {_o?.stageLabel}
                          </span>
                        </span>
                        <span className="font-medium">
                          {_o?.premiumS}
                        </span>
                        <span>
                          {_o?.commS}
                        </span>
                        <span>
                          {_o?.prob}{"%"}
                        </span>
                        <span>
                          {_o?.owner}
                        </span>
                        <span style={css(`${_o?.nextStyle ?? ''}`)}>
                          {_o?.nextText}{" \u00b7 "}{_o?.nextDue}
                        </span>
                        <span style={css(`${_o?.closeStyle ?? ''}`)}>
                          {_o?.closeS}
                        </span>
                      </button>
                    </React.Fragment>
                  ))}
                  {V.noRows ? (
                    <>
                      <div className="p-[32px] text-center text-[#5B616B] border-t border-t-[#DEDBD2]">
                        No opportunities match these filters.
                      </div>
                    </>
                  ) : null}
                </div>
              </>
            ) : null}
            {V.v?.forecast ? (
              <>
                <div className="grid grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] gap-[16px] items-start">
                  <div className="bg-[#FFFFFF] border border-[#DEDBD2] rounded-[12px] p-[18px]">
                    <h2 className="m-0 text-[16px] font-semibold">
                      Weighted premium by expected close month
                    </h2>
                    <div className="text-[13px] text-[#5B616B] mb-[14px]">
                      {"Open opportunities only \u00b7 premium \u00d7 probability"}
                    </div>
                    <div className="flex items-end gap-[18px] h-[230px] p-[0_8px] border-b border-b-[#DEDBD2]">
                      {(V.fc || []).map((_fm, _fm_i) => (
                        <React.Fragment key={_fm_i}>
                          <div title={_fm?.tip} className="grow basis-0 flex flex-col items-center justify-end gap-[6px] h-full">
                            <span className="text-[12px] font-semibold">
                              {_fm?.wS}
                            </span>
                            <span className="w-[48px] rounded-[4px_4px_0_0] bg-[#2a78d6]" style={css(`${_fm?.bar ?? ''}`)} />
                          </div>
                        </React.Fragment>
                      ))}
                    </div>
                    <div className="flex gap-[18px] p-[6px_8px_0]">
                      {(V.fc || []).map((_fm, _fm_i) => (
                        <React.Fragment key={_fm_i}>
                          <span className="grow basis-0 text-center text-[12px] text-[#5B616B]">
                            {_fm?.label}
                          </span>
                        </React.Fragment>
                      ))}
                    </div>
                  </div>
                  <div className="bg-[#FFFFFF] border border-[#DEDBD2] rounded-[12px] overflow-hidden">
                    <div className="grid grid-cols-[minmax(0,1fr)_60px_110px_110px_110px] gap-[10px] p-[10px_16px] text-[12px] font-medium text-[#5B616B] bg-[#F4F3EF]">
                      <span>
                        Close month
                      </span>
                      <span>
                        Deals
                      </span>
                      <span>
                        Premium
                      </span>
                      <span>
                        Weighted
                      </span>
                      <span>
                        Wtd. commission
                      </span>
                    </div>
                    {(V.fc || []).map((_fm, _fm_i) => (
                      <React.Fragment key={_fm_i}>
                        <div className="grid grid-cols-[minmax(0,1fr)_60px_110px_110px_110px] gap-[10px] p-[10px_16px] border-t border-t-[#DEDBD2] text-[13px]">
                          <span className="font-medium" style={css(`${_fm?.labelStyle ?? ''}`)}>
                            {_fm?.label}
                          </span>
                          <span>
                            {_fm?.n}
                          </span>
                          <span>
                            {_fm?.pS}
                          </span>
                          <span>
                            {_fm?.wS}
                          </span>
                          <span>
                            {_fm?.cS}
                          </span>
                        </div>
                      </React.Fragment>
                    ))}
                    <div className="grid grid-cols-[minmax(0,1fr)_60px_110px_110px_110px] gap-[10px] p-[10px_16px] border-t border-t-[#DEDBD2] text-[13px] font-semibold bg-[#F4F3EF]">
                      <span>
                        Total
                      </span>
                      <span>
                        {V.fcT?.n}
                      </span>
                      <span>
                        {V.fcT?.pS}
                      </span>
                      <span>
                        {V.fcT?.wS}
                      </span>
                      <span>
                        {V.fcT?.cS}
                      </span>
                    </div>
                  </div>
                </div>
              </>
            ) : null}
            {V.v?.dash ? (
              <>
                <div className="grid grid-cols-[repeat(8,minmax(0,1fr))] gap-[10px]">
                  {(V.dk || []).map((_d, _d_i) => (
                    <React.Fragment key={_d_i}>
                      <div className="bg-[#FFFFFF] border border-[#DEDBD2] rounded-[12px] p-[12px] flex flex-col gap-[3px] min-w-0">
                        <span className="text-[12px] text-[#5B616B] font-medium">
                          {_d?.label}
                        </span>
                        <span className="text-[18px] font-semibold" style={css(`${_d?.valStyle ?? ''}`)}>
                          {_d?.val}
                        </span>
                        <span className="text-[11px] text-[#5B616B]">
                          {_d?.sub}
                        </span>
                      </div>
                    </React.Fragment>
                  ))}
                </div>
                <div className="grid grid-cols-[minmax(0,1.25fr)_minmax(0,0.9fr)_minmax(0,1.25fr)] gap-[14px]">
                  <div className="bg-[#FFFFFF] border border-[#DEDBD2] rounded-[12px] p-[16px_18px] flex flex-col gap-[10px] min-w-0">
                    <h2 className="m-0 text-[15px] font-semibold">
                      Sales funnel
                    </h2>
                    <div className="text-[12px] text-[#5B616B]">
                      Open premium by stage, filters applied
                    </div>
                    {(V.funnel || []).map((_fn, _fn_i) => (
                      <React.Fragment key={_fn_i}>
                        <div title={_fn?.tip} className="grid grid-cols-[120px_minmax(0,1fr)_70px_36px] gap-[8px] items-center text-[12px]">
                          <span>
                            {_fn?.name}
                          </span>
                          <span className="flex justify-center">
                            <span className="h-[18px] rounded-[4px]" style={css(`background: ${_fn?.color ?? ''}; ${_fn?.bar ?? ''}`)} />
                          </span>
                          <span className="text-right font-medium">
                            {_fn?.pS}
                          </span>
                          <span className="text-right text-[#5B616B]">
                            {_fn?.n}
                          </span>
                        </div>
                      </React.Fragment>
                    ))}
                  </div>
                  <div className="bg-[#FFFFFF] border border-[#DEDBD2] rounded-[12px] p-[16px_18px] flex flex-col gap-[10px] min-w-0">
                    <h2 className="m-0 text-[15px] font-semibold">
                      Pipeline aging
                    </h2>
                    <div className="text-[12px] text-[#5B616B]">
                      Open deals by days since created
                    </div>
                    <div className="flex items-end gap-[14px] h-[150px] border-b border-b-[#DEDBD2] p-[0_6px]">
                      {(V.aging || []).map((_ag, _ag_i) => (
                        <React.Fragment key={_ag_i}>
                          <div title={_ag?.tip} className="grow basis-0 h-full flex flex-col justify-end items-center gap-[4px]">
                            <span className="text-[12px] font-semibold">
                              {_ag?.n}
                            </span>
                            <span className="w-[36px] rounded-[4px_4px_0_0] bg-[#eb6834]" style={css(`${_ag?.bar ?? ''}`)} />
                          </div>
                        </React.Fragment>
                      ))}
                    </div>
                    <div className="flex gap-[14px] p-[0_6px]">
                      {(V.aging || []).map((_ag, _ag_i) => (
                        <React.Fragment key={_ag_i}>
                          <span className="grow basis-0 text-center text-[11px] text-[#5B616B]">
                            {_ag?.label}
                          </span>
                        </React.Fragment>
                      ))}
                    </div>
                  </div>
                  <div className="bg-[#FFFFFF] border border-[#DEDBD2] rounded-[12px] p-[16px_18px] flex flex-col gap-[10px] min-w-0">
                    <h2 className="m-0 text-[15px] font-semibold">
                      Premium and commission placed, 2026
                    </h2>
                    <div className="flex gap-[14px] text-[12px] text-[#5B616B]">
                      <span className="flex items-center gap-[5px]">
                        <span className="w-[10px] h-[10px] rounded-[2px] bg-[#2a78d6]" />
                        Premium
                      </span>
                      <span className="flex items-center gap-[5px]">
                        <span className="w-[10px] h-[10px] rounded-[2px] bg-[#eb6834]" />
                        Commission
                      </span>
                      <span className="ml-auto">
                        RWF M
                      </span>
                    </div>
                    <div className="flex items-end gap-[8px] h-[150px] border-b border-b-[#DEDBD2]">
                      {(V.monthly || []).map((_mo, _mo_i) => (
                        <React.Fragment key={_mo_i}>
                          <div title={_mo?.tip} className="grow basis-0 h-full flex items-end justify-center gap-[2px]">
                            <span className="w-[10px] rounded-[3px_3px_0_0] bg-[#2a78d6]" style={css(`${_mo?.pBar ?? ''}`)} />
                            <span className="w-[10px] rounded-[3px_3px_0_0] bg-[#eb6834]" style={css(`${_mo?.cBar ?? ''}`)} />
                          </div>
                        </React.Fragment>
                      ))}
                    </div>
                    <div className="flex gap-[8px]">
                      {(V.monthly || []).map((_mo, _mo_i) => (
                        <React.Fragment key={_mo_i}>
                          <span className="grow basis-0 text-center text-[11px] text-[#5B616B]">
                            {_mo?.m}
                          </span>
                        </React.Fragment>
                      ))}
                    </div>
                  </div>
                </div>
                <div className="grid grid-cols-[minmax(0,0.9fr)_minmax(0,0.9fr)_minmax(0,1.6fr)] gap-[14px]">
                  <div className="bg-[#FFFFFF] border border-[#DEDBD2] rounded-[12px] p-[16px_18px] flex flex-col gap-[10px] min-w-0">
                    <h2 className="m-0 text-[15px] font-semibold">
                      Insurer turnaround time
                    </h2>
                    <div className="text-[12px] text-[#5B616B]">
                      Average days from RFQ to quote, last 3 months
                    </div>
                    {(V.tat || []).map((_ta, _ta_i) => (
                      <React.Fragment key={_ta_i}>
                        <div className="grid grid-cols-[100px_minmax(0,1fr)_54px] gap-[8px] items-center text-[12px]">
                          <span>
                            {_ta?.name}
                          </span>
                          <span className="h-[12px] bg-[#ECEAE3] rounded-[3px] block">
                            <span className="block h-[12px] rounded-[3px]" style={css(`${_ta?.bar ?? ''}`)} />
                          </span>
                          <span className="text-right font-medium">
                            {_ta?.days}{" days"}
                          </span>
                        </div>
                      </React.Fragment>
                    ))}
                  </div>
                  <div className="bg-[#FFFFFF] border border-[#DEDBD2] rounded-[12px] p-[16px_18px] flex flex-col gap-[10px] min-w-0">
                    <h2 className="m-0 text-[15px] font-semibold">
                      Lost opportunities
                    </h2>
                    <div className="text-[12px] text-[#5B616B]">
                      {V.lostTotal}{" lost in the last 12 months, by reason"}
                    </div>
                    {(V.lostReasons || []).map((_lr, _lr_i) => (
                      <React.Fragment key={_lr_i}>
                        <div className="grid grid-cols-[110px_minmax(0,1fr)_30px] gap-[8px] items-center text-[12px]">
                          <span>
                            {_lr?.name}
                          </span>
                          <span className="h-[12px] bg-[#ECEAE3] rounded-[3px] block">
                            <span className="block h-[12px] rounded-[3px] bg-[#6250d6]" style={css(`${_lr?.bar ?? ''}`)} />
                          </span>
                          <span className="text-right font-medium">
                            {_lr?.n}
                          </span>
                        </div>
                      </React.Fragment>
                    ))}
                  </div>
                  <div className="bg-[#FFFFFF] border border-[#DEDBD2] rounded-[12px] p-[16px_18px] flex flex-col gap-[10px] min-w-0">
                    <h2 className="m-0 text-[15px] font-semibold">
                      Urgent follow-ups
                    </h2>
                    <div className="grid grid-cols-[minmax(0,1.2fr)_100px_minmax(0,1.4fr)_110px_70px] gap-[8px] text-[12px] font-medium text-[#5B616B]">
                      <span>
                        Client
                      </span>
                      <span>
                        Stage
                      </span>
                      <span>
                        Next action
                      </span>
                      <span>
                        Owner
                      </span>
                      <span>
                        Due
                      </span>
                    </div>
                    {(V.urgent || []).map((_u, _u_i) => (
                      <React.Fragment key={_u_i}>
                        <button onClick={_u?.select} className="h-auto p-[6px_0] border-0 border-t border-t-[#DEDBD2] rounded-[0] bg-transparent grid grid-cols-[minmax(0,1.2fr)_100px_minmax(0,1.4fr)_110px_70px] gap-[8px] text-left font-normal text-[12px] whitespace-normal">
                          <span className="font-semibold">
                            {_u?.client}
                          </span>
                          <span>
                            {_u?.stageLabel}
                          </span>
                          <span>
                            {_u?.nextText}
                          </span>
                          <span>
                            {_u?.owner}
                          </span>
                          <span className="text-[#A8261B] font-medium">
                            {_u?.nextDue}
                          </span>
                        </button>
                      </React.Fragment>
                    ))}
                  </div>
                </div>
              </>
            ) : null}
            {V.v?.auto ? (
              <>
                <div className="grid grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)] gap-[16px] items-start">
                  <div className="bg-[#FFFFFF] border border-[#DEDBD2] rounded-[12px] overflow-hidden">
                    <div className="p-[14px_18px] flex justify-between items-center">
                      <div>
                        <h2 className="m-0 text-[16px] font-semibold">
                          Opportunity automation
                        </h2>
                        <div className="text-[13px] text-[#5B616B]">
                          Every time threshold can be changed. Flags on the board update straight away.
                        </div>
                      </div>
                      <button onClick={V.saveRules} className="text-[#FFFFFF]" style={css(`background: ${V.accent ?? ''}; border-color: ${V.accent ?? ''}`)}>
                        Save rules
                      </button>
                    </div>
                    <div className="grid grid-cols-[40px_minmax(0,1fr)_minmax(0,1.3fr)_70px] gap-[10px] p-[10px_18px] text-[12px] font-medium text-[#5B616B] bg-[#F4F3EF]">
                      <span>
                        On
                      </span>
                      <span>
                        Trigger
                      </span>
                      <span>
                        System action
                      </span>
                      <span>
                        Fired
                      </span>
                    </div>
                    {(V.rules || []).map((_ru, _ru_i) => (
                      <React.Fragment key={_ru_i}>
                        <div className="grid grid-cols-[40px_minmax(0,1fr)_minmax(0,1.3fr)_70px] gap-[10px] items-center p-[10px_18px] border-t border-t-[#DEDBD2] text-[13px]" style={css(`${_ru?.rowStyle ?? ''}`)}>
                          <input type="checkbox" checked={!!(_ru?.on)} onChange={_ru?.toggle} aria-label="Rule active" />
                          <span className="flex items-center gap-[6px] flex-wrap">
                            {_ru?.a}
                            {_ru?.hasN ? (
                              <>
                                <input type="number" value={_ru?.n ?? ''} onChange={_ru?.setN} aria-label="Days" className="w-[60px] h-[30px] text-center font-semibold" />
                                {_ru?.b}
                              </>
                            ) : null}
                          </span>
                          <span>
                            {_ru?.action}
                          </span>
                          <span className="font-semibold">
                            {_ru?.fired}
                          </span>
                        </div>
                      </React.Fragment>
                    ))}
                  </div>
                  <div className="flex flex-col gap-[16px]">
                    <div className="bg-[#FFFFFF] border border-[#DEDBD2] rounded-[12px] p-[16px_18px] flex flex-col gap-[8px]">
                      <h2 className="m-0 text-[16px] font-semibold">
                        How probability is calculated
                      </h2>
                      <div className="text-[13px] text-[#5B616B] leading-[1.5]">
                        {"Each stage carries a default win probability. A deal takes its stage's value unless the broker overrides it with a reason. Weighted figures = premium or commission \u00d7 probability."}
                      </div>
                      {(V.probRows || []).map((_pr, _pr_i) => (
                        <React.Fragment key={_pr_i}>
                          <div className="flex items-center gap-[10px] text-[13px] pt-[6px] border-t border-t-[#DEDBD2]">
                            <span className="grow">
                              {_pr?.name}
                            </span>
                            <input type="number" value={_pr?.p ?? ''} onChange={_pr?.set} aria-label={`Probability for ${_pr?.name ?? ''}`} className="w-[70px] h-[30px] text-center" />
                            %
                          </div>
                        </React.Fragment>
                      ))}
                      <div className="flex items-center gap-[10px] text-[13px] pt-[6px] border-t border-t-[#DEDBD2]">
                        <span className="grow">
                          Warn when a deal sits in one stage longer than
                        </span>
                        <input type="number" value={V.stageWarn ?? ''} onChange={V.setStageWarn} aria-label="Stage age warning days" className="w-[70px] h-[30px] text-center" />
                        days
                      </div>
                    </div>
                    <div className="bg-[#FFFFFF] border border-[#DEDBD2] rounded-[12px] p-[16px_18px] flex flex-col gap-[6px]">
                      <h2 className="m-0 text-[16px] font-semibold">
                        What the rules did today
                      </h2>
                      {(V.autoLog || []).map((_al, _al_i) => (
                        <React.Fragment key={_al_i}>
                          <div className="flex gap-[10px] text-[13px] p-[6px_0] border-t border-t-[#DEDBD2]">
                            <span className="text-[#174766]">
                              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                <path d="M13 3L5 13h6l-1 8 8-10h-6z" />
                              </svg>
                            </span>
                            <span className="grow">
                              {_al}
                            </span>
                          </div>
                        </React.Fragment>
                      ))}
                    </div>
                  </div>
                </div>
              </>
            ) : null}
          </main>
        </div>
        {V.drawerOpen ? (
          <>
            <div className="absolute top-[64px] right-[0] bottom-[0] w-[500px] bg-[#FFFFFF] border-l border-l-[#DEDBD2] shadow-[-12px_0_32px_rgba(27,31,36,0.10)] flex flex-col z-[15] overflow-auto">
              <div className="p-[18px_22px_0] flex flex-col gap-[10px]">
                <div className="flex items-center gap-[8px]">
                  <span className="font-mono text-[13px] text-[#5B616B]">
                    {V.d?.ref}
                  </span>
                  <span className="text-[11px] font-semibold p-[2px_7px] rounded-[6px] whitespace-nowrap" style={css(`${V.d?.statusTone ?? ''}`)}>
                    {V.d?.status}
                  </span>
                  <span className="text-[11px] font-semibold p-[2px_7px] rounded-[6px] whitespace-nowrap" style={css(`${V.d?.bizTone ?? ''}`)}>
                    {V.d?.biz}
                  </span>
                  {V.d?.strategic ? (
                    <>
                      <span className="text-[11px] font-semibold p-[2px_7px] rounded-[6px] text-[#174766] bg-[#E3EDF5]">
                        Strategic client
                      </span>
                    </>
                  ) : null}
                  <button onClick={V.closeDrawer} aria-label="Close" className="ml-auto w-[34px] h-[34px] p-0 justify-center">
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
                    {V.d?.cls}{V.d?.livesText}
                  </div>
                </div>
                <div className="grid grid-cols-[repeat(3,minmax(0,1fr))] gap-[10px]">
                  <div>
                    <div className="text-[12px] text-[#5B616B]">
                      Expected premium
                    </div>
                    <div className="text-[16px] font-semibold">
                      {V.d?.premiumF}
                    </div>
                  </div>
                  <div>
                    <div className="text-[12px] text-[#5B616B]">
                      Expected commission
                    </div>
                    <div className="text-[16px] font-semibold">
                      {V.d?.commF}
                    </div>
                  </div>
                  <div>
                    <div className="text-[12px] text-[#5B616B]">
                      Probability
                    </div>
                    <div className="text-[16px] font-semibold">
                      {V.d?.prob}{"%"}
                    </div>
                    <div className="text-[11px] text-[#5B616B]">
                      {V.d?.probWhy}
                    </div>
                  </div>
                </div>
                <div className="grid grid-cols-[repeat(2,minmax(0,1fr))] gap-y-[6px] gap-x-[14px] text-[13px]">
                  <div>
                    <span className="text-[#5B616B]">
                      Stage
                    </span>
                    {" \u00b7 "}{V.d?.stageLabel}{" ("}{V.d?.stageAge}{" days)"}
                  </div>
                  <div>
                    <span className="text-[#5B616B]">
                      Owner
                    </span>
                    {" \u00b7 "}{V.d?.owner}
                  </div>
                  <div style={css(`${V.d?.closeStyle ?? ''}`)}>
                    <span className="text-[#5B616B]">
                      Expected close
                    </span>
                    {" \u00b7 "}{V.d?.closeF}{" \u00b7 "}{V.d?.closeLeft}
                  </div>
                  <div>
                    <span className="text-[#5B616B]">
                      Source
                    </span>
                    {" \u00b7 "}{V.d?.source}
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
                    <div className="rounded-[10px] p-[12px_14px] flex flex-col gap-[8px]" style={css(`${V.d?.nextBox ?? ''}`)}>
                      <div className="flex justify-between items-center">
                        <span className="text-[13px] font-semibold">
                          Next action
                        </span>
                        <span className="text-[12px] font-semibold">
                          {V.d?.nextDue}
                        </span>
                      </div>
                      <div className="text-[14px]">
                        {V.d?.nextText}
                      </div>
                      {V.nextEdit ? (
                        <>
                          <div className="grid grid-cols-[minmax(0,1fr)_140px] gap-[8px]">
                            <input value={V.nx?.text ?? ''} onChange={V.nxon?.text} placeholder="What happens next?" aria-label="Next action" />
                            <input type="date" value={V.nx?.due ?? ''} onChange={V.nxon?.due} aria-label="Due date" />
                          </div>
                          <div className="flex gap-[8px]">
                            <button onClick={V.saveNext} className="text-[#FFFFFF]" style={css(`background: ${V.accent ?? ''}; border-color: ${V.accent ?? ''}`)}>
                              Save next action
                            </button>
                            <button onClick={V.cancelNext}>
                              Cancel
                            </button>
                          </div>
                        </>
                      ) : null}
                      {V.notNextEdit ? (
                        <>
                          <div className="flex gap-[8px]">
                            <button onClick={V.completeNext}>
                              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                <circle cx="12" cy="12" r="9" />
                                <path d="M8 12l3 3 5-6" />
                              </svg>
                              Mark complete
                            </button>
                            <button onClick={V.editNext}>
                              Reschedule
                            </button>
                          </div>
                        </>
                      ) : null}
                    </div>
                    {V.d?.allQuotes ? (
                      <>
                        <div className="flex items-center gap-[10px] p-[10px_12px] rounded-[10px] bg-[#E3EDF5] text-[#174766] text-[13px]">
                          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                            <path d="M13 3L5 13h6l-1 8 8-10h-6z" />
                          </svg>
                          <span className="grow">
                            All quotations received. Prepare the comparison for the client.
                          </span>
                          <A href="QuoteComparison.dc.html" className="font-semibold">
                            Prepare comparison
                          </A>
                        </div>
                      </>
                    ) : null}
                    <div>
                      <div className="flex justify-between items-center">
                        <h3 className="m-0 text-[14px] font-semibold">
                          Client information
                        </h3>
                        <A href="Client360.dc.html" className="text-[13px]">
                          View client
                        </A>
                      </div>
                      <div className="grid grid-cols-[repeat(2,minmax(0,1fr))] gap-y-[6px] gap-x-[14px] text-[13px] mt-[8px]">
                        <div>
                          <div className="text-[#5B616B] text-[12px]">
                            Industry
                          </div>
                          {V.d?.industry}
                        </div>
                        <div>
                          <div className="text-[#5B616B] text-[12px]">
                            Client type
                          </div>
                          {V.d?.ctype}
                        </div>
                        <div>
                          <div className="text-[#5B616B] text-[12px]">
                            Location
                          </div>
                          {V.d?.location}
                        </div>
                        <div>
                          <div className="text-[#5B616B] text-[12px]">
                            Key contact
                          </div>
                          {V.d?.contactName}{", "}{V.d?.contactTitle}
                        </div>
                        <div>
                          <div className="text-[#5B616B] text-[12px]">
                            Phone
                          </div>
                          {V.d?.phone}
                        </div>
                        <div>
                          <div className="text-[#5B616B] text-[12px]">
                            Email
                          </div>
                          <A href="#">
                            {V.d?.email}
                          </A>
                        </div>
                      </div>
                    </div>
                    <div>
                      <div className="flex justify-between items-center">
                        <h3 className="m-0 text-[14px] font-semibold">
                          Opportunity details
                        </h3>
                        <button onClick={V.toggleEdit} className="h-[30px]">
                          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                            <path d="M4 20h4L19 9l-4-4L4 16z" />
                            <path d="M13 7l4 4" />
                          </svg>
                          {V.editLabel}
                        </button>
                      </div>
                      {V.notEditing ? (
                        <>
                          <div className="grid grid-cols-[repeat(2,minmax(0,1fr))] gap-y-[6px] gap-x-[14px] text-[13px] mt-[8px]">
                            <div>
                              <div className="text-[#5B616B] text-[12px]">
                                Insurance class
                              </div>
                              {V.d?.cls}
                            </div>
                            <div>
                              <div className="text-[#5B616B] text-[12px]">
                                Current insurer
                              </div>
                              {V.d?.currentInsurer}
                            </div>
                            <div>
                              <div className="text-[#5B616B] text-[12px]">
                                Commission rate
                              </div>
                              {V.d?.ratePct}{"%"}
                            </div>
                            <div>
                              <div className="text-[#5B616B] text-[12px]">
                                Business type
                              </div>
                              {V.d?.biz}
                            </div>
                            <div className="col-span-full">
                              <div className="text-[#5B616B] text-[12px]">
                                Notes
                              </div>
                              {V.d?.notes}
                            </div>
                          </div>
                        </>
                      ) : null}
                      {V.editing ? (
                        <>
                          <div className="grid grid-cols-[repeat(2,minmax(0,1fr))] gap-[10px] mt-[8px]">
                            <label>
                              Expected premium (RWF)
                              <input type="number" value={V.ed?.premium ?? ''} onChange={V.edon?.premium} />
                            </label>
                            <label>
                              Commission rate (%)
                              <input type="number" value={V.ed?.rate ?? ''} onChange={V.edon?.rate} />
                            </label>
                            <label>
                              Expected close
                              <input type="date" value={V.ed?.close ?? ''} onChange={V.edon?.close} />
                            </label>
                            <label>
                              Owner
                              <select value={V.ed?.owner ?? ''} onChange={V.edon?.owner}>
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
                              Probability override (%)
                              <input type="number" value={V.ed?.probOverride ?? ''} onChange={V.edon?.probOverride} placeholder="Leave empty for stage default" />
                            </label>
                            <label>
                              Reason for override
                              <input value={V.ed?.probReason ?? ''} onChange={V.edon?.probReason} />
                            </label>
                            <label className="col-span-full">
                              Notes
                              <textarea rows="2" value={V.ed?.notes ?? ''} onChange={V.edon?.notes} />
                            </label>
                            <button onClick={V.saveEdit} className="text-[#FFFFFF]" style={css(`background: ${V.accent ?? ''}; border-color: ${V.accent ?? ''}`)}>
                              Save changes
                            </button>
                          </div>
                        </>
                      ) : null}
                    </div>
                  </>
                ) : null}
                {V.dt?.act ? (
                  <>
                    <div className="grid grid-cols-[120px_minmax(0,1fr)_auto] gap-[8px]">
                      <select value={V.af?.type ?? ''} onChange={V.afon?.type} aria-label="Activity type">
                        <option>
                          Call
                        </option>
                        <option>
                          Email
                        </option>
                        <option>
                          Meeting
                        </option>
                        <option>
                          Note
                        </option>
                      </select>
                      <input value={V.af?.text ?? ''} onChange={V.afon?.text} placeholder="What happened?" aria-label="Activity" />
                      <button onClick={V.addActivity} className="text-[#FFFFFF]" style={css(`background: ${V.accent ?? ''}; border-color: ${V.accent ?? ''}`)}>
                        Log
                      </button>
                    </div>
                    {(V.d?.activities || []).map((_ac, _ac_i) => (
                      <React.Fragment key={_ac_i}>
                        <div className="flex gap-[10px] p-[8px_0] border-t border-t-[#DEDBD2] text-[13px]">
                          <span className="text-[11px] font-semibold p-[2px_7px] rounded-[6px] h-fit bg-[#ECEAE3] text-[#5B616B]">
                            {_ac?.type}
                          </span>
                          <div className="grow">
                            {_ac?.text}
                            <div className="text-[12px] text-[#5B616B]">
                              {_ac?.who}{" \u00b7 "}{_ac?.whenS}
                            </div>
                          </div>
                        </div>
                      </React.Fragment>
                    ))}
                  </>
                ) : null}
                {V.dt?.rfq ? (
                  <>
                    <div className="grid grid-cols-[minmax(0,1fr)_auto] gap-[8px]">
                      <select value={V.rfqIns ?? ''} onChange={V.setRfqIns} aria-label="Insurer">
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
                      <button onClick={V.sendRfq} className="text-[#FFFFFF]" style={css(`background: ${V.accent ?? ''}; border-color: ${V.accent ?? ''}`)}>
                        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                          <path d="M21 3L10 14M21 3l-7 18-4-7-7-4z" />
                        </svg>
                        Send RFQ
                      </button>
                    </div>
                    <div className="text-[12px] text-[#5B616B]">
                      {"Response tracking starts on send. Response is due in "}{V.rfqDays}{" days (set in Automation)."}
                    </div>
                    {(V.d?.insurers || []).map((_ins, _ins_i) => (
                      <React.Fragment key={_ins_i}>
                        <div className="border-t border-t-[#DEDBD2] p-[10px_0] flex flex-col gap-[6px]">
                          <div className="flex items-center gap-[8px] text-[13px]">
                            <span className="font-semibold grow">
                              {_ins?.name}
                            </span>
                            <span className="text-[11px] font-semibold p-[2px_7px] rounded-[6px] whitespace-nowrap" style={css(`${_ins?.tone ?? ''}`)}>
                              {_ins?.statusText}
                            </span>
                          </div>
                          <div className="text-[12px] text-[#5B616B]">
                            {"RFQ sent "}{_ins?.rfqS}{" \u00b7 response due "}{_ins?.dueS}{_ins?.premText}
                          </div>
                          {_ins?.awaiting ? (
                            <>
                              <div className="grid grid-cols-[minmax(0,1fr)_auto_auto_auto] gap-[6px]">
                                <input type="number" value={_ins?.draft ?? ''} onChange={_ins?.setDraft} placeholder="Quoted premium (RWF)" aria-label="Quoted premium" />
                                <button onClick={_ins?.receive}>
                                  Record quote
                                </button>
                                <button onClick={_ins?.chase}>
                                  Chase
                                </button>
                                <button onClick={_ins?.decline}>
                                  Declined
                                </button>
                              </div>
                            </>
                          ) : null}
                        </div>
                      </React.Fragment>
                    ))}
                    {V.d?.noInsurers ? (
                      <>
                        <div className="text-[13px] text-[#5B616B]">
                          No RFQs sent yet.
                        </div>
                      </>
                    ) : null}
                  </>
                ) : null}
                {V.dt?.docs ? (
                  <>
                    <div className="grid grid-cols-[minmax(0,1fr)_auto] gap-[8px]">
                      <select value={V.docType ?? ''} onChange={V.setDocType} aria-label="Document type">
                        <option>
                          Proposal form
                        </option>
                        <option>
                          Claims history
                        </option>
                        <option>
                          Risk survey
                        </option>
                        <option>
                          Insurer quote
                        </option>
                        <option>
                          Signed proposal
                        </option>
                      </select>
                      <button onClick={V.uploadDoc}>
                        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                          <path d="M12 16V4M7 9l5-5 5 5M4 20h16" />
                        </svg>
                        Upload
                      </button>
                    </div>
                    {(V.d?.docs || []).map((_dc, _dc_i) => (
                      <React.Fragment key={_dc_i}>
                        <div className="flex gap-[10px] items-center p-[8px_0] border-t border-t-[#DEDBD2] text-[13px]">
                          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                            <path d="M7 3h7l5 5v13H7z" />
                            <path d="M14 3v5h5" />
                          </svg>
                          <span className="grow">
                            {_dc?.name}
                          </span>
                          <span className="text-[#5B616B]">
                            {_dc?.date}
                          </span>
                        </div>
                      </React.Fragment>
                    ))}
                    {V.d?.noDocs ? (
                      <>
                        <div className="text-[13px] text-[#5B616B]">
                          No documents yet.
                        </div>
                      </>
                    ) : null}
                  </>
                ) : null}
                {V.dt?.dec ? (
                  <>
                    {V.d?.isOpen ? (
                      <>
                        <div className="flex gap-[8px] flex-wrap">
                          <button onClick={V.markWon} className="text-[#1E6B3A]">
                            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                              <path d="M8 4h8v5a4 4 0 0 1-8 0z" />
                              <path d="M8 6H4a3 3 0 0 0 4 4M16 6h4a3 3 0 0 1-4 4M12 13v4M8 21h8M10 17h4" />
                            </svg>
                            Mark won
                          </button>
                          <button onClick={V.startLost} className="text-[#A8261B]">
                            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                              <path d="M6 6l12 12M18 6L6 18" />
                            </svg>
                            Mark lost
                          </button>
                          {V.d?.notOnHold ? (
                            <>
                              <button onClick={V.putOnHold}>
                                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                  <rect x="6" y="5" width="4" height="14" rx="1" />
                                  <rect x="14" y="5" width="4" height="14" rx="1" />
                                </svg>
                                Put on hold
                              </button>
                            </>
                          ) : null}
                          {V.d?.onHold ? (
                            <>
                              <button onClick={V.reactivate}>
                                Reactivate
                              </button>
                            </>
                          ) : null}
                        </div>
                        {V.lostOpen ? (
                          <>
                            <div className="bg-[#FBE9E7] rounded-[10px] p-[12px] flex flex-col gap-[10px]">
                              <label>
                                Loss reason (required)
                                <select value={V.lost?.reason ?? ''} onChange={V.setReason}>
                                  <option value="">
                                    Choose a reason
                                  </option>
                                  <option>
                                    Price
                                  </option>
                                  <option>
                                    Client chose competitor
                                  </option>
                                  <option>
                                    No decision
                                  </option>
                                  <option>
                                    Insufficient cover
                                  </option>
                                  <option>
                                    Other
                                  </option>
                                </select>
                              </label>
                              <label>
                                Competitor (required)
                                <input value={V.lost?.comp ?? ''} onChange={V.setComp} placeholder="Who won the business?" />
                              </label>
                              <button onClick={V.confirmLost} disabled={!!(V.lostInvalid)}>
                                Confirm lost
                              </button>
                            </div>
                          </>
                        ) : null}
                        {V.d?.onHold ? (
                          <>
                            <div className="text-[13px] text-[#5B616B]">
                              {"On hold: "}{V.d?.holdReason}
                            </div>
                          </>
                        ) : null}
                      </>
                    ) : null}
                    {V.d?.isWon ? (
                      <>
                        <div className="bg-[#E4F2E8] text-[#1E6B3A] rounded-[10px] p-[12px_14px] text-[13px]">
                          {"Won on "}{V.d?.closedS}{". Placement and administration have started."}
                        </div>
                        <h3 className="m-0 text-[14px] font-semibold">
                          Placement checklist
                        </h3>
                        {(V.d?.placement || []).map((_pl, _pl_i) => (
                          <React.Fragment key={_pl_i}>
                            <label className="flex-row items-center gap-[10px] text-[#1B1F24] text-[13px] p-[6px_0] border-t border-t-[#DEDBD2]">
                              <input type="checkbox" checked={!!(_pl?.done)} onChange={_pl?.toggle} />
                              {_pl?.name}
                            </label>
                          </React.Fragment>
                        ))}
                        {V.d?.isWonOnly ? (
                          <>
                            <button onClick={V.markOnboarded} disabled={!!(V.d?.placementOpen)} className="text-[#FFFFFF]" style={css(`background: ${V.accent ?? ''}; border-color: ${V.accent ?? ''}`)}>
                              Mark client onboarded
                            </button>
                          </>
                        ) : null}
                        {V.d?.isOnboarded ? (
                          <>
                            <A href="Policies.dc.html" className="text-[13px] font-semibold">
                              Open the policy in Policy management
                            </A>
                          </>
                        ) : null}
                      </>
                    ) : null}
                    {V.d?.isLost ? (
                      <>
                        <div className="bg-[#FBE9E7] text-[#A8261B] rounded-[10px] p-[12px_14px] text-[13px]">
                          {"Lost on "}{V.d?.closedS}{". Reason: "}{V.d?.lostReason}{". Competitor: "}{V.d?.competitor}{"."}
                        </div>
                        <button onClick={V.reopenDeal}>
                          Reopen opportunity
                        </button>
                      </>
                    ) : null}
                  </>
                ) : null}
              </div>
            </div>
          </>
        ) : null}
        {V.leadOpen ? (
          <>
            <div className="absolute inset-0 bg-[rgba(27,31,36,0.45)] flex items-center justify-center z-[25]">
              <div role="dialog" aria-label="New lead" className="w-[780px] max-h-[900px] overflow-auto bg-[#FFFFFF] rounded-[16px] p-[24px] flex flex-col gap-[14px]">
                <div className="flex justify-between items-center">
                  <div>
                    <h2 className="m-0 text-[20px] font-semibold">
                      New lead
                    </h2>
                    <div className="text-[13px] text-[#5B616B]">
                      {"Starts in "}{V.nfStage}{". The system assigns an owner and creates the first-contact task."}
                    </div>
                  </div>
                  <button onClick={V.closeLead} aria-label="Close" className="w-[36px] p-0 justify-center">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M6 6l12 12M18 6L6 18" />
                    </svg>
                  </button>
                </div>
                <div className="text-[12px] font-semibold tracking-[0.04em] uppercase text-[#5B616B]">
                  Who
                </div>
                <div className="grid grid-cols-[repeat(3,minmax(0,1fr))] gap-[12px]">
                  <label>
                    <span>
                      {"Company or client name "}
                      <span className="text-[#A8261B]">
                        *
                      </span>
                    </span>
                    <input type="text" value={V.nf?.client ?? ''} onChange={V.nfon?.client} placeholder="e.g. Kivu Breweries Ltd" style={css(`${V.nfe?.client ?? ''}`)} />
                  </label>
                  <label>
                    Client type
                    <select value={V.nf?.ctype ?? ''} onChange={V.nfon?.ctype}>
                      <option>
                        Corporate
                      </option>
                      <option>
                        SME
                      </option>
                      <option>
                        Institution
                      </option>
                      <option>
                        Individual
                      </option>
                    </select>
                  </label>
                  <label>
                    <span>
                      Industry
                    </span>
                    <input type="text" value={V.nf?.industry ?? ''} onChange={V.nfon?.industry} placeholder="e.g. Manufacturing" style={css(`${V.nfe?.industry ?? ''}`)} />
                  </label>
                  <label>
                    <span>
                      {"Contact person "}
                      <span className="text-[#A8261B]">
                        *
                      </span>
                    </span>
                    <input type="text" value={V.nf?.contactName ?? ''} onChange={V.nfon?.contactName} placeholder="" style={css(`${V.nfe?.contactName ?? ''}`)} />
                  </label>
                  <label>
                    <span>
                      Job title
                    </span>
                    <input type="text" value={V.nf?.contactTitle ?? ''} onChange={V.nfon?.contactTitle} placeholder="" style={css(`${V.nfe?.contactTitle ?? ''}`)} />
                  </label>
                  <label>
                    <span>
                      {"Phone "}
                      <span className="text-[#A8261B]">
                        *
                      </span>
                    </span>
                    <input type="tel" value={V.nf?.phone ?? ''} onChange={V.nfon?.phone} placeholder="+250 7xx xxx xxx" style={css(`${V.nfe?.phone ?? ''}`)} />
                  </label>
                  <label>
                    <span>
                      Email
                    </span>
                    <input type="email" value={V.nf?.email ?? ''} onChange={V.nfon?.email} placeholder="" style={css(`${V.nfe?.email ?? ''}`)} />
                  </label>
                  <label>
                    <span>
                      Location
                    </span>
                    <input type="text" value={V.nf?.location ?? ''} onChange={V.nfon?.location} placeholder="e.g. Kicukiro, Kigali" style={css(`${V.nfe?.location ?? ''}`)} />
                  </label>
                  <label>
                    Lead source
                    <select value={V.nf?.source ?? ''} onChange={V.nfon?.source}>
                      <option>
                        Referral
                      </option>
                      <option>
                        Existing client
                      </option>
                      <option>
                        Website
                      </option>
                      <option>
                        Tender portal
                      </option>
                      <option>
                        Walk-in
                      </option>
                    </select>
                  </label>
                </div>
                <div className="text-[12px] font-semibold tracking-[0.04em] uppercase text-[#5B616B]">
                  What they need
                </div>
                <div className="grid grid-cols-[repeat(3,minmax(0,1fr))] gap-[12px]">
                  <label>
                    Insurance class
                    <select value={V.nf?.cls ?? ''} onChange={V.nfon?.cls}>
                      <option>
                        Medical
                      </option>
                      <option>
                        Motor fleet
                      </option>
                      <option>
                        Property
                      </option>
                      <option>
                        Liability
                      </option>
                      <option>
                        Marine and cargo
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
                    Business type
                    <select value={V.nf?.biz ?? ''} onChange={V.nfon?.biz}>
                      <option>
                        New
                      </option>
                      <option>
                        Renewal
                      </option>
                      <option>
                        Cross-sell
                      </option>
                    </select>
                  </label>
                  <label>
                    <span>
                      Current insurer
                    </span>
                    <input type="text" value={V.nf?.currentInsurer ?? ''} onChange={V.nfon?.currentInsurer} placeholder="If any" style={css(`${V.nfe?.currentInsurer ?? ''}`)} />
                  </label>
                  <label>
                    <span>
                      {"Est. annual premium (RWF) "}
                      <span className="text-[#A8261B]">
                        *
                      </span>
                    </span>
                    <input type="number" value={V.nf?.premium ?? ''} onChange={V.nfon?.premium} placeholder="" style={css(`${V.nfe?.premium ?? ''}`)} />
                  </label>
                  <label>
                    <span>
                      Lives, vehicles or sites
                    </span>
                    <input type="number" value={V.nf?.lives ?? ''} onChange={V.nfon?.lives} placeholder="" style={css(`${V.nfe?.lives ?? ''}`)} />
                  </label>
                  <label>
                    <span>
                      {"Expected close "}
                      <span className="text-[#A8261B]">
                        *
                      </span>
                    </span>
                    <input type="date" value={V.nf?.close ?? ''} onChange={V.nfon?.close} placeholder="" style={css(`${V.nfe?.close ?? ''}`)} />
                  </label>
                  <label>
                    Owner
                    <select value={V.nf?.owner ?? ''} onChange={V.nfon?.owner}>
                      <option>
                        Auto-assign (round robin)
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
                </div>
                <label>
                  Notes
                  <textarea rows="2" value={V.nf?.notes ?? ''} onChange={V.nfon?.notes} />
                </label>
                {V.nfErr ? (
                  <>
                    <div className="text-[13px] text-[#A8261B]">
                      {V.nfErr}
                    </div>
                  </>
                ) : null}
                <div className="flex justify-end gap-[8px]">
                  <button onClick={V.closeLead}>
                    Cancel
                  </button>
                  <button onClick={V.saveLead} className="text-[#FFFFFF]" style={css(`background: ${V.accent ?? ''}; border-color: ${V.accent ?? ''}`)}>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <circle cx="12" cy="12" r="9" />
                      <path d="M8 12l3 3 5-6" />
                    </svg>
                    Create lead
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
