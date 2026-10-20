import React from 'react';
import { DCLogic, A, css } from '../lib/dc.jsx';
import Sidebar from '../components/Sidebar.jsx';
import Topbar from '../components/Topbar.jsx';
import Toast from '../components/Toast.jsx';

// Generated from the BrokerDesk design mockup (Onboarding.dc.html). Logic below is the screen's state and actions;
// view() is the markup. Replace the in-memory sample data with API calls when wiring a backend.
export default class Onboarding extends DCLogic {
  static screenKey = 'onboarding';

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
    this.state = { toast: '', step: 1, maxStep: 1, errs: {}, status: 'draft',
      f: { name: 'Vision Hospitals', reg: '108774201', tin: '107445219', form: 'Ltd', industry: 'Healthcare', segment: 'Corporate', province: 'Kigali City', district: 'Gasabo', sector: 'Kimironko', cell: 'Bibare', village: '', street: 'KG 11 Ave, No. 24', phone: '+250 788 555 909', email: 'admin@visionhospitals.example', web: '', cname: 'Dr. Alice Ingabire', ctitle: 'Administrator', cphone: '', cemail: '' },
      owners: [{ name: 'Vision Health Holdings Ltd', idno: 'RDB 105998310', nat: 'Rwandan', pct: 70, pep: false }],
      of: { name: '', idno: '', nat: 'Rwandan', pct: '', pep: false },
      docs: [{ label: 'Certificate of incorporation (RDB)', req: true, file: '', expiry: '' }, { label: 'TIN certificate (RRA)', req: true, file: '', expiry: '' }, { label: 'Proof of address', req: true, file: '', expiry: '' }, { label: 'ID of beneficial owners', req: true, file: '', expiry: '' }, { label: 'Board resolution', req: false, file: '', expiry: '' }] };
  }
  districtsMap() { return { 'Kigali City': ['Gasabo', 'Kicukiro', 'Nyarugenge'], 'Northern': ['Burera', 'Gakenke', 'Gicumbi', 'Musanze', 'Rulindo'], 'Southern': ['Gisagara', 'Huye', 'Kamonyi', 'Muhanga', 'Nyamagabe', 'Nyanza', 'Nyaruguru', 'Ruhango'], 'Eastern': ['Bugesera', 'Gatsibo', 'Kayonza', 'Kirehe', 'Ngoma', 'Nyagatare', 'Rwamagana'], 'Western': ['Karongi', 'Ngororero', 'Nyabihu', 'Nyamasheke', 'Rubavu', 'Rusizi', 'Rutsiro'] }; }
  validate1() { const f = this.state.f, e = {};
    ['name', 'reg', 'tin', 'sector', 'phone', 'email', 'cname', 'cphone'].forEach(k => { if (!String(f[k] || '').trim()) e[k] = 'Required'; });
    if (f.tin && !/^\d{9}$/.test(String(f.tin).replace(/\s/g, ''))) e.tin = 'TIN must be 9 digits';
    const ph = /^\+?250\s?7\d{2}\s?\d{3}\s?\d{3}$/;
    if (f.phone && !ph.test(f.phone.trim())) e.phone = 'Use a Rwandan number, e.g. +250 788 123 456';
    if (f.cphone && !ph.test(f.cphone.trim())) e.cphone = 'Use a Rwandan number, e.g. +250 788 123 456';
    if (f.email && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(f.email)) e.email = 'Enter a valid email';
    if (f.cemail && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(f.cemail)) e.cemail = 'Enter a valid email';
    return e; }
  renderVals() {
    const s = this.state, accent = this.props.accent ?? '#1F5F8B', DM = this.districtsMap();
    const labels = ['Company details', 'Beneficial owners', 'Documents', 'Review and submit'];
    const steps = labels.map((l, i) => ({ n: i + 1, label: l, disabled: i + 1 > s.maxStep || s.status !== 'draft',
      style: i + 1 === s.step ? 'background:' + accent + ';color:#FFFFFF;border-color:' + accent : i + 1 <= s.maxStep ? 'background:#E4F2E8;color:#1E6B3A;border-color:#E4F2E8' : '', go: () => this.setState({ step: i + 1 }) }));
    const on = {}, fs = {}, e = {};
    ['name', 'reg', 'tin', 'form', 'industry', 'segment', 'province', 'district', 'sector', 'cell', 'village', 'street', 'phone', 'email', 'web', 'cname', 'ctitle', 'cphone', 'cemail'].forEach(k => { on[k] = ev => { const f = Object.assign({}, this.state.f); f[k] = this.val(ev); if (k === 'province') f.district = DM[f.province][0]; if (k === 'district') { Object.keys(DM).forEach(p => { if (DM[p].indexOf(f.district) >= 0) f.province = p; }); } const er = Object.assign({}, this.state.errs); delete er[k]; this.setState({ f: f, errs: er }); }; e[k] = s.errs[k] || ''; fs[k] = s.errs[k] ? 'border-color:#A8261B' : ''; });
    const oon = {}; ['name', 'idno', 'nat', 'pct', 'pep'].forEach(k => oon[k] = ev => this.setState({ of: Object.assign({}, this.state.of, { [k]: this.val(ev) }) }));
    const ownTotal = s.owners.reduce((a, o) => a + Number(o.pct || 0), 0), hasPep = s.owners.some(o => o.pep);
    const docs = s.docs.map((d, i) => Object.assign({}, d, { reqText: d.req ? 'Required' : 'Optional', file: d.file || 'Not uploaded', iconStyle: d.file ? 'color:#1E6B3A' : 'color:#C9C5BA', action: d.file ? 'Remove' : 'Upload',
      toggle: () => { this.setState({ docs: this.state.docs.map((x, j) => j === i ? Object.assign({}, x, { file: x.file ? '' : x.label.split(' (')[0].replace(/ /g, '_') + '.pdf' }) : x) }); if (!d.file) this.flash(d.label + ' uploaded and scanned'); },
      setExpiry: ev => this.setState({ docs: this.state.docs.map((x, j) => j === i ? Object.assign({}, x, { expiry: this.val(ev) }) : x) }) }));
    const reqDocs = s.docs.filter(d => d.req), reqDone = reqDocs.filter(d => d.file).length;
    const risk = hasPep ? { label: 'High', why: 'A beneficial owner is a PEP', style: 'background:#FBE9E7;color:#A8261B' } : s.owners.some(o => o.nat !== 'Rwandan') ? { label: 'Medium', why: 'Foreign beneficial owner', style: 'background:#FCF0DC;color:#8A4B08' } : { label: 'Low', why: 'Rwandan owners, no PEP', style: 'background:#E4F2E8;color:#1E6B3A' };
    const blockers = [];
    if (Object.keys(this.validate1()).length) blockers.push('Company details are incomplete');
    if (!s.owners.length) blockers.push('Add at least one beneficial owner');
    if (reqDone < reqDocs.length) blockers.push((reqDocs.length - reqDone) + ' required document(s) missing');
    const approval = s.status === 'approved' ? { title: 'KYC approved', sub: 'Approved by Aline Mukamana on 24 Sep 2026. Next review in ' + (risk.label === 'High' ? '12' : '36') + ' months.', style: 'background:#E4F2E8;color:#1E6B3A', done: true, canApprove: false }
      : s.status === 'pending' ? { title: 'Waiting for compliance approval', sub: 'Sent to the compliance officer\'s approvals inbox.', style: 'background:#FCF0DC;color:#8A4B08', done: false, canApprove: true }
      : { title: 'Not yet submitted', sub: 'Submitting sends this file to compliance for approval.', style: 'background:#ECEAE3;color:#5B616B', done: false, canApprove: false };
    const f = s.f;
    return {
      accent, toast: s.toast, steps, st: { s1: s.step === 1, s2: s.step === 2, s3: s.step === 3, s4: s.step === 4 },
      f: Object.assign({}, f, { nameShown: f.name || 'New client' }), on, fs, e, districts: DM[f.province] || [],
      addressLine: [f.street, f.village, f.cell, f.sector, f.district, f.province].filter(Boolean).join(', '),
      owners: s.owners.map((o, i) => Object.assign({}, o, { pepText: o.pep ? 'Yes' : 'No', pepStyle: o.pep ? 'color:#A8261B;font-weight:600' : '', remove: () => this.setState({ owners: this.state.owners.filter((x, j) => j !== i) }) })),
      noOwners: s.owners.length === 0, ownerCount: s.owners.length, ownTotal, of: s.of, oon, hasBlockers: blockers.length > 0 && s.status === 'draft',
      addOwner: () => { const o = s.of; if (!o.name.trim() || !Number(o.pct)) return this.flash('Add a name and ownership percentage'); if (ownTotal + Number(o.pct) > 100) return this.flash('Total ownership cannot exceed 100%');
        this.setState({ owners: s.owners.concat([{ name: o.name, idno: o.idno || '—', nat: o.nat, pct: Number(o.pct), pep: !!o.pep }]), of: { name: '', idno: '', nat: 'Rwandan', pct: '', pep: false } }); },
      docs, docProgress: reqDone + ' of ' + reqDocs.length + ' required received',
      pepSummary: hasPep ? 'Includes a politically exposed person' : 'No politically exposed persons', risk, approval, blockers,
      isFirst: s.step === 1, notLast: s.step < 4, isLast: s.step === 4, cantSubmit: blockers.length > 0 || s.status !== 'draft',
      prev: () => this.setState({ step: Math.max(1, s.step - 1) }),
      next: () => { if (s.step === 1) { const er = this.validate1(); if (Object.keys(er).length) { this.setState({ errs: er }); return this.flash('Please fix the ' + Object.keys(er).length + ' highlighted field(s)'); } }
        if (s.step === 2 && !s.owners.length) return this.flash('Add at least one beneficial owner');
        const n = s.step + 1; this.setState({ step: n, maxStep: Math.max(s.maxStep, n) }); },
      submit: () => { this.setState({ status: 'pending' }); this.flash('Submitted for compliance approval'); },
      approve: () => { this.setState({ status: 'approved' }); this.flash('KYC approved. Policies can now be placed for this client.'); }
    };
  }

  view(V) {
    return (
      <>
      <div className="w-full h-screen flex font-sans text-[#1B1F24] bg-[#F4F3EF] overflow-hidden relative">
        <Sidebar active="onboarding" accent={V.accent} />
        <div className="grow flex flex-col min-w-0">
          <Topbar accent={V.accent} />
          <main className="grow p-[24px_28px] box-border flex flex-col gap-[18px] min-h-0 overflow-auto">
            <div className="flex flex-col gap-[4px]">
              <div className="text-[13px] text-[#5B616B]">
                Clients / New client onboarding
              </div>
              <h1 className="m-0 text-[26px] font-semibold">
                {"Onboarding and KYC \u00b7 "}{V.f?.nameShown}
              </h1>
              <div className="text-[14px] text-[#5B616B]">
                Complete all four steps. Policies can't be placed for this client until compliance approves.
              </div>
            </div>
            <div className="grid grid-cols-[repeat(4,minmax(0,1fr))] gap-[10px]">
              {(V.steps || []).map((_sp, _sp_i) => (
                <React.Fragment key={_sp_i}>
                  <button onClick={_sp?.go} disabled={!!(_sp?.disabled)} className="h-auto p-[12px_14px] flex-col items-start gap-[2px] rounded-[10px]" style={css(`${_sp?.style ?? ''}`)}>
                    <span className="text-[12px] font-medium opacity-[0.8]">
                      {"Step "}{_sp?.n}
                    </span>
                    <span className="text-[15px] font-semibold">
                      {_sp?.label}
                    </span>
                  </button>
                </React.Fragment>
              ))}
            </div>
            <div className="bg-[#FFFFFF] border border-[#DEDBD2] rounded-[12px] p-[22px] flex flex-col gap-[14px]">
              {V.st?.s1 ? (
                <>
                  <h2 className="m-0 text-[18px] font-semibold">
                    Company details
                  </h2>
                  <div className="text-[12px] font-semibold tracking-[0.04em] uppercase text-[#5B616B] mt-[4px]">
                    Identity
                  </div>
                  <div className="grid grid-cols-[repeat(3,minmax(0,1fr))] gap-y-[14px] gap-x-[18px]">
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
                        {"RDB registration number "}
                        <span className="text-[#A8261B]">
                          *
                        </span>
                      </span>
                      <input type="text" value={V.f?.reg ?? ''} onChange={V.on?.reg} placeholder="e.g. 108765432" style={css(`${V.fs?.reg ?? ''}`)} />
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
                        Legal form
                      </span>
                      <select value={V.f?.form ?? ''} onChange={V.on?.form} style={css(`${V.fs?.form ?? ''}`)}>
                        <option>
                          Ltd
                        </option>
                        <option>
                          PLC
                        </option>
                        <option>
                          Cooperative
                        </option>
                        <option>
                          NGO
                        </option>
                        <option>
                          Sole proprietor
                        </option>
                        <option>
                          Public institution
                        </option>
                      </select>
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
                    <label>
                      <span>
                        Segment
                      </span>
                      <select value={V.f?.segment ?? ''} onChange={V.on?.segment} style={css(`${V.fs?.segment ?? ''}`)}>
                        <option>
                          Corporate
                        </option>
                        <option>
                          SME
                        </option>
                        <option>
                          Institution
                        </option>
                      </select>
                    </label>
                  </div>
                  <div className="text-[12px] font-semibold tracking-[0.04em] uppercase text-[#5B616B] mt-[4px]">
                    Registered address
                  </div>
                  <div className="grid grid-cols-[repeat(3,minmax(0,1fr))] gap-y-[14px] gap-x-[18px]">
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
                      <select value={V.f?.district ?? ''} onChange={V.on?.district} style={css(`${V.fs?.district ?? ''}`)}>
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
                      <input type="text" value={V.f?.sector ?? ''} onChange={V.on?.sector} placeholder="e.g. Kimironko" style={css(`${V.fs?.sector ?? ''}`)} />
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
                      <input type="text" value={V.f?.cell ?? ''} onChange={V.on?.cell} placeholder="e.g. Bibare" style={css(`${V.fs?.cell ?? ''}`)} />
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
                      <input type="text" value={V.f?.village ?? ''} onChange={V.on?.village} placeholder="e.g. Imena" style={css(`${V.fs?.village ?? ''}`)} />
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
                      <input type="text" value={V.f?.street ?? ''} onChange={V.on?.street} placeholder="e.g. KG 11 Ave, No. 24" style={css(`${V.fs?.street ?? ''}`)} />
                      {V.e?.street ? (
                        <>
                          <span className="text-[12px] text-[#A8261B]">
                            {V.e?.street}
                          </span>
                        </>
                      ) : null}
                    </label>
                  </div>
                  <div className="text-[12px] font-semibold tracking-[0.04em] uppercase text-[#5B616B] mt-[4px]">
                    Company contact
                  </div>
                  <div className="grid grid-cols-[repeat(3,minmax(0,1fr))] gap-y-[14px] gap-x-[18px]">
                    <label>
                      <span>
                        {"Company phone "}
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
                        {"Company email "}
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
                        Website
                      </span>
                      <input type="text" value={V.f?.web ?? ''} onChange={V.on?.web} placeholder="" style={css(`${V.fs?.web ?? ''}`)} />
                      {V.e?.web ? (
                        <>
                          <span className="text-[12px] text-[#A8261B]">
                            {V.e?.web}
                          </span>
                        </>
                      ) : null}
                    </label>
                  </div>
                  <div className="text-[12px] font-semibold tracking-[0.04em] uppercase text-[#5B616B] mt-[4px]">
                    Contact person
                  </div>
                  <div className="grid grid-cols-[repeat(4,minmax(0,1fr))] gap-y-[14px] gap-x-[18px]">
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
                </>
              ) : null}
              {V.st?.s2 ? (
                <>
                  <div className="flex justify-between items-center">
                    <div>
                      <h2 className="m-0 text-[18px] font-semibold">
                        Beneficial owners
                      </h2>
                      <div className="text-[13px] text-[#5B616B]">
                        List everyone who owns or controls 25% or more.
                      </div>
                    </div>
                    <span className="text-[14px] font-medium">
                      {"Total declared: "}{V.ownTotal}{"%"}
                    </span>
                  </div>
                  <div className="border border-[#DEDBD2] rounded-[10px] overflow-hidden">
                    <div className="grid grid-cols-[minmax(0,1.4fr)_170px_110px_100px_70px_50px] gap-[12px] p-[10px_16px] text-[12px] font-medium text-[#5B616B] bg-[#F4F3EF]">
                      <span>
                        Name
                      </span>
                      <span>
                        National ID or passport
                      </span>
                      <span>
                        Nationality
                      </span>
                      <span>
                        Ownership
                      </span>
                      <span>
                        PEP
                      </span>
                      <span />
                    </div>
                    {(V.owners || []).map((_ow, _ow_i) => (
                      <React.Fragment key={_ow_i}>
                        <div className="grid grid-cols-[minmax(0,1.4fr)_170px_110px_100px_70px_50px] gap-[12px] items-center p-[10px_16px] border-t border-t-[#DEDBD2] text-[14px]">
                          <span className="font-medium">
                            {_ow?.name}
                          </span>
                          <span className="font-mono text-[12px]">
                            {_ow?.idno}
                          </span>
                          <span>
                            {_ow?.nat}
                          </span>
                          <span>
                            {_ow?.pct}{"%"}
                          </span>
                          <span style={css(`${_ow?.pepStyle ?? ''}`)}>
                            {_ow?.pepText}
                          </span>
                          <button onClick={_ow?.remove} aria-label={`Remove ${_ow?.name ?? ''}`} className="w-[34px] p-0 justify-center text-[#A8261B]">
                            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                              <path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13" />
                            </svg>
                          </button>
                        </div>
                      </React.Fragment>
                    ))}
                    {V.noOwners ? (
                      <>
                        <div className="p-[18px_16px] text-[#5B616B] border-t border-t-[#DEDBD2] text-[14px]">
                          No owners added yet.
                        </div>
                      </>
                    ) : null}
                    <div className="grid grid-cols-[minmax(0,1.4fr)_170px_130px_110px_90px_auto] gap-[10px] items-end p-[12px_16px] border-t border-t-[#DEDBD2] bg-[#F4F3EF]">
                      <label>
                        Full name
                        <input value={V.of?.name ?? ''} onChange={V.oon?.name} />
                      </label>
                      <label>
                        National ID or passport
                        <input value={V.of?.idno ?? ''} onChange={V.oon?.idno} placeholder="16-digit ID" />
                      </label>
                      <label>
                        Nationality
                        <select value={V.of?.nat ?? ''} onChange={V.oon?.nat}>
                          <option>
                            Rwandan
                          </option>
                          <option>
                            Kenyan
                          </option>
                          <option>
                            Ugandan
                          </option>
                          <option>
                            Tanzanian
                          </option>
                          <option>
                            Other
                          </option>
                        </select>
                      </label>
                      <label>
                        Ownership %
                        <input type="number" value={V.of?.pct ?? ''} onChange={V.oon?.pct} />
                      </label>
                      <label className="flex-row items-center gap-[6px] h-[38px]">
                        PEP
                        <input type="checkbox" checked={!!(V.of?.pep)} onChange={V.oon?.pep} />
                      </label>
                      <button onClick={V.addOwner}>
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                          <path d="M12 5v14M5 12h14" />
                        </svg>
                        Add owner
                      </button>
                    </div>
                  </div>
                  <div className="text-[12px] text-[#5B616B]">
                    PEP: politically exposed person. Any PEP raises the client's risk to High and needs senior approval.
                  </div>
                </>
              ) : null}
              {V.st?.s3 ? (
                <>
                  <div className="flex justify-between items-center">
                    <div>
                      <h2 className="m-0 text-[18px] font-semibold">
                        KYC documents
                      </h2>
                      <div className="text-[13px] text-[#5B616B]">
                        {"Required for a "}{V.f?.segment}{" client."}
                      </div>
                    </div>
                    <span className="text-[14px] font-medium">
                      {V.docProgress}
                    </span>
                  </div>
                  <div className="border border-[#DEDBD2] rounded-[10px] overflow-hidden">
                    <div className="grid grid-cols-[minmax(0,1.4fr)_110px_minmax(0,1fr)_150px_130px] gap-[12px] p-[10px_16px] text-[12px] font-medium text-[#5B616B] bg-[#F4F3EF]">
                      <span>
                        Document
                      </span>
                      <span>
                        Required
                      </span>
                      <span>
                        File
                      </span>
                      <span>
                        Expires
                      </span>
                      <span />
                    </div>
                    {(V.docs || []).map((_dc, _dc_i) => (
                      <React.Fragment key={_dc_i}>
                        <div className="grid grid-cols-[minmax(0,1.4fr)_110px_minmax(0,1fr)_150px_130px] gap-[12px] items-center p-[10px_16px] border-t border-t-[#DEDBD2] text-[14px]">
                          <span className="flex gap-[8px] items-center">
                            <span style={css(`${_dc?.iconStyle ?? ''}`)}>
                              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                <circle cx="12" cy="12" r="9" />
                                <path d="M8 12l3 3 5-6" />
                              </svg>
                            </span>
                            {_dc?.label}
                          </span>
                          <span>
                            {_dc?.reqText}
                          </span>
                          <span className="text-[#5B616B] text-[13px]">
                            {_dc?.file}
                          </span>
                          <input type="date" value={_dc?.expiry ?? ''} onChange={_dc?.setExpiry} aria-label={`Expiry date for ${_dc?.label ?? ''}`} className="h-[34px]" />
                          <button onClick={_dc?.toggle} className="h-[34px]">
                            {_dc?.action}
                          </button>
                        </div>
                      </React.Fragment>
                    ))}
                  </div>
                </>
              ) : null}
              {V.st?.s4 ? (
                <>
                  <h2 className="m-0 text-[18px] font-semibold">
                    Review and submit
                  </h2>
                  <div className="grid grid-cols-[repeat(4,minmax(0,1fr))] gap-[14px]">
                    <div className="bg-[#F4F3EF] rounded-[10px] p-[14px]">
                      <div className="text-[12px] text-[#5B616B]">
                        Client
                      </div>
                      <div className="text-[15px] font-semibold">
                        {V.f?.name}{" "}{V.f?.form}
                      </div>
                      <div className="text-[13px] text-[#5B616B]">
                        {"RDB "}{V.f?.reg}{" \u00b7 TIN "}{V.f?.tin}
                      </div>
                    </div>
                    <div className="bg-[#F4F3EF] rounded-[10px] p-[14px]">
                      <div className="text-[12px] text-[#5B616B]">
                        Address and contact
                      </div>
                      <div className="text-[13px]">
                        {V.addressLine}
                      </div>
                      <div className="text-[13px] text-[#5B616B]">
                        {V.f?.cname}{" \u00b7 "}{V.f?.cphone}
                      </div>
                    </div>
                    <div className="bg-[#F4F3EF] rounded-[10px] p-[14px]">
                      <div className="text-[12px] text-[#5B616B]">
                        Beneficial owners
                      </div>
                      <div className="text-[15px] font-semibold">
                        {V.ownerCount}{" declared \u00b7 "}{V.ownTotal}{"%"}
                      </div>
                      <div className="text-[13px] text-[#5B616B]">
                        {V.pepSummary}
                      </div>
                    </div>
                    <div className="rounded-[10px] p-[14px]" style={css(`${V.risk?.style ?? ''}`)}>
                      <div className="text-[12px]">
                        Risk category
                      </div>
                      <div className="text-[15px] font-semibold">
                        {V.risk?.label}
                      </div>
                      <div className="text-[13px]">
                        {V.risk?.why}
                      </div>
                    </div>
                  </div>
                  <div className="flex gap-[12px] items-center p-[14px] rounded-[10px]" style={css(`${V.approval?.style ?? ''}`)}>
                    <span>
                      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z" />
                        <path d="M9 12l2 2 4-4" />
                      </svg>
                    </span>
                    <div className="grow">
                      <div className="text-[15px] font-semibold">
                        {V.approval?.title}
                      </div>
                      <div className="text-[13px]">
                        {V.approval?.sub}
                      </div>
                    </div>
                    {V.approval?.canApprove ? (
                      <>
                        <button onClick={V.approve}>
                          Approve as compliance officer (demo)
                        </button>
                      </>
                    ) : null}
                    {V.approval?.done ? (
                      <>
                        <A href="Client360.dc.html" className="text-[14px] font-medium">
                          Open Client 360
                        </A>
                      </>
                    ) : null}
                  </div>
                  {V.hasBlockers ? (
                    <>
                      <div className="flex flex-col gap-[4px]">
                        {(V.blockers || []).map((_bl, _bl_i) => (
                          <React.Fragment key={_bl_i}>
                            <div className="text-[13px] text-[#A8261B] flex gap-[6px] items-center">
                              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                <path d="M6 6l12 12M18 6L6 18" />
                              </svg>
                              {_bl}
                            </div>
                          </React.Fragment>
                        ))}
                      </div>
                    </>
                  ) : null}
                </>
              ) : null}
              <div className="flex justify-between border-t border-t-[#DEDBD2] pt-[16px]">
                <button onClick={V.prev} disabled={!!(V.isFirst)}>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M15 6l-6 6 6 6" />
                  </svg>
                  Back
                </button>
                {V.notLast ? (
                  <>
                    <button onClick={V.next} className="text-[#FFFFFF]" style={css(`background: ${V.accent ?? ''}; border-color: ${V.accent ?? ''}`)}>
                      {"Save and continue "}
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M9 6l6 6-6 6" />
                      </svg>
                    </button>
                  </>
                ) : null}
                {V.isLast ? (
                  <>
                    <button onClick={V.submit} disabled={!!(V.cantSubmit)} className="text-[#FFFFFF]" style={css(`background: ${V.accent ?? ''}; border-color: ${V.accent ?? ''}`)}>
                      Submit for compliance approval
                    </button>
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
