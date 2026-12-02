import React from 'react';
import { DCLogic, A, css } from '../lib/dc.jsx';
import Sidebar from '../components/Sidebar.jsx';
import Topbar from '../components/Topbar.jsx';
import Toast from '../components/Toast.jsx';

// Generated from the BrokerDesk design mockup (ClientList.dc.html). Logic below is the screen's state and actions;
// view() is the markup. Replace the in-memory sample data with API calls when wiring a backend.
export default class Clients extends DCLogic {
  static screenKey = 'clients';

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
    const K = (id, name, type, industry, tin, province, district, sector, am, kyc, cname, ctitle, cphone, since) => ({ id, num: 'CL-00' + (300 + id), name, type, industry, tin, reg: tin, province, district, sector, am, kyc, cname, ctitle, cphone, since, trading: '', cell: '', village: '', street: '', phone: cphone, email: 'info@' + name.split(' ')[0].toLowerCase() + '.example', cemail: cname.split(' ')[0].toLowerCase() + '@' + name.split(' ')[0].toLowerCase() + '.example' });
    const clients = [
      K(1, 'City Hotels Group', 'Corporate', 'Hospitality', '102334561', 'Kigali City', 'Nyarugenge', 'Nyarugenge', 'Kevin Rumanyika', 'Approved', 'Grace Uwayezu', 'CEO', '+250 788 123 456', '2018'),
      K(2, 'Rwanda Transport Ltd', 'Corporate', 'Transport and logistics', '103871220', 'Kigali City', 'Gasabo', 'Remera', 'Kevin Rumanyika', 'Approved', 'Patrick Mugabo', 'CFO', '+250 788 552 300', '2019'),
      K(3, 'Kigali Estates Ltd', 'Corporate', 'Real estate', '101998432', 'Kigali City', 'Nyarugenge', 'Nyarugenge', 'Kevin Rumanyika', 'Approved', 'Patrick Habimana', 'Finance director', '+250 788 300 418', '2021'),
      K(4, 'Prime Retail Ltd', 'Corporate', 'Retail', '104229871', 'Kigali City', 'Nyarugenge', 'Muhima', 'Kevin Rumanyika', 'Pending', 'Diane Umutoni', 'Operations manager', '+250 788 220 965', '2022'),
      K(5, 'Musanze Agro Ltd', 'SME', 'Agro-processing', '106554013', 'Northern', 'Musanze', 'Muhoza', 'Jean Bosco Niyonzima', 'Approved', 'Innocent Ndayisaba', 'Owner', '+250 788 615 004', '2020'),
      K(6, 'Green Farm Ltd', 'SME', 'Agriculture', '107001288', 'Eastern', 'Rwamagana', 'Kigabiro', 'Marie Uwase', 'Approved', 'Eric Mugabo', 'Managing director', '+250 788 410 221', '2024'),
      K(7, 'Sunrise School', 'Institution', 'Education', '105600412', 'Kigali City', 'Kicukiro', 'Gikondo', 'Kevin Rumanyika', 'Approved', 'Sr. Claudine Mukeshimana', 'Head teacher', '+250 788 901 117', '2023'),
      K(8, 'East Africa Traders Ltd', 'SME', 'Trading', '104887120', 'Kigali City', 'Nyarugenge', 'Nyamirambo', 'Marie Uwase', 'Expired', 'Hassan Mutabazi', 'Director', '+250 788 712 554', '2020'),
      K(9, 'Akagera Resort', 'Corporate', 'Hospitality', '103300987', 'Eastern', 'Kayonza', 'Mukarange', 'Kevin Rumanyika', 'Approved', 'Olivier Rukundo', 'General manager', '+250 788 650 288', '2022'),
      K(10, 'Jean Paul Habimana', 'Individual', 'Private client', '119876543', 'Kigali City', 'Kicukiro', 'Niboye', 'Marie Uwase', 'Approved', 'Jean Paul Habimana', 'Client', '+250 788 404 101', '2021')
    ];
    clients[1].street = 'KG 7 Ave, No. 18'; clients[1].cell = 'Rukiri I'; clients[1].village = 'Amahoro';
    const P = (num, cls, product, insurer, premium, start, end, status, rate, plan) => ({ num, cls, product, insurer, premium, start, end, status, rate: rate || 12, plan: plan || 1 });
    const pols = { 1: [P('POL-2026-001', 'Medical', 'Group medical', 'Sanlam', 120e6, '2026-01-01', '2026-12-31', 'In force', 12, 4)],
      2: [P('POL-2026-002', 'Motor fleet', 'Motor fleet comprehensive', 'Britam', 75.5e6, '2026-02-15', '2027-02-14', 'In force', 12.5, 4), P('POL-2026-013', 'Goods in transit', 'Goods in transit', 'Old Mutual', 35.7e6, '2025-10-19', '2026-10-18', 'In force', 11, 1), P('POL-2026-014', 'Property', 'Depot and offices', 'Radiant', 62.2e6, '2026-07-01', '2027-06-30', 'In force', 15, 2), P('POL-2026-015', 'Public liability', 'Public liability', 'Sanlam', 34.6e6, '2026-04-01', '2027-03-31', 'In force', 15, 1), P('POL-2025-077', 'Motor fleet', 'Motor fleet (previous year)', 'Britam', 68e6, '2025-02-15', '2026-02-14', 'Expired', 12.5, 1)],
      3: [P('POL-2026-005', 'Property', 'Commercial property', 'Radiant', 62.8e6, '2025-10-24', '2026-10-23', 'In force', 15, 2)], 4: [P('POL-2026-007', 'Liability', 'General liability', 'Britam', 55e6, '2025-10-22', '2026-10-21', 'In force', 15, 1)],
      5: [P('POL-2026-004', 'Property', 'Fire and allied perils', 'Sanlam', 74.9e6, '2025-09-30', '2026-09-30', 'In force', 15, 1)], 6: [P('POL-2026-006', 'Agriculture', 'Crop insurance', 'Old Mutual', 28.4e6, '2026-05-01', '2027-04-30', 'In force', 12, 2)],
      7: [P('POL-2026-008', 'Personal accident', 'Group personal accident', 'Sanlam', 18.5e6, '2026-07-01', '2027-06-30', 'In force', 12, 1)], 8: [P('POL-2026-010', 'Marine', 'Marine cargo', 'SONARWA', 30e6, '2025-09-01', '2026-08-31', 'Expired', 11, 1)],
      9: [P('POL-2026-003', 'Liability', 'Public liability', 'Radiant', 16.8e6, '2026-03-01', '2027-02-28', 'In force', 15, 4)], 10: [P('POL-2026-040', 'Motor', 'Private motor', 'Britam', 1.2e6, '2026-01-21', '2027-01-20', 'In force', 12, 1), P('POL-2026-041', 'Property', 'Home insurance', 'Sanlam', 0.9e6, '2026-01-21', '2027-01-20', 'In force', 15, 1)] };
    const claims = { 2: [{ ref: 'CLM-0402', title: 'Motor accident, truck RAD 214 B', policy: 'POL-2026-002', loss: '2026-09-02', est: 31e6, stage: 'Assessment' }, { ref: 'CLM-0436', title: 'Pallets damaged in transit', policy: 'POL-2026-013', loss: '2026-08-21', est: 8.5e6, stage: 'Documents outstanding' }, { ref: 'CLM-0350', title: 'Windscreen, RAE 102 C', policy: 'POL-2025-077', loss: '2026-01-14', est: 0.6e6, stage: 'Settled' }],
      1: [{ ref: 'CLM-0418A', title: 'Inpatient claim, member 112', policy: 'POL-2026-001', loss: '2026-09-10', est: 3.2e6, stage: 'Assessment' }], 3: [{ ref: 'CLM-0418', title: 'Theft of equipment', policy: 'POL-2026-005', loss: '2026-08-30', est: 12.4e6, stage: 'Reported to insurer' }],
      4: [{ ref: 'CLM-0352', title: 'Water damage in office', policy: 'POL-2026-007', loss: '2026-02-03', est: 3.1e6, stage: 'Rejected' }], 5: [{ ref: 'CLM-0431', title: 'Fire in packaging hall', policy: 'POL-2026-004', loss: '2026-08-28', est: 240e6, stage: 'Documents outstanding' }], 6: [{ ref: 'CLM-0440', title: 'Theft of irrigation pump', policy: 'POL-2026-006', loss: '2026-09-20', est: 6e6, stage: 'Notified' }] };
    const opps = { 1: [['OPP-401', 'Medical, group cover renewal', 'Renewal', 'Follow up', 55, 120e6]], 2: [['OPP-102', 'Motor fleet extension, 12 new trucks', 'Cross-sell', 'Enquiry', 10, 50e6], ['OPP-415', 'Cyber insurance', 'Cross-sell', 'Request for info', 20, 9e6]], 3: [['OPP-201', 'Commercial property all risks', 'Cross-sell', 'Request for info', 20, 75e6]], 4: [['OPP-302', 'Stock and premises renewal', 'Renewal', 'Quotation sent', 40, 55e6]], 5: [['OPP-301', 'Factory fire and allied perils', 'New', 'Quotation sent', 40, 40e6]], 6: [['OPP-101', 'Crop and livestock', 'New', 'Enquiry', 10, 25e6]], 7: [['OPP-103', 'Pupil personal accident', 'New', 'Enquiry', 10, 18e6]], 8: [['OPP-601', 'Marine cargo (imports)', 'New', 'On hold', 15, 60e6]], 9: [['OPP-502', 'Public liability top-up', 'Cross-sell', 'Negotiation', 75, 40e6]] };
    const T = (title, due, owner, priority, done) => ({ title, due, owner, priority, done: !!done });
    const tasks = { 2: [T('Chase Britam on motor claim CLM-0402', '2026-09-21', 'Kevin Rumanyika', 'Critical'), T('Transit renewal: get client decision', '2026-09-24', 'Kevin Rumanyika', 'High'), T('Collect premium instalment 3 of 4', '2026-09-24', 'Kevin Rumanyika', 'High'), T('Endorsement: add 3 new vehicles', '2026-09-26', 'Eric Habimana', 'Moderate'), T('Renew RDB certificate of incorporation copy', '2026-10-12', 'Kevin Rumanyika', 'Low'), T('Send interim payment confirmation', '2026-09-12', 'Kevin Rumanyika', 'Moderate', true)],
      1: [T('Follow up on the group medical proposal', '2026-09-24', 'Kevin Rumanyika', 'High'), T('Client complaint follow-up', '2026-09-24', 'Kevin Rumanyika', 'High')], 4: [T('KYC: proof of address pending', '2026-09-23', 'Kevin Rumanyika', 'High'), T('Present renewal comparison', '2026-09-26', 'Kevin Rumanyika', 'High')], 5: [T('Get client decision on fire renewal', '2026-09-22', 'Jean Bosco Niyonzima', 'Critical'), T('Chase claim documents', '2026-09-21', 'Jane Kariuki', 'High')] };
    const C = (when, type, summary, detail, by, dir) => ({ when, type, summary, detail, by, dir: dir || '' });
    const comms = { 2: [C('2026-09-23', 'Call', 'Fleet renewal terms', 'Patrick asked for a 3-year deal and a lower excess', 'Kevin Rumanyika', 'Out'), C('2026-09-22', 'Email', 'Police report for CLM-0402', 'Received from Alice Uwimana, uploaded to the claim', 'Kevin Rumanyika', 'In'), C('2026-09-19', 'Email', 'Transit renewal quote requests', 'RFQ sent to 4 insurers', 'Kevin Rumanyika', 'Out'), C('2026-09-12', 'Meeting', 'Quarterly service review', 'At the Remera depot. Discussed claims and new trucks', 'Kevin Rumanyika', ''), C('2026-09-02', 'Call', 'Accident notification', 'Alice reported the Nyabugogo accident', 'Jane Kariuki', 'In'), C('2026-08-28', 'SMS', 'Premium reminder', 'Instalment 3 due 24 Sep', 'System', 'Out')] };
    const contacts = { 2: [{ name: 'Patrick Mugabo', role: 'CFO, decision maker', phone: '+250 788 552 300', email: 'patrick@rwanda.example', primary: true }, { name: 'Alice Uwimana', role: 'Fleet manager, claims contact', phone: '+250 788 552 310', email: 'fleet@rwanda.example', primary: false }, { name: 'Claude Nshuti', role: 'HR manager', phone: '+250 788 552 330', email: 'hr@rwanda.example', primary: false }, { name: 'Esther Mukamana', role: 'Accounts payable', phone: '+250 788 552 340', email: 'accounts@rwanda.example', primary: false }] };
    const docs = { 2: [['Policy schedule 2026 (motor fleet).pdf', 'Policy schedule', '2026-02-15', '2027-02-14'], ['Debit note Q3.pdf', 'Debit note', '2026-08-15', ''], ['Certificate RAD 214 B.pdf', 'Certificate of insurance', '2026-02-15', '2027-02-14'], ['RDB certificate.pdf', 'KYC: RDB certificate', '2023-10-12', '2026-10-12'], ['TIN certificate.pdf', 'KYC: TIN certificate', '2023-10-12', '2026-10-30'], ['Fleet list September.xlsx', 'Correspondence', '2026-09-10', ''], ['Claim form CLM-0402.pdf', 'Claim form', '2026-09-03', '']] };
    const det = {};
    clients.forEach(c => { det[c.id] = this.buildDetail(c, pols[c.id] || [], claims[c.id] || [], opps[c.id] || [], tasks[c.id], comms[c.id], contacts[c.id], docs[c.id]); });
    det[2].instOverride = true;
    this.state = { view: props.startView || 'list', selId: props.startId ?? null, tab: 'over', q: '', seg: 'All', kyc: 'All', amF: 'All', toast: '', editId: null, returnTo: 'list', f: {}, errs: {}, dupOff: false, clients: clients, det: det, newMenu: false, polF: 'All', finF: 'All', commF: 'All', taskF: 'Open', docType: 'Policy schedule', docExp: '', cf: { open: false }, tf2: { title: '', due: '2026-09-30', owner: 'Kevin Rumanyika' }, modal: '', call: {}, mail: {}, nextClient: 11 };
  }
  buildDetail(c, pols, claims, opps, tasks, comms, contacts, docs) {
    const inst = [];
    pols.forEach(p => { const n = p.plan || 1, amt = Math.round(p.premium / n); for (let i = 0; i < n; i++) { const d = new Date(Number(p.start.slice(0, 4)), Number(p.start.slice(5, 7)) - 1 + Math.round(12 / n) * i, 15); const due = d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-15'; inst.push({ num: p.num, cls: p.cls, insurer: p.insurer, no: i + 1, of: n, due: due, amount: amt, paid: due < '2026-09-01' || p.status === 'Expired' }); } });
    if (c.id === 2) { inst.forEach(x => { if (x.num === 'POL-2026-002' && x.no === 3) { x.due = '2026-09-15'; x.paid = false; x.amount = 6.7e6 * 2.8; } }); }
    const kycDocs = ['RDB certificate of incorporation', 'TIN certificate (RRA)', 'Proof of address', 'ID of beneficial owners'].map((n, i) => ({ name: n, got: c.kyc === 'Approved' || (c.kyc === 'Pending' && i < 2) || (c.kyc === 'Expired' && i !== 0), exp: i === 0 ? (c.kyc === 'Expired' ? '2026-08-01' : '2026-10-12') : i === 1 ? '2026-10-30' : '' }));
    return { pols: pols, claims: claims, opps: opps.map(o => ({ ref: o[0], title: o[1], biz: o[2], stage: o[3], prob: o[4], prem: o[5] })), inst: inst, kycDocs: kycDocs, kycStatus: c.kyc, kycLast: c.kyc === 'Expired' ? '1 Aug 2023' : '12 Oct 2023',
      tasks: tasks || [{ title: 'Annual service review call', due: '2026-10-15', owner: c.am, priority: 'Moderate', done: false }],
      comms: comms || [{ when: '2026-09-10', type: 'Email', summary: 'Policy documents sent', detail: 'Schedule and certificate emailed to ' + c.cname, by: c.am, dir: 'Out' }, { when: '2026-08-20', type: 'Call', summary: 'Check-in call', detail: 'No changes to cover needed', by: c.am, dir: 'Out' }],
      contacts: contacts || [{ name: c.cname, role: c.ctitle, phone: c.cphone, email: c.cemail || '—', primary: true }],
      docs: (docs || pols.map(p => [p.product + ' schedule.pdf', 'Policy schedule', p.start, p.end])).map(d => ({ name: d[0], type: d[1], up: d[2], exp: d[3] })) };
  }
  districtsMap() { return { 'Kigali City': ['Gasabo', 'Kicukiro', 'Nyarugenge'], 'Northern': ['Burera', 'Gakenke', 'Gicumbi', 'Musanze', 'Rulindo'], 'Southern': ['Gisagara', 'Huye', 'Kamonyi', 'Muhanga', 'Nyamagabe', 'Nyanza', 'Nyaruguru', 'Ruhango'], 'Eastern': ['Bugesera', 'Gatsibo', 'Kayonza', 'Kirehe', 'Ngoma', 'Nyagatare', 'Rwamagana'], 'Western': ['Karongi', 'Ngororero', 'Nyabihu', 'Nyamasheke', 'Rubavu', 'Rusizi', 'Rutsiro'] }; }
  blank() { return { type: 'Corporate', name: '', trading: '', reg: '', tin: '', industry: '', province: 'Kigali City', district: 'Gasabo', sector: '', cell: '', village: '', street: '', phone: '', email: '', am: 'Kevin Rumanyika', cname: '', ctitle: '', cphone: '', cemail: '' }; }
  findDup(f) { const n = (f.name || '').trim().toLowerCase(), first = n.split(/\s+/)[0] || '', tin = String(f.tin || '').replace(/\s/g, '');
    const hit = this.state.clients.find(c => c.id !== this.state.editId && ((tin.length === 9 && c.tin === tin) || (first.length >= 4 && c.name.toLowerCase().indexOf(first) === 0)));
    return hit ? Object.assign({ why: tin.length === 9 && hit.tin === tin ? 'Same TIN already registered.' : 'Similar name. Check before creating a second record.' }, hit) : null; }
  updD(fn, msg) { const id = this.state.selId; const det = Object.assign({}, this.state.det); const x = JSON.parse(JSON.stringify(det[id])); fn(x); det[id] = x; this.setState({ det: det }); if (msg) this.flash(msg); }
  addDays(n) { const x = new Date(2026, 8, 24 + n); return x.getFullYear() + '-' + String(x.getMonth() + 1).padStart(2, '0') + '-' + String(x.getDate()).padStart(2, '0'); }
  renderVals() {
    const s = this.state, accent = this.props.accent ?? '#1F5F8B', DM = this.districtsMap();
    const prT = { Critical: 'red', High: 'amber', Moderate: 'blue', Low: 'grey' };
    const polStat = p => p.status === 'Expired' ? 'Expired' : this.dd(p.end) <= 60 ? 'Renewing' : 'In force';
    const nextRen = id => { const ps = (s.det[id] ? s.det[id].pols : []).filter(p => p.status !== 'Expired' && this.dd(p.end) >= 0).sort((a, b) => a.end.localeCompare(b.end)); return ps[0] ? ps[0].end : ''; };
    const q = s.q.trim().toLowerCase();
    const rowsRaw = s.clients.filter(c => (s.seg === 'All' || c.type === s.seg) && (s.kyc === 'All' || c.kyc === s.kyc) && (s.amF === 'All' || c.am === s.amF) && (!q || (c.name + ' ' + c.num + ' ' + c.tin + ' ' + c.cphone).toLowerCase().includes(q)));
    const open = id => this.setState({ view: 'detail', selId: id, tab: 'over', newMenu: false, polF: 'All', finF: 'All', commF: 'All', taskF: 'Open', cf: { open: false } });
    const rows = rowsRaw.map(c => { const nr = nextRen(c.id), act = (s.det[c.id] ? s.det[c.id].pols : []).filter(p => p.status !== 'Expired').length;
      return Object.assign({}, c, { tone: this.tone(c.kyc === 'Approved' ? 'green' : c.kyc === 'Pending' ? 'amber' : 'red'), polCount: act, renewal: nr ? this.fmtD(nr) : 'None', renStyle: nr && this.dd(nr) <= 30 ? 'color:#A8261B;font-weight:600' : nr && this.dd(nr) <= 60 ? 'color:#8A4B08;font-weight:600' : '',
        open: () => open(c.id), edit: () => this.setState({ view: 'form', editId: c.id, returnTo: 'list', f: Object.assign({}, c), errs: {}, dupOff: true }) }); });
    const allPols = rowsRaw.reduce((a, c) => a.concat((s.det[c.id] || { pols: [] }).pols.filter(p => p.status !== 'Expired')), []);
    const lm = { active: rowsRaw.length, activeSub: rowsRaw.filter(c => c.type === 'Corporate').length + ' corporate', prem: this.rwf(allPols.reduce((a, p) => a + p.premium, 0)), kyc: rowsRaw.filter(c => c.kyc !== 'Approved').length, kycPick: () => this.setState({ kyc: 'Pending' }), ren: allPols.filter(p => this.dd(p.end) >= 0 && this.dd(p.end) <= 60).length };
    const segs = ['All', 'Corporate', 'SME', 'Institution', 'Individual'].map(x => ({ label: x, style: this.pill(x === s.seg, accent), pick: () => this.setState({ seg: x }) }));
    // form
    const on = {}, fs = {}, e = {};
    ['type', 'name', 'trading', 'reg', 'tin', 'industry', 'province', 'district', 'sector', 'cell', 'village', 'street', 'phone', 'email', 'am', 'cname', 'ctitle', 'cphone', 'cemail'].forEach(k => { on[k] = ev => { const f = Object.assign({}, this.state.f); f[k] = this.val(ev); if (k === 'province') f.district = DM[f.province][0]; if (k === 'district') Object.keys(DM).forEach(p => { if (DM[p].indexOf(f.district) >= 0) f.province = p; });
      const er = Object.assign({}, this.state.errs); delete er[k]; this.setState({ f: f, errs: er, dupOff: (k === 'name' || k === 'tin') ? false : this.state.dupOff }); }; e[k] = s.errs[k] || ''; fs[k] = s.errs[k] ? 'border-color:#A8261B' : ''; });
    const dp = s.view === 'form' && !s.dupOff ? this.findDup(s.f) : null;
    // detail
    const c = s.clients.find(x => x.id === s.selId), D = c ? s.det[c.id] : null;
    let d = {}, dk = {}, tabs = [], fin = {}, kyc = {}, polFilters = [], finFilters = [], commFilters = [], taskFilters = [], callWho = [], tpls = [];
    if (c && D) {
      const actPols = D.pols.filter(p => p.status !== 'Expired'), prem = actPols.reduce((a, p) => a + p.premium, 0), comm = actPols.reduce((a, p) => a + p.premium * p.rate / 100, 0);
      const openClaims = D.claims.filter(x => ['Settled', 'Rejected', 'Withdrawn'].indexOf(x.stage) < 0);
      const overdue = D.inst.filter(x => !x.paid && this.dd(x.due) < 0), overAmt = overdue.reduce((a, x) => a + x.amount, 0);
      const expDocs = D.docs.filter(x => x.exp && this.dd(x.exp) >= 0 && this.dd(x.exp) <= 45).length + D.kycDocs.filter(x => x.exp && this.dd(x.exp) < 0).length;
      const openTasks = D.tasks.filter(t => !t.done);
      const pd = p => { const st = polStat(p), n = this.dd(p.end); return Object.assign({}, p, { status: st, tone: this.tone(st === 'In force' ? 'green' : st === 'Renewing' ? 'amber' : 'grey'), premS: this.rwf(p.premium), commS: this.rwf(p.premium * p.rate / 100) + ' (' + p.rate + '%)', expS: this.fmtD(p.end), expStyle: st === 'Renewing' ? 'color:#8A4B08;font-weight:600' : '' }); };
      const taskD = (t, i) => { const n = this.dd(t.due); return Object.assign({}, t, { dueText: t.done ? 'Done' : n < 0 ? Math.abs(n) + ' days overdue' : n === 0 ? 'Due today' : 'Due ' + this.fmtS(t.due), dueStyle: t.done ? 'color:#1E6B3A' : n < 0 ? 'color:#A8261B;font-weight:600' : n === 0 ? 'color:#8A4B08;font-weight:600' : 'color:#5B616B', titleStyle: t.done ? 'text-decoration:line-through;color:#5B616B' : '', prTone: this.tone(prT[t.priority]),
        toggle: () => this.updD(x => { x.tasks[i].done = !x.tasks[i].done; }, t.done ? 'Task reopened' : 'Task completed'), remove: () => this.updD(x => x.tasks.splice(i, 1), 'Task deleted') }); };
      const commTone = { Call: 'blue', Email: 'violet', Meeting: 'green', SMS: 'grey', Letter: 'amber' };
      const commD = x => Object.assign({}, x, { whenS: this.fmtS(x.when), tone: this.tone(commTone[x.type] || 'grey') });
      const tasksAll = D.tasks.map(taskD);
      const instD = D.inst.map((x, i) => { const st = x.paid ? 'Paid' : this.dd(x.due) < 0 ? 'Overdue' : 'Due'; return Object.assign({}, x, { dueS: this.fmtD(x.due), amtS: this.rwfF(x.amount), status: st, tone: this.tone(st === 'Paid' ? 'green' : st === 'Overdue' ? 'red' : 'amber'), canPay: !x.paid,
        pay: () => this.updD(y => { y.inst[i].paid = true; y.comms.unshift({ when: '2026-09-24', type: 'Email', summary: 'Payment receipt sent', detail: this.rwfF(x.amount) + ' for ' + x.num, by: 'Kevin Rumanyika', dir: 'Out' }); }, 'Payment of ' + this.rwfF(x.amount) + ' recorded') }); }).sort((a, b) => a.due.localeCompare(b.due)).reverse();
      const finMatch = x => s.finF === 'All' || x.status === s.finF;
      const docsD = D.docs.map((x, i) => { const n = x.exp ? this.dd(x.exp) : null, st = n === null ? 'Current' : n < 0 ? 'Expired' : n <= 45 ? 'Expiring' : 'Current';
        return Object.assign({}, x, { upS: this.fmtS(x.up), expS: x.exp ? this.fmtD(x.exp) : '—', status: st, tone: this.tone(st === 'Expired' ? 'red' : st === 'Expiring' ? 'amber' : 'green'), remove: () => this.updD(y => y.docs.splice(i, 1), x.name + ' deleted') }); });
      const pIdx = D.contacts.findIndex(x => x.primary);
      d = Object.assign({}, c, { ini: c.name.split(' ').map(x => x[0]).slice(0, 2).join('').toUpperCase(), addressShort: [c.sector, c.district].filter(Boolean).join(', '), addressFull: [c.street, c.village, c.cell, c.sector, c.district, c.province].filter(Boolean).join(', '),
        status: actPols.length ? 'Active' : 'Inactive', statusTone: this.tone(actPols.length ? 'green' : 'grey'), kycText: 'KYC ' + D.kycStatus.toLowerCase(), kycTone: this.tone(D.kycStatus === 'Approved' ? 'green' : D.kycStatus === 'Pending' ? 'amber' : 'red'),
        hasExpiring: expDocs > 0, expText: expDocs + ' document' + (expDocs > 1 ? 's' : '') + ' expiring', expTone: this.tone('amber'),
        polTop: actPols.slice(0, 4).map(pd), noPol: actPols.length === 0, pols: D.pols.map(pd).filter(p => s.polF === 'All' || p.status === s.polF), noPolF: D.pols.map(pd).filter(p => s.polF === 'All' || p.status === s.polF).length === 0,
        commTop: D.comms.slice(0, 4).map(commD), comms: D.comms.filter(x => s.commF === 'All' || x.type === s.commF).map(commD), noComms: D.comms.filter(x => s.commF === 'All' || x.type === s.commF).length === 0,
        taskTop: tasksAll.filter(t => !t.done).slice(0, 4), noTasks: openTasks.length === 0, openActions: String(openTasks.length), actTone: this.tone(openTasks.some(t => this.dd(t.due) < 0) ? 'red' : 'grey'),
        tasks: tasksAll.filter(t => s.taskF === 'All' || (s.taskF === 'Open' ? !t.done : t.done)), noTaskF: tasksAll.filter(t => s.taskF === 'All' || (s.taskF === 'Open' ? !t.done : t.done)).length === 0,
        contactTop: D.contacts.slice().sort((a, b) => (b.primary ? 1 : 0) - (a.primary ? 1 : 0)).slice(0, 3),
        contacts: D.contacts.map((x, i) => Object.assign({}, x, { notPrimary: !x.primary, pText: 'Primary', pTone: this.tone('blue'), makePrimary: () => this.updD(y => y.contacts.forEach((z, j) => { z.primary = j === i; }), x.name + ' is now the primary contact'), edit: () => this.setState({ cf: { open: true, idx: i, name: x.name, role: x.role, phone: x.phone, email: x.email, err: '', saveLabel: 'Save contact' } }), remove: () => this.updD(y => y.contacts.splice(i, 1), x.name + ' removed') })),
        claims: D.claims.map(x => Object.assign({}, x, { lossS: this.fmtD(x.loss), estS: this.rwf(x.est), tone: this.tone({ 'Notified': 'grey', 'Reported to insurer': 'blue', 'Documents outstanding': 'amber', 'Assessment': 'blue', 'Settled': 'green', 'Rejected': 'red' }[x.stage] || 'grey') })), noClaims: D.claims.length === 0,
        rens: D.pols.filter(p => p.status !== 'Expired' && this.dd(p.end) >= -10 && this.dd(p.end) <= 120).sort((a, b) => a.end.localeCompare(b.end)).map(p => { const n = this.dd(p.end), started = !!p.renStarted || n <= 60;
          return Object.assign(pd(p), { days: n + ' days', daysStyle: n <= 30 ? 'color:#A8261B;font-weight:600' : n <= 60 ? 'color:#8A4B08;font-weight:600' : '', rstatus: started ? (n <= 30 ? 'Quotes with client' : 'Remarketing') : 'Not started', canStart: !started, started: started,
            start: () => this.updD(y => { y.pols.forEach(z => { if (z.num === p.num) z.renStarted = true; }); y.tasks.unshift({ title: 'Renewal: request insurer terms for ' + p.num, due: this.addDays(7), owner: c.am, priority: 'High', done: false }); }, 'Renewal started. RFQ task created for ' + c.am) }); }),
        inst: instD.filter(finMatch), noInst: instD.filter(finMatch).length === 0,
        docs: docsD, noDocs: docsD.length === 0,
        kycDocs: D.kycDocs.map((x, i) => { const exp = x.exp && this.dd(x.exp) < 0; const st = !x.got ? 'Missing' : exp ? 'Expired' : 'Received';
          return { name: x.name, expS: x.exp ? 'Expires ' + this.fmtS(x.exp) : 'No expiry', status: st, tone: this.tone(st === 'Received' ? 'green' : st === 'Expired' ? 'red' : 'amber'), iconStyle: st === 'Received' ? 'color:#1E6B3A' : 'color:#C9C5BA', needs: st !== 'Received',
            receive: () => this.updD(y => { y.kycDocs[i].got = true; if (exp) y.kycDocs[i].exp = '2029-09-24'; }, x.name + ' received') }; }),
        opps: D.opps.map(o => Object.assign({}, o, { premS: this.rwf(o.prem), bizTone: this.tone({ New: 'blue', Renewal: 'violet', 'Cross-sell': 'green' }[o.biz]) })), noOpps: D.opps.length === 0 });
      dk = { pol: actPols.length, polSub: Array.from(new Set(actPols.map(p => p.insurer))).length + ' insurers', prem: this.rwf(prem), premSub: 'Commission ' + this.rwf(comm), clm: openClaims.length, clmSub: this.rwf(openClaims.reduce((a, x) => a + x.est, 0)) + ' estimated', over: this.rwf(overAmt), overSub: overdue.length ? overdue.length + ' instalment(s) overdue' : 'Nothing overdue', overTone: overAmt ? 'red' : 'green',
        goPol: () => this.setState({ tab: 'pol' }), goFin: () => this.setState({ tab: 'fin', finF: overAmt ? 'Overdue' : 'All' }), goClm: () => this.setState({ tab: 'clm' }) };
      const billed = D.inst.reduce((a, x) => a + x.amount, 0), paid = D.inst.filter(x => x.paid).reduce((a, x) => a + x.amount, 0);
      fin = { billed: this.rwf(billed), paid: this.rwf(paid), out: this.rwf(billed - paid), outStyle: billed - paid > 0 ? 'background:#FCF0DC;color:#8A4B08' : 'background:#E4F2E8;color:#1E6B3A', comm: this.rwf(comm) };
      const missing = D.kycDocs.filter(x => !x.got || (x.exp && this.dd(x.exp) < 0)).length;
      kyc = { status: D.kycStatus, sub: D.kycStatus === 'Approved' ? 'All documents on file' : missing + ' document(s) missing or expired', box: D.kycStatus === 'Approved' ? 'background:#E4F2E8;color:#1E6B3A' : D.kycStatus === 'Pending' ? 'background:#FCF0DC;color:#8A4B08' : 'background:#FBE9E7;color:#A8261B',
        risk: c.type === 'Individual' ? 'Low' : 'Medium', last: D.kycLast, next: D.kycStatus === 'Expired' ? 'Overdue' : '12 Oct 2026', cantApprove: missing > 0 || D.kycStatus === 'Approved', btn: D.kycStatus === 'Approved' ? 'KYC approved' : 'Approve KYC' };
      const tabDefs = [['over', 'Overview'], ['pol', 'Policies · ' + D.pols.length], ['clm', 'Claims · ' + D.claims.length], ['ren', 'Renewals · ' + d.rens.length], ['fin', 'Finance'], ['docs', 'Documents · ' + D.docs.length], ['comms', 'Communications · ' + D.comms.length], ['contacts', 'Contacts · ' + D.contacts.length], ['kyc', 'KYC'], ['opps', 'Opportunities · ' + D.opps.length], ['tasks', 'Tasks · ' + openTasks.length]];
      tabs = tabDefs.map(t => ({ label: t[1], style: this.tabSt(t[0] === s.tab, accent), pick: () => this.setState({ tab: t[0], newMenu: false }) }));
      polFilters = ['All', 'In force', 'Renewing', 'Expired'].map(x => ({ label: x, style: this.pill(x === s.polF, accent), pick: () => this.setState({ polF: x }) }));
      finFilters = ['All', 'Overdue', 'Due', 'Paid'].map(x => ({ label: x, style: this.pill(x === s.finF, accent), pick: () => this.setState({ finF: x }) }));
      commFilters = ['All', 'Call', 'Email', 'Meeting', 'SMS'].map(x => ({ label: x, style: this.pill(x === s.commF, accent), pick: () => this.setState({ commF: x }) }));
      taskFilters = ['Open', 'Done', 'All'].map(x => ({ label: x, style: this.pill(x === s.taskF, accent), pick: () => this.setState({ taskF: x }) }));
      callWho = D.contacts.map(x => ({ name: x.name, style: this.pill(s.call.who === x.name, accent), pick: () => this.setState({ call: Object.assign({}, this.state.call, { who: x.name, err: '' }) }) }));
      const primary = D.contacts[pIdx >= 0 ? pIdx : 0] || { name: c.cname, email: c.cemail };
      const T = { blank: ['', ''], renewal: ['Your renewal is coming up', 'Dear ' + primary.name.split(' ')[0] + ',\n\nYour policies are due for renewal soon. We are reviewing the market and will share options within the week.\n\nKind regards,\nKevin Rumanyika'], docs: ['Documents needed', 'Dear ' + primary.name.split(' ')[0] + ',\n\nTo complete your file we still need the documents listed below. You can reply to this email with copies.\n\nKind regards,\nKevin Rumanyika'], statement: ['Your premium statement', 'Dear ' + primary.name.split(' ')[0] + ',\n\nPlease find your premium statement attached. Outstanding: ' + fin.out + '.\n\nKind regards,\nKevin Rumanyika'] };
      tpls = [['blank', 'Blank'], ['renewal', 'Renewal reminder'], ['docs', 'Document request'], ['statement', 'Premium statement']].map(x => ({ label: x[1], style: this.pill(s.mail.tpl === x[0], accent), pick: () => this.setState({ mail: Object.assign({}, this.state.mail, { tpl: x[0], subject: this.t(T[x[0]][0]), body: this.t(T[x[0]][1]) }) }) }));
      d.primaryEmail = primary.email;
    }
    const tab = {}; ['over', 'pol', 'clm', 'ren', 'fin', 'docs', 'comms', 'contacts', 'kyc', 'opps', 'tasks'].forEach(k => tab[k] = s.tab === k);
    const cfon = {}; ['name', 'role', 'phone', 'email'].forEach(k => cfon[k] = ev => this.setState({ cf: Object.assign({}, this.state.cf, { [k]: this.val(ev), err: '' }) }));
    const tfon = {}; ['title', 'due', 'owner'].forEach(k => tfon[k] = ev => this.setState({ tf2: Object.assign({}, this.state.tf2, { [k]: this.val(ev) }) }));
    const callOn = {}; ['dir', 'summary', 'notes', 'follow', 'followDue'].forEach(k => callOn[k] = ev => this.setState({ call: Object.assign({}, this.state.call, { [k]: this.val(ev), err: '' }) }));
    const mailOn = {}; ['to', 'subject', 'body'].forEach(k => mailOn[k] = ev => this.setState({ mail: Object.assign({}, this.state.mail, { [k]: this.val(ev) }) }));
    return {
      accent, toast: s.toast, isList: s.view === 'list', isForm: s.view === 'form', isDetail: s.view === 'detail' && !!c, q: s.q, kycF: s.kyc, amF: s.amF, segs, rows, count: rows.length, none: rows.length === 0, lm,
      setQ: ev => this.setState({ q: this.val(ev) }), setKyc: ev => this.setState({ kyc: this.val(ev) }), setAm: ev => this.setState({ amF: this.val(ev) }),
      f: s.f, on, fs, e, formTitle: s.editId ? 'Edit ' + (s.f.name || 'client') : 'New client', backLabel: s.returnTo === 'detail' ? 'Back to client' : 'Back to clients',
      dup: dp ? { show: true, name: dp.name, num: dp.num, tin: dp.tin, district: dp.district, why: dp.why, open: () => open(dp.id) } : { show: false }, dismissDup: () => this.setState({ dupOff: true }),
      newClient: () => this.setState({ view: 'form', editId: null, returnTo: 'list', f: this.blank(), errs: {}, dupOff: false }), cancel: () => this.setState({ view: s.returnTo === 'detail' ? 'detail' : 'list', errs: {} }), toList: () => this.setState({ view: 'list', newMenu: false }),
      save: () => { const f = s.f, errs = {};
        ['name', 'reg', 'tin', 'sector', 'phone', 'email', 'cname', 'cphone'].forEach(k => { if (!String(f[k] || '').trim()) errs[k] = 'Required'; });
        if (f.tin && !/^\d{9}$/.test(String(f.tin).replace(/\s/g, ''))) errs.tin = 'TIN must be 9 digits';
        const ph = /^\+?250\s?7\d{2}\s?\d{3}\s?\d{3}$/; ['phone', 'cphone'].forEach(k => { if (f[k] && !ph.test(String(f[k]).trim())) errs[k] = 'Use +250 7xx xxx xxx'; });
        ['email', 'cemail'].forEach(k => { if (f[k] && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(f[k])) errs[k] = 'Enter a valid email'; });
        if (Object.keys(errs).length) { this.setState({ errs: errs }); return this.flash('Please fix the ' + Object.keys(errs).length + ' highlighted field(s)'); }
        if (s.editId) { this.setState({ view: s.returnTo === 'detail' ? 'detail' : 'list', clients: s.clients.map(x => x.id === s.editId ? Object.assign({}, x, f) : x) }); this.flash('Changes to ' + f.name + ' saved and recorded in the audit trail'); }
        else { const id = s.nextClient; const nc = Object.assign({}, f, { id: id, num: 'CL-00' + (300 + id), tin: String(f.tin).replace(/\s/g, ''), kyc: 'Pending', since: '2026' });
          const det = Object.assign({}, s.det); det[id] = this.buildDetail(nc, [], [], [], [{ title: 'Collect KYC documents', due: this.addDays(5), owner: f.am, priority: 'High', done: false }], [{ when: '2026-09-24', type: 'Note', summary: 'Client created', detail: 'By Kevin Rumanyika', by: 'Kevin Rumanyika', dir: '' }], null, []);
          det[id].kycDocs.forEach(k => { k.got = false; });
          this.setState({ clients: [nc].concat(s.clients), det: det, nextClient: id + 1, view: 'detail', selId: id, tab: 'over', q: '', seg: 'All', kyc: 'All', amF: 'All' }); this.flash(f.name + ' created. KYC onboarding task assigned to ' + f.am); } },
      d, dk, tabs, tab, fin, kyc, polFilters, finFilters, commFilters, taskFilters,
      goTab: { pol: () => this.setState({ tab: 'pol' }), comms: () => this.setState({ tab: 'comms' }), tasks: () => this.setState({ tab: 'tasks' }), contacts: () => this.setState({ tab: 'contacts' }) },
      newMenu: s.newMenu, toggleNew: () => this.setState({ newMenu: !s.newMenu }),
      menuTask: () => this.setState({ tab: 'tasks', newMenu: false, taskF: 'Open' }), menuDoc: () => this.setState({ tab: 'docs', newMenu: false }), menuContact: () => this.setState({ tab: 'contacts', newMenu: false, cf: { open: true, idx: -1, name: '', role: '', phone: '', email: '', err: '', saveLabel: 'Add contact' } }),
      editClient: () => this.setState({ view: 'form', editId: c.id, returnTo: 'detail', f: Object.assign({}, c), errs: {}, dupOff: true, newMenu: false }),
      sendStatement: () => this.updD(y => y.comms.unshift({ when: '2026-09-24', type: 'Email', summary: 'Premium statement sent', detail: 'Outstanding ' + fin.out, by: 'Kevin Rumanyika', dir: 'Out' }), 'Statement emailed to ' + (d.primaryEmail || 'the client')),
      docType: s.docType, setDocType: ev => this.setState({ docType: this.val(ev) }), docExp: s.docExp, setDocExp: ev => this.setState({ docExp: this.val(ev) }),
      uploadDoc: () => { this.updD(y => y.docs.unshift({ name: s.docType + '.pdf', type: s.docType, up: '2026-09-24', exp: s.docExp })); this.setState({ docExp: '' }); this.flash(s.docType + ' uploaded'); },
      cf: Object.assign({ open: false, err: '', saveLabel: 'Add contact' }, s.cf), cfon, newContact: () => this.setState({ cf: { open: true, idx: -1, name: '', role: '', phone: '', email: '', err: '', saveLabel: 'Add contact' } }), cancelContact: () => this.setState({ cf: { open: false } }),
      saveContact: () => { const x = s.cf; if (!String(x.name || '').trim() || !String(x.phone || '').trim()) return this.setState({ cf: Object.assign({}, x, { err: 'Add at least a name and phone number.' }) });
        this.updD(y => { const rec = { name: x.name, role: x.role || '—', phone: x.phone, email: x.email || '—', primary: x.idx >= 0 ? y.contacts[x.idx].primary : y.contacts.length === 0 }; if (x.idx >= 0) y.contacts[x.idx] = rec; else y.contacts.push(rec); }, x.idx >= 0 ? 'Contact updated' : x.name + ' added');
        this.setState({ cf: { open: false } }); },
      approveKyc: () => { this.updD(y => { y.kycStatus = 'Approved'; y.kycLast = '24 Sep 2026'; }); this.setState({ clients: s.clients.map(x => x.id === c.id ? Object.assign({}, x, { kyc: 'Approved' }) : x) }); this.flash('KYC approved for ' + c.name); },
      tf2: s.tf2, tfon, addTask: () => { if (!s.tf2.title.trim()) return this.flash('Describe the task'); this.updD(y => y.tasks.unshift({ title: s.tf2.title, due: s.tf2.due, owner: s.tf2.owner, priority: 'Moderate', done: false }), 'Task added'); this.setState({ tf2: Object.assign({}, s.tf2, { title: '' }) }); },
      call: Object.assign({ open: s.modal === 'call', err: '' }, s.call), callWho, callOn, mail: Object.assign({ open: s.modal === 'mail' }, s.mail), mailOn, tpls,
      openCall: () => this.setState({ modal: 'call', newMenu: false, call: { who: D && D.contacts[0] ? D.contacts.find(x => x.primary) ? D.contacts.find(x => x.primary).name : D.contacts[0].name : '', dir: 'Outgoing', summary: '', notes: '', follow: '', followDue: this.addDays(3), err: '' } }),
      openEmail: () => this.setState({ modal: 'mail', newMenu: false, mail: { to: d.primaryEmail || '', subject: '', body: '', tpl: 'blank' } }), closeModal: () => this.setState({ modal: '' }),
      saveCall: () => { const x = s.call; if (!String(x.summary || '').trim()) return this.setState({ call: Object.assign({}, x, { err: 'Add a short subject for the call.' }) });
        this.updD(y => { y.comms.unshift({ when: '2026-09-24', type: 'Call', summary: x.summary, detail: (x.who ? 'With ' + x.who + '. ' : '') + (x.notes || ''), by: 'Kevin Rumanyika', dir: x.dir === 'Incoming' ? 'In' : 'Out' }); if (String(x.follow || '').trim()) y.tasks.unshift({ title: x.follow, due: x.followDue || this.addDays(3), owner: 'Kevin Rumanyika', priority: 'Moderate', done: false }); }, 'Call logged' + (String(x.follow || '').trim() ? ' and follow-up task created' : ''));
        this.setState({ modal: '' }); },
      sendMail: () => { const x = s.mail; if (!String(x.subject || '').trim()) return this.flash('Add a subject'); this.updD(y => y.comms.unshift({ when: '2026-09-24', type: 'Email', summary: x.subject, detail: 'To ' + x.to, by: 'Kevin Rumanyika', dir: 'Out' }), 'Email sent and logged'); this.setState({ modal: '' }); }
    };
  }

  view(V) {
    return (
      <>
      <div className="w-full h-screen flex font-sans text-[#1B1F24] bg-[#F4F3EF] overflow-hidden relative">
        <Sidebar active="clients" accent={V.accent} />
        <div className="grow flex flex-col min-w-0">
          <Topbar accent={V.accent} />
          <main className="grow p-[24px_28px] box-border flex flex-col gap-[18px] min-h-0 overflow-auto">
            {V.isList ? (
              <>
                <div className="flex items-end justify-between">
                  <div className="flex flex-col gap-[4px]">
                    <h1 className="m-0 text-[26px] font-semibold">
                      Clients
                    </h1>
                    <div className="text-[14px] text-[#5B616B]">
                      {V.count}{" clients shown \u00b7 click a client to open its 360 view"}
                    </div>
                  </div>
                  <div className="flex gap-[8px]">
                    <A href="Onboarding.dc.html" className="flex items-center gap-[6px] h-[34px] p-[0_12px] border border-[#DEDBD2] rounded-[8px] text-[#1B1F24] no-underline text-[13px] font-medium bg-[#FFFFFF] h-[36px] p-[0_14px]">
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z" />
                        <path d="M9 12l2 2 4-4" />
                      </svg>
                      Full onboarding
                    </A>
                    <button onClick={V.newClient} className="text-[#FFFFFF]" style={css(`background: ${V.accent ?? ''}; border-color: ${V.accent ?? ''}`)}>
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M12 5v14M5 12h14" />
                      </svg>
                      New client
                    </button>
                  </div>
                </div>
                <div className="grid grid-cols-[repeat(4,minmax(0,1fr))] gap-[12px]">
                  <div className="p-[14px_16px] bg-[#FFFFFF] border border-[#DEDBD2] rounded-[12px] flex gap-[12px] min-w-0">
                    <span className="w-[36px] h-[36px] shrink-0 rounded-[10px] bg-[#E3EDF5] text-[#174766] flex items-center justify-center">
                      <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <circle cx="9" cy="8" r="3" />
                        <path d="M3 20c0-3 3-5 6-5s6 2 6 5M16 5a3 3 0 0 1 0 6M18 15c2 .6 3 2.5 3 5" />
                      </svg>
                    </span>
                    <span className="flex flex-col gap-[2px] min-w-0">
                      <span className="text-[12px] font-medium text-[#5B616B]">
                        Active clients
                      </span>
                      <span className="text-[21px] font-semibold tracking-[-0.01em] text-[#1B1F24] whitespace-nowrap">
                        {V.lm?.active}
                      </span>
                      <span className="text-[12px] text-[#5B616B]">
                        {V.lm?.activeSub}
                      </span>
                    </span>
                  </div>
                  <div className="p-[14px_16px] bg-[#FFFFFF] border border-[#DEDBD2] rounded-[12px] flex gap-[12px] min-w-0">
                    <span className="w-[36px] h-[36px] shrink-0 rounded-[10px] bg-[#E4F2E8] text-[#1E6B3A] flex items-center justify-center">
                      <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <ellipse cx="12" cy="6" rx="7" ry="3" />
                        <path d="M5 6v6c0 1.7 3.1 3 7 3s7-1.3 7-3V6M5 12v6c0 1.7 3.1 3 7 3s7-1.3 7-3v-6" />
                      </svg>
                    </span>
                    <span className="flex flex-col gap-[2px] min-w-0">
                      <span className="text-[12px] font-medium text-[#5B616B]">
                        Annual premium
                      </span>
                      <span className="text-[21px] font-semibold tracking-[-0.01em] text-[#1B1F24] whitespace-nowrap">
                        {V.lm?.prem}
                      </span>
                      <span className="text-[12px] text-[#5B616B]">
                        All clients shown
                      </span>
                    </span>
                  </div>
                  <button onClick={V.lm?.kycPick} className="h-auto p-[14px_16px] text-left font-normal whitespace-normal items-start justify-start bg-[#FFFFFF] border border-[#DEDBD2] rounded-[12px] flex gap-[12px] min-w-0">
                    <span className="w-[36px] h-[36px] shrink-0 rounded-[10px] bg-[#FCF0DC] text-[#8A4B08] flex items-center justify-center">
                      <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z" />
                        <path d="M9 12l2 2 4-4" />
                      </svg>
                    </span>
                    <span className="flex flex-col gap-[2px] min-w-0">
                      <span className="text-[12px] font-medium text-[#5B616B]">
                        KYC pending or expired
                      </span>
                      <span className="text-[21px] font-semibold tracking-[-0.01em] text-[#1B1F24] whitespace-nowrap">
                        {V.lm?.kyc}
                      </span>
                      <span className="text-[12px] text-[#5B616B]">
                        Block new placements
                      </span>
                    </span>
                  </button>
                  <div className="p-[14px_16px] bg-[#FFFFFF] border border-[#DEDBD2] rounded-[12px] flex gap-[12px] min-w-0">
                    <span className="w-[36px] h-[36px] shrink-0 rounded-[10px] bg-[#EEE8F6] text-[#5B3F8C] flex items-center justify-center">
                      <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M20 11a8 8 0 1 0-2.3 5.7" />
                        <path d="M20 4v7h-7" />
                      </svg>
                    </span>
                    <span className="flex flex-col gap-[2px] min-w-0">
                      <span className="text-[12px] font-medium text-[#5B616B]">
                        Renewals in 60 days
                      </span>
                      <span className="text-[21px] font-semibold tracking-[-0.01em] text-[#1B1F24] whitespace-nowrap">
                        {V.lm?.ren}
                      </span>
                      <span className="text-[12px] text-[#5B616B]">
                        Across these clients
                      </span>
                    </span>
                  </div>
                </div>
                <div className="flex gap-[10px] items-center">
                  <input type="search" value={V.q ?? ''} onChange={V.setQ} placeholder="Search name, number, TIN or phone" aria-label="Search clients" className="w-[320px]" />
                  {(V.segs || []).map((_sg, _sg_i) => (
                    <React.Fragment key={_sg_i}>
                      <button onClick={_sg?.pick} className="rounded-[18px]" style={css(`${_sg?.style ?? ''}`)}>
                        {_sg?.label}
                      </button>
                    </React.Fragment>
                  ))}
                  <label className="flex-row items-center gap-[8px] ml-auto">
                    Account manager
                    <select value={V.amF ?? ''} onChange={V.setAm}>
                      <option value="All">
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
                  <label className="flex-row items-center gap-[8px]">
                    KYC
                    <select value={V.kycF ?? ''} onChange={V.setKyc}>
                      <option value="All">
                        All
                      </option>
                      <option value="Approved">
                        Approved
                      </option>
                      <option value="Pending">
                        Pending
                      </option>
                      <option value="Expired">
                        Expired
                      </option>
                    </select>
                  </label>
                </div>
                <div className="bg-[#FFFFFF] border border-[#DEDBD2] rounded-[12px] overflow-hidden">
                  <div className="grid grid-cols-[minmax(0,1.8fr)_100px_110px_150px_140px_70px_110px_100px_130px] gap-[10px] p-[10px_18px] text-[12px] font-medium text-[#5B616B] bg-[#F4F3EF]">
                    <span>
                      Client
                    </span>
                    <span>
                      Number
                    </span>
                    <span>
                      TIN
                    </span>
                    <span>
                      Contact person
                    </span>
                    <span>
                      Account manager
                    </span>
                    <span>
                      Policies
                    </span>
                    <span>
                      Next renewal
                    </span>
                    <span>
                      KYC
                    </span>
                    <span />
                  </div>
                  {(V.rows || []).map((_c, _c_i) => (
                    <React.Fragment key={_c_i}>
                      <div className="grid grid-cols-[minmax(0,1.8fr)_100px_110px_150px_140px_70px_110px_100px_130px] gap-[10px] items-center p-[11px_18px] border-t border-t-[#DEDBD2] text-[13px]">
                        <button onClick={_c?.open} className="h-auto p-0 border-0 bg-transparent flex-col items-start gap-[1px] text-left whitespace-normal min-w-0">
                          <span className="font-semibold text-[14px] text-[#1F5F8B]">
                            {_c?.name}
                          </span>
                          <span className="font-normal text-[#5B616B] text-[13px]">
                            {_c?.type}{" \u00b7 "}{_c?.industry}{" \u00b7 "}{_c?.district}
                          </span>
                        </button>
                        <span className="font-mono text-[#5B616B]">
                          {_c?.num}
                        </span>
                        <span className="font-mono">
                          {_c?.tin}
                        </span>
                        <span>
                          <span className="block">
                            {_c?.cname}
                          </span>
                          <span className="block text-[#5B616B]">
                            {_c?.cphone}
                          </span>
                        </span>
                        <span>
                          {_c?.am}
                        </span>
                        <span>
                          {_c?.polCount}
                        </span>
                        <span style={css(`${_c?.renStyle ?? ''}`)}>
                          {_c?.renewal}
                        </span>
                        <span>
                          <span className="text-[11px] font-semibold p-[2px_8px] rounded-[6px] whitespace-nowrap" style={css(`${_c?.tone ?? ''}`)}>
                            {_c?.kyc}
                          </span>
                        </span>
                        <span className="flex gap-[6px] justify-end">
                          <button onClick={_c?.open} className="h-[32px] p-[0_10px]">
                            Open
                          </button>
                          <button onClick={_c?.edit} className="h-[32px] p-[0_10px]">
                            Edit
                          </button>
                        </span>
                      </div>
                    </React.Fragment>
                  ))}
                  {V.none ? (
                    <>
                      <div className="p-[36px] text-center text-[#5B616B] text-[14px] border-t border-t-[#DEDBD2]">
                        No clients match. Try a different search, or create a new client.
                      </div>
                    </>
                  ) : null}
                </div>
              </>
            ) : null}
            {V.isForm ? (
              <>
                <div className="flex items-end justify-between">
                  <div className="flex flex-col gap-[4px]">
                    <button onClick={V.cancel} className="h-auto p-0 border-0 bg-transparent text-[#1F5F8B] self-start">
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M15 6l-6 6 6 6" />
                      </svg>
                      {V.backLabel}
                    </button>
                    <h1 className="m-0 text-[26px] font-semibold">
                      {V.formTitle}
                    </h1>
                    <div className="text-[14px] text-[#5B616B]">
                      Fields marked * are required. KYC documents are collected in Onboarding before a policy is placed.
                    </div>
                  </div>
                  <div className="flex gap-[8px]">
                    <button onClick={V.cancel}>
                      Cancel
                    </button>
                    <button onClick={V.save} className="text-[#FFFFFF]" style={css(`background: ${V.accent ?? ''}; border-color: ${V.accent ?? ''}`)}>
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <circle cx="12" cy="12" r="9" />
                        <path d="M8 12l3 3 5-6" />
                      </svg>
                      Save client
                    </button>
                  </div>
                </div>
                {V.dup?.show ? (
                  <>
                    <div role="alert" className="bg-[#FCF0DC] rounded-[12px] p-[14px_18px] flex gap-[14px] items-center">
                      <span className="text-[#8A4B08]">
                        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                          <path d="M12 3l10 18H2z" />
                          <path d="M12 10v4M12 17v.5" />
                        </svg>
                      </span>
                      <div className="grow">
                        <div className="text-[14px] font-semibold text-[#8A4B08]">
                          {"Possible duplicate: "}{V.dup?.name}
                        </div>
                        <div className="text-[13px] text-[#8A4B08]">
                          {V.dup?.num}{" \u00b7 TIN "}{V.dup?.tin}{" \u00b7 "}{V.dup?.district}{". "}{V.dup?.why}
                        </div>
                      </div>
                      <button onClick={V.dup?.open}>
                        Open existing client
                      </button>
                      <button onClick={V.dismissDup}>
                        Not a duplicate
                      </button>
                    </div>
                  </>
                ) : null}
                <div className="bg-[#FFFFFF] border border-[#DEDBD2] rounded-[12px] p-[18px_20px]">
                  <h2 className="m-[0_0_12px] text-[16px] font-semibold">
                    Identity
                  </h2>
                  <div className="grid grid-cols-[repeat(3,minmax(0,1fr))] gap-y-[12px] gap-x-[18px]">
                    <label>
                      <span>
                        Client type
                      </span>
                      <select value={V.f?.type ?? ''} onChange={V.on?.type}>
                        <option value="Corporate">
                          Corporate
                        </option>
                        <option value="SME">
                          SME
                        </option>
                        <option value="Institution">
                          Institution
                        </option>
                        <option value="Individual">
                          Individual
                        </option>
                      </select>
                    </label>
                    <label>
                      <span>
                        {"Legal name "}
                        <span className="text-[#A8261B]">
                          *
                        </span>
                      </span>
                      <input type="text" value={V.f?.name ?? ''} onChange={V.on?.name} placeholder="" style={css(`${V.fs?.name ?? ''}`)} />
                      {V.e?.name ? (
                        <>
                          <span className="text-[12px] text-[#A8261B]">
                            {V.e?.name}
                          </span>
                        </>
                      ) : null}
                    </label>
                    <label>
                      <span>
                        Trading name
                      </span>
                      <input type="text" value={V.f?.trading ?? ''} onChange={V.on?.trading} placeholder="" style={css(`${V.fs?.trading ?? ''}`)} />
                      {V.e?.trading ? (
                        <>
                          <span className="text-[12px] text-[#A8261B]">
                            {V.e?.trading}
                          </span>
                        </>
                      ) : null}
                    </label>
                    <label>
                      <span>
                        {"RDB registration or national ID "}
                        <span className="text-[#A8261B]">
                          *
                        </span>
                      </span>
                      <input type="text" value={V.f?.reg ?? ''} onChange={V.on?.reg} placeholder="" style={css(`${V.fs?.reg ?? ''}`)} />
                      {V.e?.reg ? (
                        <>
                          <span className="text-[12px] text-[#A8261B]">
                            {V.e?.reg}
                          </span>
                        </>
                      ) : null}
                    </label>
                    <label>
                      <span>
                        {"TIN (Tax ID) "}
                        <span className="text-[#A8261B]">
                          *
                        </span>
                      </span>
                      <input type="text" value={V.f?.tin ?? ''} onChange={V.on?.tin} placeholder="9 digits" style={css(`${V.fs?.tin ?? ''}`)} />
                      {V.e?.tin ? (
                        <>
                          <span className="text-[12px] text-[#A8261B]">
                            {V.e?.tin}
                          </span>
                        </>
                      ) : null}
                    </label>
                    <label>
                      <span>
                        Industry
                      </span>
                      <input type="text" value={V.f?.industry ?? ''} onChange={V.on?.industry} placeholder="" style={css(`${V.fs?.industry ?? ''}`)} />
                      {V.e?.industry ? (
                        <>
                          <span className="text-[12px] text-[#A8261B]">
                            {V.e?.industry}
                          </span>
                        </>
                      ) : null}
                    </label>
                  </div>
                </div>
                <div className="bg-[#FFFFFF] border border-[#DEDBD2] rounded-[12px] p-[18px_20px]">
                  <h2 className="m-[0_0_12px] text-[16px] font-semibold">
                    Address
                  </h2>
                  <div className="grid grid-cols-[repeat(3,minmax(0,1fr))] gap-y-[12px] gap-x-[18px]">
                    <label>
                      <span>
                        {"Province "}
                        <span className="text-[#A8261B]">
                          *
                        </span>
                      </span>
                      <select value={V.f?.province ?? ''} onChange={V.on?.province}>
                        <option>
                          Kigali City
                        </option>
                        <option>
                          Northern
                        </option>
                        <option>
                          Southern
                        </option>
                        <option>
                          Eastern
                        </option>
                        <option>
                          Western
                        </option>
                      </select>
                    </label>
                    <label>
                      <span>
                        {"District "}
                        <span className="text-[#A8261B]">
                          *
                        </span>
                      </span>
                      <select value={V.f?.district ?? ''} onChange={V.on?.district}>
                        <optgroup label="Kigali City">
                          <option>
                            Gasabo
                          </option>
                          <option>
                            Kicukiro
                          </option>
                          <option>
                            Nyarugenge
                          </option>
                        </optgroup>
                        <optgroup label="Northern">
                          <option>
                            Burera
                          </option>
                          <option>
                            Gakenke
                          </option>
                          <option>
                            Gicumbi
                          </option>
                          <option>
                            Musanze
                          </option>
                          <option>
                            Rulindo
                          </option>
                        </optgroup>
                        <optgroup label="Southern">
                          <option>
                            Gisagara
                          </option>
                          <option>
                            Huye
                          </option>
                          <option>
                            Kamonyi
                          </option>
                          <option>
                            Muhanga
                          </option>
                          <option>
                            Nyamagabe
                          </option>
                          <option>
                            Nyanza
                          </option>
                          <option>
                            Nyaruguru
                          </option>
                          <option>
                            Ruhango
                          </option>
                        </optgroup>
                        <optgroup label="Eastern">
                          <option>
                            Bugesera
                          </option>
                          <option>
                            Gatsibo
                          </option>
                          <option>
                            Kayonza
                          </option>
                          <option>
                            Kirehe
                          </option>
                          <option>
                            Ngoma
                          </option>
                          <option>
                            Nyagatare
                          </option>
                          <option>
                            Rwamagana
                          </option>
                        </optgroup>
                        <optgroup label="Western">
                          <option>
                            Karongi
                          </option>
                          <option>
                            Ngororero
                          </option>
                          <option>
                            Nyabihu
                          </option>
                          <option>
                            Nyamasheke
                          </option>
                          <option>
                            Rubavu
                          </option>
                          <option>
                            Rusizi
                          </option>
                          <option>
                            Rutsiro
                          </option>
                        </optgroup>
                      </select>
                    </label>
                    <label>
                      <span>
                        {"Sector "}
                        <span className="text-[#A8261B]">
                          *
                        </span>
                      </span>
                      <input type="text" value={V.f?.sector ?? ''} onChange={V.on?.sector} placeholder="" style={css(`${V.fs?.sector ?? ''}`)} />
                      {V.e?.sector ? (
                        <>
                          <span className="text-[12px] text-[#A8261B]">
                            {V.e?.sector}
                          </span>
                        </>
                      ) : null}
                    </label>
                    <label>
                      <span>
                        Cell
                      </span>
                      <input type="text" value={V.f?.cell ?? ''} onChange={V.on?.cell} placeholder="" style={css(`${V.fs?.cell ?? ''}`)} />
                      {V.e?.cell ? (
                        <>
                          <span className="text-[12px] text-[#A8261B]">
                            {V.e?.cell}
                          </span>
                        </>
                      ) : null}
                    </label>
                    <label>
                      <span>
                        Village (Umudugudu)
                      </span>
                      <input type="text" value={V.f?.village ?? ''} onChange={V.on?.village} placeholder="" style={css(`${V.fs?.village ?? ''}`)} />
                      {V.e?.village ? (
                        <>
                          <span className="text-[12px] text-[#A8261B]">
                            {V.e?.village}
                          </span>
                        </>
                      ) : null}
                    </label>
                    <label>
                      <span>
                        Street and building
                      </span>
                      <input type="text" value={V.f?.street ?? ''} onChange={V.on?.street} placeholder="e.g. KN 4 Ave, No. 12" style={css(`${V.fs?.street ?? ''}`)} />
                      {V.e?.street ? (
                        <>
                          <span className="text-[12px] text-[#A8261B]">
                            {V.e?.street}
                          </span>
                        </>
                      ) : null}
                    </label>
                  </div>
                </div>
                <div className="bg-[#FFFFFF] border border-[#DEDBD2] rounded-[12px] p-[18px_20px]">
                  <h2 className="m-[0_0_12px] text-[16px] font-semibold">
                    Company contact
                  </h2>
                  <div className="grid grid-cols-[repeat(3,minmax(0,1fr))] gap-y-[12px] gap-x-[18px]">
                    <label>
                      <span>
                        {"Phone "}
                        <span className="text-[#A8261B]">
                          *
                        </span>
                      </span>
                      <input type="tel" value={V.f?.phone ?? ''} onChange={V.on?.phone} placeholder="+250 7xx xxx xxx" style={css(`${V.fs?.phone ?? ''}`)} />
                      {V.e?.phone ? (
                        <>
                          <span className="text-[12px] text-[#A8261B]">
                            {V.e?.phone}
                          </span>
                        </>
                      ) : null}
                    </label>
                    <label>
                      <span>
                        {"Email "}
                        <span className="text-[#A8261B]">
                          *
                        </span>
                      </span>
                      <input type="email" value={V.f?.email ?? ''} onChange={V.on?.email} placeholder="" style={css(`${V.fs?.email ?? ''}`)} />
                      {V.e?.email ? (
                        <>
                          <span className="text-[12px] text-[#A8261B]">
                            {V.e?.email}
                          </span>
                        </>
                      ) : null}
                    </label>
                    <label>
                      <span>
                        Account manager
                      </span>
                      <select value={V.f?.am ?? ''} onChange={V.on?.am}>
                        <option value="Kevin Rumanyika">
                          Kevin Rumanyika
                        </option>
                        <option value="Marie Uwase">
                          Marie Uwase
                        </option>
                        <option value="Jean Bosco Niyonzima">
                          Jean Bosco Niyonzima
                        </option>
                      </select>
                    </label>
                  </div>
                </div>
                <div className="bg-[#FFFFFF] border border-[#DEDBD2] rounded-[12px] p-[18px_20px]">
                  <h2 className="m-[0_0_12px] text-[16px] font-semibold">
                    Contact person
                  </h2>
                  <div className="grid grid-cols-[repeat(4,minmax(0,1fr))] gap-y-[12px] gap-x-[18px]">
                    <label>
                      <span>
                        {"Full name "}
                        <span className="text-[#A8261B]">
                          *
                        </span>
                      </span>
                      <input type="text" value={V.f?.cname ?? ''} onChange={V.on?.cname} placeholder="" style={css(`${V.fs?.cname ?? ''}`)} />
                      {V.e?.cname ? (
                        <>
                          <span className="text-[12px] text-[#A8261B]">
                            {V.e?.cname}
                          </span>
                        </>
                      ) : null}
                    </label>
                    <label>
                      <span>
                        Job title
                      </span>
                      <input type="text" value={V.f?.ctitle ?? ''} onChange={V.on?.ctitle} placeholder="" style={css(`${V.fs?.ctitle ?? ''}`)} />
                      {V.e?.ctitle ? (
                        <>
                          <span className="text-[12px] text-[#A8261B]">
                            {V.e?.ctitle}
                          </span>
                        </>
                      ) : null}
                    </label>
                    <label>
                      <span>
                        {"Mobile phone "}
                        <span className="text-[#A8261B]">
                          *
                        </span>
                      </span>
                      <input type="tel" value={V.f?.cphone ?? ''} onChange={V.on?.cphone} placeholder="+250 7xx xxx xxx" style={css(`${V.fs?.cphone ?? ''}`)} />
                      {V.e?.cphone ? (
                        <>
                          <span className="text-[12px] text-[#A8261B]">
                            {V.e?.cphone}
                          </span>
                        </>
                      ) : null}
                    </label>
                    <label>
                      <span>
                        Email
                      </span>
                      <input type="email" value={V.f?.cemail ?? ''} onChange={V.on?.cemail} placeholder="" style={css(`${V.fs?.cemail ?? ''}`)} />
                      {V.e?.cemail ? (
                        <>
                          <span className="text-[12px] text-[#A8261B]">
                            {V.e?.cemail}
                          </span>
                        </>
                      ) : null}
                    </label>
                  </div>
                </div>
              </>
            ) : null}
            {V.isDetail ? (
              <>
                <div className="text-[13px] text-[#5B616B]">
                  <button onClick={V.toList} className="h-auto p-0 border-0 bg-transparent text-[#1F5F8B] font-normal">
                    Clients
                  </button>
                  {" / "}{V.d?.name}
                </div>
                <div className="flex gap-[16px] items-start">
                  <div className="w-[56px] h-[56px] rounded-[12px] bg-[#E3EDF5] text-[#174766] flex items-center justify-center text-[19px] font-semibold shrink-0">
                    {V.d?.ini}
                  </div>
                  <div className="grow flex flex-col gap-[5px] min-w-0">
                    <h1 className="m-0 text-[24px] font-semibold tracking-[-0.015em]">
                      {V.d?.name}
                    </h1>
                    <div className="text-[13px] text-[#5B616B]">
                      <span className="font-mono">
                        {V.d?.num}
                      </span>
                      {" \u00b7 "}{V.d?.type}{" \u00b7 "}{V.d?.industry}{" \u00b7 "}{V.d?.addressShort}{" \u00b7 TIN "}{V.d?.tin}{" \u00b7 Client since "}{V.d?.since}
                    </div>
                    <div className="flex gap-[6px] flex-wrap">
                      <span className="text-[11px] font-semibold p-[2px_8px] rounded-[6px] whitespace-nowrap" style={css(`${V.d?.statusTone ?? ''}`)}>
                        {V.d?.status}
                      </span>
                      <span className="text-[11px] font-semibold p-[2px_8px] rounded-[6px] whitespace-nowrap" style={css(`${V.d?.kycTone ?? ''}`)}>
                        {V.d?.kycText}
                      </span>
                      {V.d?.hasExpiring ? (
                        <>
                          <span className="text-[11px] font-semibold p-[2px_8px] rounded-[6px] whitespace-nowrap" style={css(`${V.d?.expTone ?? ''}`)}>
                            {V.d?.expText}
                          </span>
                        </>
                      ) : null}
                      <span className="text-[11px] p-[2px_8px] rounded-[6px] text-[#5B616B] border border-[#DEDBD2]">
                        {"Account manager: "}{V.d?.am}
                      </span>
                    </div>
                  </div>
                  <div className="flex gap-[8px] relative">
                    <button onClick={V.openCall}>
                      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M5 4h4l2 5-3 2a11 11 0 0 0 5 5l2-3 5 2v4a2 2 0 0 1-2 2A17 17 0 0 1 3 6a2 2 0 0 1 2-2" />
                      </svg>
                      Log call
                    </button>
                    <button onClick={V.openEmail}>
                      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <rect x="3" y="5" width="18" height="14" rx="2" />
                        <path d="M3 7l9 6 9-6" />
                      </svg>
                      Email
                    </button>
                    <button onClick={V.editClient}>
                      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M4 20h4L19 9l-4-4L4 16z" />
                        <path d="M13 7l4 4" />
                      </svg>
                      Edit
                    </button>
                    <button onClick={V.toggleNew} className="text-[#FFFFFF]" style={css(`background: ${V.accent ?? ''}; border-color: ${V.accent ?? ''}`)}>
                      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M12 5v14M5 12h14" />
                      </svg>
                      {"New "}
                      <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M6 9l6 6 6-6" />
                      </svg>
                    </button>
                    {V.newMenu ? (
                      <>
                        <div className="absolute right-[0] top-[42px] w-[230px] bg-[#FFFFFF] border border-[#DEDBD2] rounded-[10px] shadow-[0_8px_24px_rgba(0,0,0,0.12)] z-[6] p-[4px] flex flex-col">
                          <A href="Policies.dc.html" className="p-[9px_12px] text-[13px] font-medium no-underline text-[#1B1F24]">
                            New policy
                          </A>
                          <A href="ClaimDetail.dc.html" className="p-[9px_12px] text-[13px] font-medium no-underline text-[#1B1F24]">
                            Register claim
                          </A>
                          <A href="Pipeline.dc.html" className="p-[9px_12px] text-[13px] font-medium no-underline text-[#1B1F24]">
                            New opportunity
                          </A>
                          <A href="NeedsAssessment.dc.html" className="p-[9px_12px] text-[13px] font-medium no-underline text-[#1B1F24]">
                            Needs assessment
                          </A>
                          <A href="Complaints.dc.html" className="p-[9px_12px] text-[13px] font-medium no-underline text-[#1B1F24]">
                            Log complaint
                          </A>
                          <button onClick={V.menuTask} className="border-0 justify-start">
                            New task
                          </button>
                          <button onClick={V.menuDoc} className="border-0 justify-start">
                            Upload document
                          </button>
                          <button onClick={V.menuContact} className="border-0 justify-start">
                            Add contact
                          </button>
                        </div>
                      </>
                    ) : null}
                  </div>
                </div>
                <div className="grid grid-cols-[repeat(4,minmax(0,1fr))] gap-[12px]">
                  <button onClick={V.dk?.goPol} className="h-auto p-[14px_16px] text-left font-normal whitespace-normal items-start justify-start bg-[#FFFFFF] border border-[#DEDBD2] rounded-[12px] flex gap-[12px] min-w-0">
                    <span className="w-[36px] h-[36px] shrink-0 rounded-[10px] bg-[#E3EDF5] text-[#174766] flex items-center justify-center">
                      <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M12 3l9 5-9 5-9-5z" />
                        <path d="M3 13l9 5 9-5" />
                      </svg>
                    </span>
                    <span className="flex flex-col gap-[2px] min-w-0">
                      <span className="text-[12px] font-medium text-[#5B616B]">
                        Active policies
                      </span>
                      <span className="text-[21px] font-semibold tracking-[-0.01em] text-[#1B1F24] whitespace-nowrap">
                        {V.dk?.pol}
                      </span>
                      <span className="text-[12px] text-[#5B616B]">
                        {V.dk?.polSub}
                      </span>
                    </span>
                  </button>
                  <button onClick={V.dk?.goFin} className="h-auto p-[14px_16px] text-left font-normal whitespace-normal items-start justify-start bg-[#FFFFFF] border border-[#DEDBD2] rounded-[12px] flex gap-[12px] min-w-0">
                    <span className="w-[36px] h-[36px] shrink-0 rounded-[10px] bg-[#E4F2E8] text-[#1E6B3A] flex items-center justify-center">
                      <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <ellipse cx="12" cy="6" rx="7" ry="3" />
                        <path d="M5 6v6c0 1.7 3.1 3 7 3s7-1.3 7-3V6M5 12v6c0 1.7 3.1 3 7 3s7-1.3 7-3v-6" />
                      </svg>
                    </span>
                    <span className="flex flex-col gap-[2px] min-w-0">
                      <span className="text-[12px] font-medium text-[#5B616B]">
                        Annual premium
                      </span>
                      <span className="text-[21px] font-semibold tracking-[-0.01em] text-[#1B1F24] whitespace-nowrap">
                        {V.dk?.prem}
                      </span>
                      <span className="text-[12px] text-[#5B616B]">
                        {V.dk?.premSub}
                      </span>
                    </span>
                  </button>
                  <button onClick={V.dk?.goClm} className="h-auto p-[14px_16px] text-left font-normal whitespace-normal items-start justify-start bg-[#FFFFFF] border border-[#DEDBD2] rounded-[12px] flex gap-[12px] min-w-0">
                    <span className="w-[36px] h-[36px] shrink-0 rounded-[10px] bg-[#FCF0DC] text-[#8A4B08] flex items-center justify-center">
                      <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M12 3l10 18H2z" />
                        <path d="M12 10v4M12 17v.5" />
                      </svg>
                    </span>
                    <span className="flex flex-col gap-[2px] min-w-0">
                      <span className="text-[12px] font-medium text-[#5B616B]">
                        Open claims
                      </span>
                      <span className="text-[21px] font-semibold tracking-[-0.01em] text-[#1B1F24] whitespace-nowrap">
                        {V.dk?.clm}
                      </span>
                      <span className="text-[12px] text-[#5B616B]">
                        {V.dk?.clmSub}
                      </span>
                    </span>
                  </button>
                  <button onClick={V.dk?.goFin} className="h-auto p-[14px_16px] text-left font-normal whitespace-normal items-start justify-start bg-[#FFFFFF] border border-[#DEDBD2] rounded-[12px] flex gap-[12px] min-w-0">
                    <span className="w-[36px] h-[36px] shrink-0 rounded-[10px] bg-[#FBE9E7] text-[#A8261B] flex items-center justify-center">
                      <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <circle cx="12" cy="12" r="9" />
                        <path d="M12 7v5l3 2" />
                      </svg>
                    </span>
                    <span className="flex flex-col gap-[2px] min-w-0">
                      <span className="text-[12px] font-medium text-[#5B616B]">
                        Premium overdue
                      </span>
                      <span className="text-[21px] font-semibold tracking-[-0.01em] text-[#1B1F24] whitespace-nowrap">
                        {V.dk?.over}
                      </span>
                      <span className="text-[12px] text-[#5B616B]">
                        {V.dk?.overSub}
                      </span>
                    </span>
                  </button>
                </div>
                <div role="tablist" aria-label="Client sections" className="flex gap-[18px] border-b border-b-[#DEDBD2] overflow-x-auto">
                  {(V.tabs || []).map((_t, _t_i) => (
                    <React.Fragment key={_t_i}>
                      <button role="tab" onClick={_t?.pick} className="h-[40px] p-[0_2px] border-0 rounded-[0] bg-transparent text-[13px] shrink-0" style={css(`${_t?.style ?? ''}`)}>
                        {_t?.label}
                      </button>
                    </React.Fragment>
                  ))}
                </div>
                {V.tab?.over ? (
                  <>
                    <div className="grid grid-cols-[minmax(0,1fr)_330px] gap-[16px] items-start">
                      <div className="flex flex-col gap-[16px] min-w-0">
                        <div className="bg-[#FFFFFF] border border-[#DEDBD2] rounded-[12px] overflow-hidden">
                          <div className="flex justify-between items-center p-[12px_16px]">
                            <h2 className="m-0 text-[15px] font-semibold">
                              Policies
                            </h2>
                            <div className="flex gap-[8px] items-center">
                              <button onClick={V.goTab?.pol} className="h-[28px] border-0 text-[#1F5F8B]">
                                View all
                              </button>
                            </div>
                          </div>
                          <div className="grid grid-cols-[minmax(0,1.5fr)_130px_110px_120px_110px_100px_70px] gap-[10px] p-[9px_16px] text-[12px] font-medium text-[#5B616B] bg-[#F4F3EF]">
                            <span>
                              Class and insurer
                            </span>
                            <span>
                              Policy number
                            </span>
                            <span>
                              Premium
                            </span>
                            <span>
                              Expiry
                            </span>
                            <span>
                              Status
                            </span>
                            <span />
                            <span />
                          </div>
                          {(V.d?.polTop || []).map((_p, _p_i) => (
                            <React.Fragment key={_p_i}>
                              <div className="grid grid-cols-[minmax(0,1.5fr)_130px_110px_120px_110px_100px_70px] gap-[10px] items-center p-[10px_16px] border-t border-t-[#DEDBD2] text-[13px]">
                                <span className="font-semibold">
                                  {_p?.cls}{" \u00b7 "}{_p?.insurer}
                                </span>
                                <span className="font-mono text-[#5B616B]">
                                  {_p?.num}
                                </span>
                                <span>
                                  {_p?.premS}
                                </span>
                                <span style={css(`${_p?.expStyle ?? ''}`)}>
                                  {_p?.expS}
                                </span>
                                <span>
                                  <span className="text-[11px] font-semibold p-[2px_8px] rounded-[6px] whitespace-nowrap" style={css(`${_p?.tone ?? ''}`)}>
                                    {_p?.status}
                                  </span>
                                </span>
                                <span />
                                <span />
                              </div>
                            </React.Fragment>
                          ))}
                          {V.d?.noPol ? (
                            <>
                              <div className="p-[20px_16px] text-[#5B616B] text-[13px] border-t border-t-[#DEDBD2]">
                                No policies yet.
                              </div>
                            </>
                          ) : null}
                        </div>
                        <div className="bg-[#FFFFFF] border border-[#DEDBD2] rounded-[12px] p-[14px_16px]">
                          <div className="flex justify-between items-center mb-[4px]">
                            <h2 className="m-0 text-[15px] font-semibold">
                              Recent activity
                            </h2>
                            <button onClick={V.goTab?.comms} className="h-[28px] border-0 text-[#1F5F8B]">
                              All communications
                            </button>
                          </div>
                          {(V.d?.commTop || []).map((_cm, _cm_i) => (
                            <React.Fragment key={_cm_i}>
                              <div className="grid grid-cols-[70px_minmax(0,1fr)_90px] gap-[10px] p-[8px_0] border-t border-t-[#DEDBD2] text-[13px]">
                                <span className="text-[11px] font-semibold p-[2px_8px] rounded-[6px] whitespace-nowrap" style={css(`${_cm?.tone ?? ''}`)}>
                                  {_cm?.type}
                                </span>
                                <span>
                                  {_cm?.summary}
                                </span>
                                <span className="text-[#5B616B] text-right">
                                  {_cm?.whenS}
                                </span>
                              </div>
                            </React.Fragment>
                          ))}
                        </div>
                      </div>
                      <div className="flex flex-col gap-[16px]">
                        <div className="bg-[#FFFFFF] border border-[#DEDBD2] rounded-[12px] p-[14px_16px]">
                          <div className="flex justify-between items-center mb-[4px]">
                            <h2 className="m-0 text-[15px] font-semibold">
                              Open actions
                            </h2>
                            <span className="text-[11px] font-semibold p-[2px_8px] rounded-[6px] whitespace-nowrap" style={css(`${V.d?.actTone ?? ''}`)}>
                              {V.d?.openActions}
                            </span>
                          </div>
                          {(V.d?.taskTop || []).map((_tk, _tk_i) => (
                            <React.Fragment key={_tk_i}>
                              <label className="flex-row items-start gap-[10px] text-[#1B1F24] p-[8px_0] border-t border-t-[#DEDBD2]">
                                <input type="checkbox" checked={!!(_tk?.done)} onChange={_tk?.toggle} className="mt-[2px]" />
                                <span className="grow">
                                  <span className="block text-[13px] font-medium">
                                    {_tk?.title}
                                  </span>
                                  <span className="block text-[12px]" style={css(`${_tk?.dueStyle ?? ''}`)}>
                                    {_tk?.dueText}
                                  </span>
                                </span>
                              </label>
                            </React.Fragment>
                          ))}
                          {V.d?.noTasks ? (
                            <>
                              <div className="p-[20px_16px] text-[#5B616B] text-[13px] border-t border-t-[#DEDBD2]">
                                Nothing open.
                              </div>
                            </>
                          ) : null}
                          <button onClick={V.goTab?.tasks} className="h-[30px] border-0 text-[#1F5F8B] p-0 mt-[4px]">
                            All tasks
                          </button>
                        </div>
                        <div className="bg-[#FFFFFF] border border-[#DEDBD2] rounded-[12px] p-[14px_16px]">
                          <div className="flex justify-between items-center mb-[4px]">
                            <h2 className="m-0 text-[15px] font-semibold">
                              Key contacts
                            </h2>
                            <button onClick={V.goTab?.contacts} className="h-[28px] border-0 text-[#1F5F8B]">
                              Manage
                            </button>
                          </div>
                          {(V.d?.contactTop || []).map((_ct, _ct_i) => (
                            <React.Fragment key={_ct_i}>
                              <div className="p-[8px_0] border-t border-t-[#DEDBD2]">
                                <div className="text-[13px] font-semibold">
                                  {_ct?.name}{" "}
                                  <span className="font-normal text-[#5B616B]">
                                    {"\u00b7 "}{_ct?.role}
                                  </span>
                                </div>
                                <div className="text-[12px] text-[#5B616B]">
                                  {_ct?.phone}{" \u00b7 "}{_ct?.email}
                                </div>
                              </div>
                            </React.Fragment>
                          ))}
                        </div>
                        <div className="bg-[#FFFFFF] border border-[#DEDBD2] rounded-[12px] p-[14px_16px] text-[13px] flex flex-col gap-[6px]">
                          <h2 className="m-0 text-[15px] font-semibold">
                            Address
                          </h2>
                          <div>
                            {V.d?.addressFull}
                          </div>
                          <div className="text-[#5B616B]">
                            {V.d?.phone}{" \u00b7 "}{V.d?.email}
                          </div>
                        </div>
                      </div>
                    </div>
                  </>
                ) : null}
                {V.tab?.pol ? (
                  <>
                    <div className="bg-[#FFFFFF] border border-[#DEDBD2] rounded-[12px] overflow-hidden">
                      <div className="flex justify-between items-center p-[12px_16px]">
                        <h2 className="m-0 text-[15px] font-semibold">
                          Policies
                        </h2>
                        <div className="flex gap-[8px] items-center">
                          {(V.polFilters || []).map((_pf, _pf_i) => (
                            <React.Fragment key={_pf_i}>
                              <button onClick={_pf?.pick} className="h-[30px] rounded-[16px]" style={css(`${_pf?.style ?? ''}`)}>
                                {_pf?.label}
                              </button>
                            </React.Fragment>
                          ))}
                          <A href="Policies.dc.html" className="flex items-center gap-[6px] h-[34px] p-[0_12px] border border-[#DEDBD2] rounded-[8px] text-[#1B1F24] no-underline text-[13px] font-medium bg-[#FFFFFF]">
                            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                              <path d="M12 5v14M5 12h14" />
                            </svg>
                            New policy
                          </A>
                        </div>
                      </div>
                      <div className="grid grid-cols-[minmax(0,1.5fr)_130px_110px_120px_110px_100px_70px] gap-[10px] p-[9px_16px] text-[12px] font-medium text-[#5B616B] bg-[#F4F3EF]">
                        <span>
                          Class and insurer
                        </span>
                        <span>
                          Policy number
                        </span>
                        <span>
                          Premium
                        </span>
                        <span>
                          Expiry
                        </span>
                        <span>
                          Status
                        </span>
                        <span>
                          Commission
                        </span>
                        <span />
                      </div>
                      {(V.d?.pols || []).map((_p, _p_i) => (
                        <React.Fragment key={_p_i}>
                          <div className="grid grid-cols-[minmax(0,1.5fr)_130px_110px_120px_110px_100px_70px] gap-[10px] items-center p-[10px_16px] border-t border-t-[#DEDBD2] text-[13px]">
                            <span>
                              <span className="block font-semibold">
                                {_p?.cls}{" \u00b7 "}{_p?.insurer}
                              </span>
                              <span className="block text-[#5B616B]">
                                {_p?.product}
                              </span>
                            </span>
                            <span className="font-mono text-[#5B616B]">
                              {_p?.num}
                            </span>
                            <span>
                              {_p?.premS}
                            </span>
                            <span style={css(`${_p?.expStyle ?? ''}`)}>
                              {_p?.expS}
                            </span>
                            <span>
                              <span className="text-[11px] font-semibold p-[2px_8px] rounded-[6px] whitespace-nowrap" style={css(`${_p?.tone ?? ''}`)}>
                                {_p?.status}
                              </span>
                            </span>
                            <span>
                              {_p?.commS}
                            </span>
                            <A href="Policies.dc.html" className="text-[13px]">
                              Open
                            </A>
                          </div>
                        </React.Fragment>
                      ))}
                      {V.d?.noPolF ? (
                        <>
                          <div className="p-[20px_16px] text-[#5B616B] text-[13px] border-t border-t-[#DEDBD2]">
                            No policies with this status.
                          </div>
                        </>
                      ) : null}
                    </div>
                  </>
                ) : null}
                {V.tab?.clm ? (
                  <>
                    <div className="bg-[#FFFFFF] border border-[#DEDBD2] rounded-[12px] overflow-hidden">
                      <div className="flex justify-between items-center p-[12px_16px]">
                        <h2 className="m-0 text-[15px] font-semibold">
                          Claims
                        </h2>
                        <div className="flex gap-[8px] items-center">
                          <A href="ClaimDetail.dc.html" className="flex items-center gap-[6px] h-[34px] p-[0_12px] border border-[#DEDBD2] rounded-[8px] text-[#1B1F24] no-underline text-[13px] font-medium bg-[#FFFFFF]">
                            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                              <path d="M12 5v14M5 12h14" />
                            </svg>
                            Register claim
                          </A>
                        </div>
                      </div>
                      <div className="grid grid-cols-[100px_minmax(0,1.5fr)_110px_120px_120px_80px] gap-[10px] p-[9px_16px] text-[12px] font-medium text-[#5B616B] bg-[#F4F3EF]">
                        <span>
                          Claim
                        </span>
                        <span>
                          Loss
                        </span>
                        <span>
                          Loss date
                        </span>
                        <span>
                          Estimated
                        </span>
                        <span>
                          Stage
                        </span>
                        <span />
                      </div>
                      {(V.d?.claims || []).map((_cl, _cl_i) => (
                        <React.Fragment key={_cl_i}>
                          <div className="grid grid-cols-[100px_minmax(0,1.5fr)_110px_120px_120px_80px] gap-[10px] items-center p-[10px_16px] border-t border-t-[#DEDBD2] text-[13px]">
                            <span className="font-mono text-[#1F5F8B]">
                              {_cl?.ref}
                            </span>
                            <span>
                              <span className="block font-semibold">
                                {_cl?.title}
                              </span>
                              <span className="block text-[#5B616B]">
                                {_cl?.policy}
                              </span>
                            </span>
                            <span>
                              {_cl?.lossS}
                            </span>
                            <span>
                              {_cl?.estS}
                            </span>
                            <span>
                              <span className="text-[11px] font-semibold p-[2px_8px] rounded-[6px] whitespace-nowrap" style={css(`${_cl?.tone ?? ''}`)}>
                                {_cl?.stage}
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
                          <div className="p-[20px_16px] text-[#5B616B] text-[13px] border-t border-t-[#DEDBD2]">
                            No claims for this client.
                          </div>
                        </>
                      ) : null}
                    </div>
                  </>
                ) : null}
                {V.tab?.ren ? (
                  <>
                    <div className="bg-[#FFFFFF] border border-[#DEDBD2] rounded-[12px] overflow-hidden">
                      <div className="flex justify-between items-center p-[12px_16px]">
                        <h2 className="m-0 text-[15px] font-semibold">
                          Renewals
                        </h2>
                        <div className="flex gap-[8px] items-center">
                          <A href="Renewals.dc.html" className="flex items-center gap-[6px] h-[34px] p-[0_12px] border border-[#DEDBD2] rounded-[8px] text-[#1B1F24] no-underline text-[13px] font-medium bg-[#FFFFFF]">
                            Open renewal pipeline
                          </A>
                        </div>
                      </div>
                      <div className="grid grid-cols-[minmax(0,1.5fr)_110px_120px_120px_150px_140px] gap-[10px] p-[9px_16px] text-[12px] font-medium text-[#5B616B] bg-[#F4F3EF]">
                        <span>
                          Policy
                        </span>
                        <span>
                          Expiry
                        </span>
                        <span>
                          Days left
                        </span>
                        <span>
                          Expiring premium
                        </span>
                        <span>
                          Renewal status
                        </span>
                        <span />
                      </div>
                      {(V.d?.rens || []).map((_rn, _rn_i) => (
                        <React.Fragment key={_rn_i}>
                          <div className="grid grid-cols-[minmax(0,1.5fr)_110px_120px_120px_150px_140px] gap-[10px] items-center p-[10px_16px] border-t border-t-[#DEDBD2] text-[13px]">
                            <span>
                              <span className="block font-semibold">
                                {_rn?.cls}{" \u00b7 "}{_rn?.insurer}
                              </span>
                              <span className="block text-[#5B616B] font-mono">
                                {_rn?.num}
                              </span>
                            </span>
                            <span>
                              {_rn?.expS}
                            </span>
                            <span style={css(`${_rn?.daysStyle ?? ''}`)}>
                              {_rn?.days}
                            </span>
                            <span>
                              {_rn?.premS}
                            </span>
                            <span>
                              <span className="text-[11px] font-semibold p-[2px_8px] rounded-[6px] whitespace-nowrap" style={css(`${_rn?.tone ?? ''}`)}>
                                {_rn?.rstatus}
                              </span>
                            </span>
                            <span>
                              {_rn?.canStart ? (
                                <>
                                  <button onClick={_rn?.start} className="h-[30px] p-[0_10px]">
                                    Start renewal
                                  </button>
                                </>
                              ) : null}
                              {_rn?.started ? (
                                <>
                                  <A href="Renewals.dc.html" className="text-[13px]">
                                    Open renewal
                                  </A>
                                </>
                              ) : null}
                            </span>
                          </div>
                        </React.Fragment>
                      ))}
                      {V.d?.noRens ? (
                        <>
                          <div className="p-[20px_16px] text-[#5B616B] text-[13px] border-t border-t-[#DEDBD2]">
                            No renewals in the next 120 days.
                          </div>
                        </>
                      ) : null}
                    </div>
                  </>
                ) : null}
                {V.tab?.fin ? (
                  <>
                    <div className="grid grid-cols-[repeat(4,minmax(0,1fr))] gap-[12px]">
                      <div className="bg-[#FFFFFF] border border-[#DEDBD2] rounded-[12px] p-[12px_14px]">
                        <div className="text-[12px] text-[#5B616B]">
                          Premium billed
                        </div>
                        <div className="text-[18px] font-semibold">
                          {V.fin?.billed}
                        </div>
                      </div>
                      <div className="bg-[#E4F2E8] text-[#1E6B3A] rounded-[12px] p-[12px_14px]">
                        <div className="text-[12px]">
                          Paid
                        </div>
                        <div className="text-[18px] font-semibold">
                          {V.fin?.paid}
                        </div>
                      </div>
                      <div className="rounded-[12px] p-[12px_14px]" style={css(`${V.fin?.outStyle ?? ''}`)}>
                        <div className="text-[12px]">
                          Outstanding
                        </div>
                        <div className="text-[18px] font-semibold">
                          {V.fin?.out}
                        </div>
                      </div>
                      <div className="bg-[#FFFFFF] border border-[#DEDBD2] rounded-[12px] p-[12px_14px]">
                        <div className="text-[12px] text-[#5B616B]">
                          Commission earned (annual)
                        </div>
                        <div className="text-[18px] font-semibold">
                          {V.fin?.comm}
                        </div>
                      </div>
                    </div>
                    <div className="bg-[#FFFFFF] border border-[#DEDBD2] rounded-[12px] overflow-hidden">
                      <div className="flex justify-between items-center p-[12px_16px]">
                        <h2 className="m-0 text-[15px] font-semibold">
                          Premium instalments
                        </h2>
                        <div className="flex gap-[8px] items-center">
                          {(V.finFilters || []).map((_ff, _ff_i) => (
                            <React.Fragment key={_ff_i}>
                              <button onClick={_ff?.pick} className="h-[30px] rounded-[16px]" style={css(`${_ff?.style ?? ''}`)}>
                                {_ff?.label}
                              </button>
                            </React.Fragment>
                          ))}
                          <button onClick={V.sendStatement} className="h-[32px]">
                            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                              <rect x="3" y="5" width="18" height="14" rx="2" />
                              <path d="M3 7l9 6 9-6" />
                            </svg>
                            Send statement
                          </button>
                        </div>
                      </div>
                      <div className="grid grid-cols-[130px_minmax(0,1.4fr)_90px_120px_120px_110px_130px] gap-[10px] p-[9px_16px] text-[12px] font-medium text-[#5B616B] bg-[#F4F3EF]">
                        <span>
                          Policy
                        </span>
                        <span>
                          Class and insurer
                        </span>
                        <span>
                          Instalment
                        </span>
                        <span>
                          Due
                        </span>
                        <span>
                          Amount
                        </span>
                        <span>
                          Status
                        </span>
                        <span />
                      </div>
                      {(V.d?.inst || []).map((_in, _in_i) => (
                        <React.Fragment key={_in_i}>
                          <div className="grid grid-cols-[130px_minmax(0,1.4fr)_90px_120px_120px_110px_130px] gap-[10px] items-center p-[10px_16px] border-t border-t-[#DEDBD2] text-[13px]">
                            <span className="font-mono">
                              {_in?.num}
                            </span>
                            <span>
                              {_in?.cls}{" \u00b7 "}{_in?.insurer}
                            </span>
                            <span>
                              {_in?.no}{" of "}{_in?.of}
                            </span>
                            <span>
                              {_in?.dueS}
                            </span>
                            <span className="font-medium">
                              {_in?.amtS}
                            </span>
                            <span>
                              <span className="text-[11px] font-semibold p-[2px_8px] rounded-[6px] whitespace-nowrap" style={css(`${_in?.tone ?? ''}`)}>
                                {_in?.status}
                              </span>
                            </span>
                            <span>
                              {_in?.canPay ? (
                                <>
                                  <button onClick={_in?.pay} className="h-[30px] p-[0_10px]">
                                    Record payment
                                  </button>
                                </>
                              ) : null}
                            </span>
                          </div>
                        </React.Fragment>
                      ))}
                      {V.d?.noInst ? (
                        <>
                          <div className="p-[20px_16px] text-[#5B616B] text-[13px] border-t border-t-[#DEDBD2]">
                            No instalments with this status.
                          </div>
                        </>
                      ) : null}
                    </div>
                  </>
                ) : null}
                {V.tab?.docs ? (
                  <>
                    <div className="bg-[#FFFFFF] border border-[#DEDBD2] rounded-[12px] overflow-hidden">
                      <div className="flex justify-between items-center p-[12px_16px]">
                        <h2 className="m-0 text-[15px] font-semibold">
                          Documents
                        </h2>
                        <div className="flex gap-[8px] items-center">
                          <select value={V.docType ?? ''} onChange={V.setDocType} aria-label="Document type" className="h-[32px]">
                            <option>
                              Policy schedule
                            </option>
                            <option>
                              Debit note
                            </option>
                            <option>
                              Certificate of insurance
                            </option>
                            <option>
                              Claim form
                            </option>
                            <option>
                              KYC: RDB certificate
                            </option>
                            <option>
                              KYC: TIN certificate
                            </option>
                            <option>
                              Correspondence
                            </option>
                          </select>
                          <input type="date" value={V.docExp ?? ''} onChange={V.setDocExp} aria-label="Expiry date (optional)" className="h-[32px]" />
                          <button onClick={V.uploadDoc} className="h-[32px]">
                            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                              <path d="M12 16V4M7 9l5-5 5 5M4 20h16" />
                            </svg>
                            Upload
                          </button>
                        </div>
                      </div>
                      <div className="grid grid-cols-[minmax(0,1.6fr)_150px_100px_120px_110px_80px] gap-[10px] p-[9px_16px] text-[12px] font-medium text-[#5B616B] bg-[#F4F3EF]">
                        <span>
                          File
                        </span>
                        <span>
                          Type
                        </span>
                        <span>
                          Uploaded
                        </span>
                        <span>
                          Expires
                        </span>
                        <span>
                          Status
                        </span>
                        <span />
                      </div>
                      {(V.d?.docs || []).map((_dc, _dc_i) => (
                        <React.Fragment key={_dc_i}>
                          <div className="grid grid-cols-[minmax(0,1.6fr)_150px_100px_120px_110px_80px] gap-[10px] items-center p-[10px_16px] border-t border-t-[#DEDBD2] text-[13px]">
                            <span className="flex gap-[8px] items-center">
                              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                <path d="M7 3h7l5 5v13H7z" />
                                <path d="M14 3v5h5" />
                              </svg>
                              <span className="text-[#1F5F8B]">
                                {_dc?.name}
                              </span>
                            </span>
                            <span>
                              {_dc?.type}
                            </span>
                            <span className="text-[#5B616B]">
                              {_dc?.upS}
                            </span>
                            <span>
                              {_dc?.expS}
                            </span>
                            <span>
                              <span className="text-[11px] font-semibold p-[2px_8px] rounded-[6px] whitespace-nowrap" style={css(`${_dc?.tone ?? ''}`)}>
                                {_dc?.status}
                              </span>
                            </span>
                            <button onClick={_dc?.remove} aria-label="Delete document" className="w-[30px] h-[30px] p-0 justify-center text-[#A8261B]">
                              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                <path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13" />
                              </svg>
                            </button>
                          </div>
                        </React.Fragment>
                      ))}
                      {V.d?.noDocs ? (
                        <>
                          <div className="p-[20px_16px] text-[#5B616B] text-[13px] border-t border-t-[#DEDBD2]">
                            No documents yet.
                          </div>
                        </>
                      ) : null}
                    </div>
                  </>
                ) : null}
                {V.tab?.comms ? (
                  <>
                    <div className="bg-[#FFFFFF] border border-[#DEDBD2] rounded-[12px] overflow-hidden">
                      <div className="flex justify-between items-center p-[12px_16px]">
                        <h2 className="m-0 text-[15px] font-semibold">
                          Communications
                        </h2>
                        <div className="flex gap-[8px] items-center">
                          {(V.commFilters || []).map((_cmf, _cmf_i) => (
                            <React.Fragment key={_cmf_i}>
                              <button onClick={_cmf?.pick} className="h-[30px] rounded-[16px]" style={css(`${_cmf?.style ?? ''}`)}>
                                {_cmf?.label}
                              </button>
                            </React.Fragment>
                          ))}
                          <button onClick={V.openCall} className="h-[32px]">
                            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                              <path d="M5 4h4l2 5-3 2a11 11 0 0 0 5 5l2-3 5 2v4a2 2 0 0 1-2 2A17 17 0 0 1 3 6a2 2 0 0 1 2-2" />
                            </svg>
                            Log call
                          </button>
                          <button onClick={V.openEmail} className="h-[32px]">
                            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                              <rect x="3" y="5" width="18" height="14" rx="2" />
                              <path d="M3 7l9 6 9-6" />
                            </svg>
                            Email
                          </button>
                        </div>
                      </div>
                      <div className="grid grid-cols-[90px_110px_minmax(0,2fr)_130px_70px] gap-[10px] p-[9px_16px] text-[12px] font-medium text-[#5B616B] bg-[#F4F3EF]">
                        <span>
                          Date
                        </span>
                        <span>
                          Type
                        </span>
                        <span>
                          Summary
                        </span>
                        <span>
                          By
                        </span>
                        <span />
                      </div>
                      {(V.d?.comms || []).map((_cm, _cm_i) => (
                        <React.Fragment key={_cm_i}>
                          <div className="grid grid-cols-[90px_110px_minmax(0,2fr)_130px_70px] gap-[10px] items-center p-[10px_16px] border-t border-t-[#DEDBD2] text-[13px]">
                            <span className="text-[#5B616B]">
                              {_cm?.whenS}
                            </span>
                            <span>
                              <span className="text-[11px] font-semibold p-[2px_8px] rounded-[6px] whitespace-nowrap" style={css(`${_cm?.tone ?? ''}`)}>
                                {_cm?.type}
                              </span>
                            </span>
                            <span>
                              <span className="block font-medium">
                                {_cm?.summary}
                              </span>
                              <span className="block text-[#5B616B]">
                                {_cm?.detail}
                              </span>
                            </span>
                            <span>
                              {_cm?.by}
                            </span>
                            <span>
                              {_cm?.dir}
                            </span>
                          </div>
                        </React.Fragment>
                      ))}
                      {V.d?.noComms ? (
                        <>
                          <div className="p-[20px_16px] text-[#5B616B] text-[13px] border-t border-t-[#DEDBD2]">
                            Nothing logged yet.
                          </div>
                        </>
                      ) : null}
                    </div>
                  </>
                ) : null}
                {V.tab?.contacts ? (
                  <>
                    <div className="bg-[#FFFFFF] border border-[#DEDBD2] rounded-[12px] overflow-hidden">
                      <div className="flex justify-between items-center p-[12px_16px]">
                        <h2 className="m-0 text-[15px] font-semibold">
                          Contacts
                        </h2>
                        <div className="flex gap-[8px] items-center">
                          <button onClick={V.newContact} className="h-[32px]">
                            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                              <path d="M12 5v14M5 12h14" />
                            </svg>
                            Add contact
                          </button>
                        </div>
                      </div>
                      <div className="grid grid-cols-[minmax(0,1.2fr)_150px_140px_minmax(0,1fr)_110px_150px] gap-[10px] p-[9px_16px] text-[12px] font-medium text-[#5B616B] bg-[#F4F3EF]">
                        <span>
                          Name
                        </span>
                        <span>
                          Role
                        </span>
                        <span>
                          Phone
                        </span>
                        <span>
                          Email
                        </span>
                        <span>
                          Primary
                        </span>
                        <span />
                      </div>
                      {(V.d?.contacts || []).map((_ct, _ct_i) => (
                        <React.Fragment key={_ct_i}>
                          <div className="grid grid-cols-[minmax(0,1.2fr)_150px_140px_minmax(0,1fr)_110px_150px] gap-[10px] items-center p-[10px_16px] border-t border-t-[#DEDBD2] text-[13px]">
                            <span className="font-semibold">
                              {_ct?.name}
                            </span>
                            <span>
                              {_ct?.role}
                            </span>
                            <span>
                              {_ct?.phone}
                            </span>
                            <span className="text-[#1F5F8B]">
                              {_ct?.email}
                            </span>
                            <span>
                              {_ct?.primary ? (
                                <>
                                  <span className="text-[11px] font-semibold p-[2px_8px] rounded-[6px] whitespace-nowrap" style={css(`${_ct?.pTone ?? ''}`)}>
                                    {_ct?.pText}
                                  </span>
                                </>
                              ) : null}
                              {_ct?.notPrimary ? (
                                <>
                                  <button onClick={_ct?.makePrimary} className="h-[28px] p-[0_8px] text-[12px]">
                                    Make primary
                                  </button>
                                </>
                              ) : null}
                            </span>
                            <span className="flex gap-[6px]">
                              <button onClick={_ct?.edit} className="h-[30px] p-[0_10px]">
                                Edit
                              </button>
                              <button onClick={_ct?.remove} disabled={!!(_ct?.primary)} aria-label="Remove contact" className="w-[30px] h-[30px] p-0 justify-center text-[#A8261B]">
                                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                  <path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13" />
                                </svg>
                              </button>
                            </span>
                          </div>
                        </React.Fragment>
                      ))}
                      {V.cf?.open ? (
                        <>
                          <div className="grid grid-cols-[repeat(4,minmax(0,1fr))_auto_auto] gap-[8px] items-end p-[12px_16px] border-t border-t-[#DEDBD2] bg-[#F4F3EF]">
                            <label>
                              Full name
                              <input value={V.cf?.name ?? ''} onChange={V.cfon?.name} />
                            </label>
                            <label>
                              Role
                              <input value={V.cf?.role ?? ''} onChange={V.cfon?.role} placeholder="e.g. HR manager" />
                            </label>
                            <label>
                              Phone
                              <input value={V.cf?.phone ?? ''} onChange={V.cfon?.phone} placeholder="+250 7xx xxx xxx" />
                            </label>
                            <label>
                              Email
                              <input value={V.cf?.email ?? ''} onChange={V.cfon?.email} />
                            </label>
                            <button onClick={V.saveContact} className="text-[#FFFFFF]" style={css(`background: ${V.accent ?? ''}; border-color: ${V.accent ?? ''}`)}>
                              {V.cf?.saveLabel}
                            </button>
                            <button onClick={V.cancelContact}>
                              Cancel
                            </button>
                          </div>
                          {V.cf?.err ? (
                            <>
                              <div className="p-[0_16px_10px] bg-[#F4F3EF] text-[#A8261B] text-[12px]">
                                {V.cf?.err}
                              </div>
                            </>
                          ) : null}
                        </>
                      ) : null}
                    </div>
                  </>
                ) : null}
                {V.tab?.kyc ? (
                  <>
                    <div className="grid grid-cols-[minmax(0,1fr)_320px] gap-[16px] items-start">
                      <div className="bg-[#FFFFFF] border border-[#DEDBD2] rounded-[12px] overflow-hidden">
                        <div className="flex justify-between items-center p-[12px_16px]">
                          <h2 className="m-0 text-[15px] font-semibold">
                            KYC documents
                          </h2>
                          <div className="flex gap-[8px] items-center">
                            <A href="Onboarding.dc.html" className="flex items-center gap-[6px] h-[34px] p-[0_12px] border border-[#DEDBD2] rounded-[8px] text-[#1B1F24] no-underline text-[13px] font-medium bg-[#FFFFFF]">
                              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                <path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z" />
                                <path d="M9 12l2 2 4-4" />
                              </svg>
                              Open full KYC review
                            </A>
                          </div>
                        </div>
                        {(V.d?.kycDocs || []).map((_kd, _kd_i) => (
                          <React.Fragment key={_kd_i}>
                            <div className="grid grid-cols-[22px_minmax(0,1fr)_130px_110px_130px] gap-[10px] items-center p-[10px_16px] border-t border-t-[#DEDBD2] text-[13px]">
                              <span style={css(`${_kd?.iconStyle ?? ''}`)}>
                                <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                  <circle cx="12" cy="12" r="9" />
                                  <path d="M8 12l3 3 5-6" />
                                </svg>
                              </span>
                              <span>
                                {_kd?.name}
                              </span>
                              <span className="text-[#5B616B]">
                                {_kd?.expS}
                              </span>
                              <span>
                                <span className="text-[11px] font-semibold p-[2px_8px] rounded-[6px] whitespace-nowrap" style={css(`${_kd?.tone ?? ''}`)}>
                                  {_kd?.status}
                                </span>
                              </span>
                              <span>
                                {_kd?.needs ? (
                                  <>
                                    <button onClick={_kd?.receive} className="h-[30px] p-[0_10px]">
                                      Mark received
                                    </button>
                                  </>
                                ) : null}
                              </span>
                            </div>
                          </React.Fragment>
                        ))}
                      </div>
                      <div className="bg-[#FFFFFF] border border-[#DEDBD2] rounded-[12px] p-[14px_16px] flex flex-col gap-[10px]">
                        <div className="rounded-[10px] p-[12px_14px]" style={css(`${V.kyc?.box ?? ''}`)}>
                          <div className="text-[12px]">
                            KYC status
                          </div>
                          <div className="text-[18px] font-semibold">
                            {V.kyc?.status}
                          </div>
                          <div className="text-[12px]">
                            {V.kyc?.sub}
                          </div>
                        </div>
                        <div className="flex justify-between text-[13px] pt-[6px] border-t border-t-[#DEDBD2]">
                          <span className="text-[#5B616B]">
                            Risk category
                          </span>
                          <span className="font-semibold">
                            {V.kyc?.risk}
                          </span>
                        </div>
                        <div className="flex justify-between text-[13px] pt-[6px] border-t border-t-[#DEDBD2]">
                          <span className="text-[#5B616B]">
                            Last review
                          </span>
                          <span>
                            {V.kyc?.last}
                          </span>
                        </div>
                        <div className="flex justify-between text-[13px] pt-[6px] border-t border-t-[#DEDBD2]">
                          <span className="text-[#5B616B]">
                            Next review due
                          </span>
                          <span>
                            {V.kyc?.next}
                          </span>
                        </div>
                        <div className="flex justify-between text-[13px] pt-[6px] border-t border-t-[#DEDBD2]">
                          <span className="text-[#5B616B]">
                            Sanctions screening
                          </span>
                          <span className="text-[#1E6B3A]">
                            {"Clear \u00b7 1 Sep 2026"}
                          </span>
                        </div>
                        <button onClick={V.approveKyc} disabled={!!(V.kyc?.cantApprove)} className="text-[#FFFFFF]" style={css(`background: ${V.accent ?? ''}; border-color: ${V.accent ?? ''}`)}>
                          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                            <circle cx="12" cy="12" r="9" />
                            <path d="M8 12l3 3 5-6" />
                          </svg>
                          {V.kyc?.btn}
                        </button>
                      </div>
                    </div>
                  </>
                ) : null}
                {V.tab?.opps ? (
                  <>
                    <div className="bg-[#FFFFFF] border border-[#DEDBD2] rounded-[12px] overflow-hidden">
                      <div className="flex justify-between items-center p-[12px_16px]">
                        <h2 className="m-0 text-[15px] font-semibold">
                          Opportunities and cross-sell
                        </h2>
                        <div className="flex gap-[8px] items-center">
                          <A href="Pipeline.dc.html" className="flex items-center gap-[6px] h-[34px] p-[0_12px] border border-[#DEDBD2] rounded-[8px] text-[#1B1F24] no-underline text-[13px] font-medium bg-[#FFFFFF]">
                            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                              <path d="M12 5v14M5 12h14" />
                            </svg>
                            New opportunity
                          </A>
                          <A href="NeedsAssessment.dc.html" className="flex items-center gap-[6px] h-[34px] p-[0_12px] border border-[#DEDBD2] rounded-[8px] text-[#1B1F24] no-underline text-[13px] font-medium bg-[#FFFFFF]">
                            Needs assessment
                          </A>
                        </div>
                      </div>
                      <div className="grid grid-cols-[100px_minmax(0,1.6fr)_110px_130px_70px_110px] gap-[10px] p-[9px_16px] text-[12px] font-medium text-[#5B616B] bg-[#F4F3EF]">
                        <span>
                          Ref
                        </span>
                        <span>
                          Opportunity
                        </span>
                        <span>
                          Type
                        </span>
                        <span>
                          Stage
                        </span>
                        <span>
                          Prob.
                        </span>
                        <span>
                          Premium
                        </span>
                      </div>
                      {(V.d?.opps || []).map((_op, _op_i) => (
                        <React.Fragment key={_op_i}>
                          <div className="grid grid-cols-[100px_minmax(0,1.6fr)_110px_130px_70px_110px] gap-[10px] items-center p-[10px_16px] border-t border-t-[#DEDBD2] text-[13px]">
                            <span className="font-mono text-[#1F5F8B]">
                              {_op?.ref}
                            </span>
                            <span className="font-semibold">
                              {_op?.title}
                            </span>
                            <span>
                              <span className="text-[11px] font-semibold p-[2px_8px] rounded-[6px] whitespace-nowrap" style={css(`${_op?.bizTone ?? ''}`)}>
                                {_op?.biz}
                              </span>
                            </span>
                            <span>
                              {_op?.stage}
                            </span>
                            <span>
                              {_op?.prob}{"%"}
                            </span>
                            <span>
                              {_op?.premS}
                            </span>
                          </div>
                        </React.Fragment>
                      ))}
                      {V.d?.noOpps ? (
                        <>
                          <div className="p-[20px_16px] text-[#5B616B] text-[13px] border-t border-t-[#DEDBD2]">
                            No open opportunities. Run a needs assessment to find gaps.
                          </div>
                        </>
                      ) : null}
                    </div>
                  </>
                ) : null}
                {V.tab?.tasks ? (
                  <>
                    <div className="bg-[#FFFFFF] border border-[#DEDBD2] rounded-[12px] overflow-hidden">
                      <div className="flex justify-between items-center p-[12px_16px]">
                        <h2 className="m-0 text-[15px] font-semibold">
                          Tasks for this client
                        </h2>
                        <div className="flex gap-[8px] items-center">
                          {(V.taskFilters || []).map((_tf, _tf_i) => (
                            <React.Fragment key={_tf_i}>
                              <button onClick={_tf?.pick} className="h-[30px] rounded-[16px]" style={css(`${_tf?.style ?? ''}`)}>
                                {_tf?.label}
                              </button>
                            </React.Fragment>
                          ))}
                        </div>
                      </div>
                      <div className="grid grid-cols-[minmax(0,1fr)_150px_160px_auto] gap-[8px] p-[10px_16px] bg-[#F4F3EF] border-t border-t-[#DEDBD2]">
                        <input value={V.tf2?.title ?? ''} onChange={V.tfon?.title} placeholder="New task for this client" aria-label="New task" />
                        <input type="date" value={V.tf2?.due ?? ''} onChange={V.tfon?.due} aria-label="Due date" />
                        <select value={V.tf2?.owner ?? ''} onChange={V.tfon?.owner} aria-label="Assigned to">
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
                        </select>
                        <button onClick={V.addTask} className="text-[#FFFFFF]" style={css(`background: ${V.accent ?? ''}; border-color: ${V.accent ?? ''}`)}>
                          Add task
                        </button>
                      </div>
                      <div className="grid grid-cols-[24px_minmax(0,1.8fr)_100px_120px_90px_70px] gap-[10px] p-[9px_16px] text-[12px] font-medium text-[#5B616B] bg-[#F4F3EF]">
                        <span />
                        <span>
                          Task
                        </span>
                        <span>
                          Due
                        </span>
                        <span>
                          Assigned to
                        </span>
                        <span>
                          Priority
                        </span>
                        <span />
                      </div>
                      {(V.d?.tasks || []).map((_tk, _tk_i) => (
                        <React.Fragment key={_tk_i}>
                          <div className="grid grid-cols-[24px_minmax(0,1.8fr)_100px_120px_90px_70px] gap-[10px] items-center p-[10px_16px] border-t border-t-[#DEDBD2] text-[13px]">
                            <input type="checkbox" checked={!!(_tk?.done)} onChange={_tk?.toggle} aria-label="Done" />
                            <span style={css(`${_tk?.titleStyle ?? ''}`)}>
                              {_tk?.title}
                            </span>
                            <span style={css(`${_tk?.dueStyle ?? ''}`)}>
                              {_tk?.dueText}
                            </span>
                            <span>
                              {_tk?.owner}
                            </span>
                            <span>
                              <span className="text-[11px] font-semibold p-[2px_8px] rounded-[6px] whitespace-nowrap" style={css(`${_tk?.prTone ?? ''}`)}>
                                {_tk?.priority}
                              </span>
                            </span>
                            <button onClick={_tk?.remove} aria-label="Delete task" className="w-[30px] h-[30px] p-0 justify-center text-[#A8261B]">
                              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                <path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13" />
                              </svg>
                            </button>
                          </div>
                        </React.Fragment>
                      ))}
                      {V.d?.noTaskF ? (
                        <>
                          <div className="p-[20px_16px] text-[#5B616B] text-[13px] border-t border-t-[#DEDBD2]">
                            No tasks here.
                          </div>
                        </>
                      ) : null}
                    </div>
                  </>
                ) : null}
              </>
            ) : null}
          </main>
        </div>
        {V.call?.open ? (
          <>
            <div className="absolute inset-0 bg-[rgba(27,31,36,0.45)] flex items-center justify-center z-[25]">
              <div role="dialog" aria-label="Log call" className="w-[560px] bg-[#FFFFFF] rounded-[16px] p-[24px] flex flex-col gap-[12px]">
                <div className="flex justify-between items-center">
                  <h2 className="m-0 text-[20px] font-semibold">
                    {"Log call \u00b7 "}{V.d?.name}
                  </h2>
                  <button onClick={V.closeModal} aria-label="Close" className="w-[36px] p-0 justify-center">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M6 6l12 12M18 6L6 18" />
                    </svg>
                  </button>
                </div>
                <div className="grid grid-cols-[repeat(2,minmax(0,1fr))] gap-[12px]">
                  <div className="flex flex-col gap-[5px]">
                    <span className="text-[13px] text-[#5B616B]">
                      Spoke with
                    </span>
                    <div className="flex gap-[6px] flex-wrap">
                      {(V.callWho || []).map((_cw, _cw_i) => (
                        <React.Fragment key={_cw_i}>
                          <button onClick={_cw?.pick} className="h-[30px] rounded-[16px]" style={css(`${_cw?.style ?? ''}`)}>
                            {_cw?.name}
                          </button>
                        </React.Fragment>
                      ))}
                    </div>
                  </div>
                  <label>
                    Direction
                    <select value={V.call?.dir ?? ''} onChange={V.callOn?.dir}>
                      <option>
                        Outgoing
                      </option>
                      <option>
                        Incoming
                      </option>
                    </select>
                  </label>
                </div>
                <label>
                  Subject
                  <input value={V.call?.summary ?? ''} onChange={V.callOn?.summary} placeholder="e.g. Fleet renewal terms" />
                </label>
                <label>
                  Notes
                  <textarea rows="3" value={V.call?.notes ?? ''} onChange={V.callOn?.notes} />
                </label>
                <div className="grid grid-cols-[minmax(0,1fr)_160px] gap-[12px]">
                  <label>
                    Follow-up task (optional)
                    <input value={V.call?.follow ?? ''} onChange={V.callOn?.follow} placeholder="e.g. Send revised terms" />
                  </label>
                  <label>
                    Due
                    <input type="date" value={V.call?.followDue ?? ''} onChange={V.callOn?.followDue} />
                  </label>
                </div>
                {V.call?.err ? (
                  <>
                    <div className="text-[13px] text-[#A8261B]">
                      {V.call?.err}
                    </div>
                  </>
                ) : null}
                <div className="flex justify-end gap-[8px]">
                  <button onClick={V.closeModal}>
                    Cancel
                  </button>
                  <button onClick={V.saveCall} className="text-[#FFFFFF]" style={css(`background: ${V.accent ?? ''}; border-color: ${V.accent ?? ''}`)}>
                    Save call
                  </button>
                </div>
              </div>
            </div>
          </>
        ) : null}
        {V.mail?.open ? (
          <>
            <div className="absolute inset-0 bg-[rgba(27,31,36,0.45)] flex items-center justify-center z-[25]">
              <div role="dialog" aria-label="Email" className="w-[640px] bg-[#FFFFFF] rounded-[16px] p-[24px] flex flex-col gap-[12px]">
                <div className="flex justify-between items-center">
                  <h2 className="m-0 text-[20px] font-semibold">
                    {"Email \u00b7 "}{V.d?.name}
                  </h2>
                  <button onClick={V.closeModal} aria-label="Close" className="w-[36px] p-0 justify-center">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M6 6l12 12M18 6L6 18" />
                    </svg>
                  </button>
                </div>
                <div className="flex gap-[6px] flex-wrap items-center">
                  <span className="text-[13px] text-[#5B616B]">
                    Template
                  </span>
                  {(V.tpls || []).map((_tp, _tp_i) => (
                    <React.Fragment key={_tp_i}>
                      <button onClick={_tp?.pick} className="h-[30px] rounded-[16px]" style={css(`${_tp?.style ?? ''}`)}>
                        {_tp?.label}
                      </button>
                    </React.Fragment>
                  ))}
                </div>
                <label>
                  To
                  <input value={V.mail?.to ?? ''} onChange={V.mailOn?.to} />
                </label>
                <label>
                  Subject
                  <input value={V.mail?.subject ?? ''} onChange={V.mailOn?.subject} />
                </label>
                <label>
                  Message
                  <textarea rows="8" value={V.mail?.body ?? ''} onChange={V.mailOn?.body} />
                </label>
                <div className="flex justify-end gap-[8px]">
                  <button onClick={V.closeModal}>
                    Cancel
                  </button>
                  <button onClick={V.sendMail} className="text-[#FFFFFF]" style={css(`background: ${V.accent ?? ''}; border-color: ${V.accent ?? ''}`)}>
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M21 3L10 14M21 3l-7 18-4-7-7-4z" />
                    </svg>
                    Send and log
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
