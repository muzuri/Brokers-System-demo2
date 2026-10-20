import React from 'react';
import { DCLogic, A, css } from '../lib/dc.jsx';
import Sidebar from '../components/Sidebar.jsx';
import Topbar from '../components/Topbar.jsx';
import Toast from '../components/Toast.jsx';

// Generated from the BrokerDesk design mockup (Tender.dc.html). Logic below is the screen's state and actions;
// view() is the markup. Replace the in-memory sample data with API calls when wiring a backend.
export default class Tenders extends DCLogic {
  static screenKey = 'tenders';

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
    const R = (id, section, text, mandatory, owner, due, p, c) => ({ id, section, text, mandatory, owner, due, preparedBy: p || '', checkedBy: c || '' });
    const A = (b1, b2, b3) => [{ label: 'Pricing approval', who: 'Aline Mukamana', by: b1 || '' }, { label: 'Technical approval', who: 'Jean Bosco Niyonzima', by: b2 || '' }, { label: 'Final sign-off', who: 'Aline Mukamana', by: b3 || '' }];
    const T = o => Object.assign({ clarifications: [], docs: [], notes: '', years: 3, noBidReason: '', outcome: '', clarify: '', rate: 10 }, o);
    this.state = { view: 'list', selId: null, tab: 'reqs', q: '', filter: 'Active', toast: '', actingAs: 'Kevin Rumanyika', er: {}, noBidOpen: false, noBidReason: '', newQ: '', drafts: {}, docType: 'Buyer specification', nextId: 17, assignOpen: false,
      rf: { section: 'Technical', text: '', owner: 'Kevin Rumanyika', mandatory: true },
      tenders: [
        T({ id: 14, title: 'Group medical and life cover', buyer: 'Kigali Water Utility', portalRef: 'UMUCYO-2026-0381', source: 'Rwanda e-procurement (Umucyo)', lines: ['Group medical', 'Group life'], premium: 640e6, rate: 10, deadline: '2026-10-09', clarify: '2026-09-30', owner: 'Kevin Rumanyika', bid: 'bid', status: 'working',
          next: { text: 'Obtain management approval', sub: 'Draft bid needs internal approval before submission', due: '2026-10-05' }, notes: '1,150 employees across 4 sites. Evaluation: 60% price, 40% service.',
          reqs: [R(1, 'Eligibility', 'Broker licence from the National Bank of Rwanda', true, 'Diane Ingabire', '28 Sep', 'Diane Ingabire', 'Kevin Rumanyika'), R(2, 'Eligibility', 'RRA tax clearance certificate', true, 'Diane Ingabire', '28 Sep', 'Diane Ingabire', 'Kevin Rumanyika'),
            R(3, 'Eligibility', 'RSSB clearance certificate', true, 'Diane Ingabire', '28 Sep', 'Diane Ingabire', 'Jean Bosco Niyonzima'), R(4, 'Technical', 'Coverage comparison for 3 insurer options', true, 'Kevin Rumanyika', '2 Oct', 'Kevin Rumanyika', 'Jean Bosco Niyonzima'),
            R(5, 'Technical', 'Claims handling service description', true, 'Jean Bosco Niyonzima', '2 Oct', 'Jean Bosco Niyonzima', 'Kevin Rumanyika'), R(6, 'Commercial', 'Premium schedule per employee band', true, 'Kevin Rumanyika', '5 Oct'), R(7, 'Commercial', 'Broker fee and commission disclosure', true, 'Kevin Rumanyika', '5 Oct')],
          approvals: A(), clarifications: [{ q: 'Are dependants of employees included in scope?', a: 'Yes, spouses and children under 25.', status: 'Answered' }, { q: 'Can the insurer be changed mid-contract?', a: '', status: 'Awaiting answer' }],
          docs: [{ name: 'Tender_notice_UMUCYO-2026-0381.pdf', type: 'Tender notice', by: 'Kevin Rumanyika', date: '8 Sep', v: 1 }, { name: 'Technical_specifications.pdf', type: 'Buyer specification', by: 'Kevin Rumanyika', date: '8 Sep', v: 2 }, { name: 'Sanlam_quote_group_medical.pdf', type: 'Insurer quote', by: 'Jean Bosco Niyonzima', date: '21 Sep', v: 1 }] }),
        T({ id: 16, title: 'Motor fleet cover', buyer: 'Gasabo District', portalRef: 'UMUCYO-2026-0402', source: 'Rwanda e-procurement (Umucyo)', lines: ['Motor fleet'], premium: 310e6, rate: 12.5, deadline: '2026-10-30', clarify: '2026-10-15', owner: 'Marie Uwase', bid: 'pending', status: 'working',
          next: { text: 'Make the bid decision', sub: 'Review fleet list and insurer appetite', due: '2026-09-24' }, reqs: [R(1, 'Eligibility', 'RDB company certificate', true, 'Diane Ingabire', '10 Oct'), R(2, 'Technical', 'Fleet risk management approach', true, 'Marie Uwase', '20 Oct'), R(3, 'Commercial', 'Premium and fee proposal', true, 'Marie Uwase', '25 Oct')], approvals: A(),
          docs: [{ name: 'Bid_notice_Gasabo.pdf', type: 'Tender notice', by: 'Marie Uwase', date: '22 Sep', v: 1 }] }),
        T({ id: 15, title: 'Property and engineering insurance', buyer: 'National Health Fund', portalRef: 'UMUCYO-2026-0397', source: 'Rwanda e-procurement (Umucyo)', lines: ['Property', 'Engineering'], premium: 220e6, rate: 15, deadline: '2026-09-24', clarify: '2026-09-15', owner: 'Jean Bosco Niyonzima', bid: 'bid', status: 'working',
          next: { text: 'Submit final bid by 12:00 today', sub: 'All items checked; final sign-off pending', due: '2026-09-24' }, reqs: [R(1, 'Eligibility', 'Broker licence', true, 'Diane Ingabire', '15 Sep', 'Diane Ingabire', 'Jean Bosco Niyonzima'), R(2, 'Technical', 'Asset schedule review', true, 'Jean Bosco Niyonzima', '20 Sep', 'Jean Bosco Niyonzima', 'Kevin Rumanyika'), R(3, 'Commercial', 'Price schedule', true, 'Jean Bosco Niyonzima', '22 Sep', 'Jean Bosco Niyonzima', 'Kevin Rumanyika')], approvals: A('Aline Mukamana', 'Jean Bosco Niyonzima', '') }),
        T({ id: 11, title: 'Fleet and cargo insurance', buyer: 'Ruliba Transport Ltd', portalRef: 'Invitation', source: 'Direct invitation', lines: ['Motor fleet', 'Goods in transit'], premium: 185e6, rate: 12, deadline: '2026-09-15', owner: 'Kevin Rumanyika', bid: 'bid', status: 'submitted', next: { text: 'Await outcome', sub: 'Buyer announces on 30 Sep', due: '2026-09-30' },
          reqs: [R(1, 'Eligibility', 'Broker licence', true, 'Diane Ingabire', '1 Sep', 'Diane Ingabire', 'Kevin Rumanyika'), R(2, 'Technical', 'Fleet risk review', true, 'Kevin Rumanyika', '8 Sep', 'Kevin Rumanyika', 'Jean Bosco Niyonzima')], approvals: A('Aline Mukamana', 'Jean Bosco Niyonzima', 'Aline Mukamana'),
          docs: [{ name: 'Submission_Ruliba_final.pdf', type: 'Final submission', by: 'Kevin Rumanyika', date: '14 Sep', v: 3 }] }),
        T({ id: 9, title: 'Contractors all risks programme', buyer: 'Kigali Builders Ltd', portalRef: 'Invitation', source: 'Existing client', lines: ['Contractors all risk'], premium: 96e6, rate: 12, deadline: '2026-06-30', owner: 'Kevin Rumanyika', bid: 'bid', status: 'submitted', outcome: 'awarded', next: { text: 'Onboard and place cover', sub: '', due: '2026-07-15' }, reqs: [R(1, 'Technical', 'Site list and values', true, 'Kevin Rumanyika', '20 Jun', 'Kevin Rumanyika', 'Jean Bosco Niyonzima')], approvals: A('Aline Mukamana', 'Jean Bosco Niyonzima', 'Aline Mukamana') }),
        T({ id: 7, title: 'Hospital liability cover', buyer: 'Huye Referral Hospital', portalRef: 'UMUCYO-2026-0120', source: 'Rwanda e-procurement (Umucyo)', lines: ['Medical malpractice'], premium: 420e6, rate: 10, deadline: '2026-05-12', owner: 'Marie Uwase', bid: 'bid', status: 'submitted', outcome: 'lost', next: { text: 'Ask buyer for feedback', sub: '', due: '2026-06-01' }, reqs: [R(1, 'Technical', 'Malpractice claims history', true, 'Marie Uwase', '1 May', 'Marie Uwase', 'Kevin Rumanyika')], approvals: A('Aline Mukamana', 'Jean Bosco Niyonzima', 'Aline Mukamana') }),
        T({ id: 5, title: 'School accident insurance', buyer: 'Nyagatare District', portalRef: 'UMUCYO-2026-0044', source: 'Rwanda e-procurement (Umucyo)', lines: ['Group accident'], premium: 38e6, rate: 10, deadline: '2026-04-20', owner: 'Jean Bosco Niyonzima', bid: 'no_bid', status: 'working', noBidReason: 'Commission too small for the effort', next: { text: '—', sub: '', due: '2026-04-20' }, reqs: [], approvals: A() })
      ] };
  }
  stage(t) { if (t.bid === 'no_bid') return 'No bid'; if (t.bid === 'pending') return 'Bid decision'; if (t.outcome === 'awarded') return 'Won'; if (t.outcome === 'lost') return 'Lost'; if (t.status === 'submitted') return 'Submitted'; const m = t.reqs.filter(r => r.mandatory); return m.length && m.every(r => r.checkedBy) ? 'Review' : 'Preparing'; }
  blank() { return { buyer: '', title: '', source: 'Rwanda e-procurement (Umucyo)', portalRef: '', premium: '', rate: '10', owner: 'Kevin Rumanyika', clarify: '', deadline: '', lines: [], notes: '' }; }
  template(lines) { const R = (id, section, text, owner) => ({ id, section, text, mandatory: true, owner, due: 'TBC', preparedBy: '', checkedBy: '' });
    const out = [R(1, 'Eligibility', 'Broker licence from the National Bank of Rwanda', 'Diane Ingabire'), R(2, 'Eligibility', 'RRA tax clearance certificate', 'Diane Ingabire'), R(3, 'Eligibility', 'RSSB clearance certificate', 'Diane Ingabire')];
    lines.forEach((l, i) => out.push(R(4 + i * 2, 'Technical', 'Coverage proposal: ' + l, 'Kevin Rumanyika'), R(5 + i * 2, 'Commercial', 'Premium schedule: ' + l, 'Kevin Rumanyika')));
    out.push(R(99, 'Commercial', 'Broker fee and commission disclosure', 'Kevin Rumanyika')); return out; }
  upd(fn, msg) { this.setState({ tenders: this.state.tenders.map(t => { if (t.id !== this.state.selId) return t; const x = JSON.parse(JSON.stringify(t)); fn(x); return x; }) }); if (msg) this.flash(msg); }
  renderVals() {
    const s = this.state, accent = this.props.accent ?? '#1F5F8B', me = s.actingAs;
    const tones = { 'Bid decision': 'amber', Preparing: 'blue', Review: 'blue', Submitted: 'grey', Won: 'green', Lost: 'red', 'No bid': 'grey' };
    const group = t => { const st = this.stage(t); return ['Bid decision', 'Preparing', 'Review'].indexOf(st) >= 0 ? 'Active' : st === 'Submitted' ? 'Submitted' : st === 'Won' ? 'Won' : 'Closed'; };
    const dueToday = t => group(t) === 'Active' && (this.dd(t.deadline) === 0 || this.dd(t.next.due) <= 0);
    const allReqs = t => t.reqs.length, doneReqs = t => t.reqs.filter(r => r.checkedBy).length;
    const deco = t => { const st = this.stage(t), dl = this.dd(t.deadline), active = group(t) === 'Active', nd = this.dd(t.next.due), tot = allReqs(t), dn = doneReqs(t);
      return Object.assign({}, t, { ref: 'TND-2026-0' + String(t.id).padStart(2, '0'), stage: st, tone: this.tone(tones[st]), premiumS: this.rwf(t.premium), commS: this.rwf(t.premium * t.rate / 100), linesText: t.lines.join(', '), deadlineS: this.fmtD(t.deadline),
        daysText: active ? (dl < 0 ? Math.abs(dl) + ' days overdue' : dl === 0 ? 'Due today' : dl + ' days left') : st === 'Submitted' ? 'Submitted' : 'Closed',
        daysStyle: active && dl <= 7 ? 'color:#A8261B;font-weight:600' : active && dl <= 14 ? 'color:#8A4B08;font-weight:600' : 'color:#5B616B',
        deadlineBox: active && dl <= 7 ? 'background:#FBE9E7;color:#A8261B' : active && dl <= 14 ? 'background:#FCF0DC;color:#8A4B08' : 'background:#ECEAE3;color:#1B1F24',
        nextText: t.next.text, nextDue: active || st === 'Submitted' ? (nd < 0 ? Math.abs(nd) + 'd overdue' : nd === 0 ? 'Today' : this.fmtS(t.next.due)) : '', nextStyle: active && nd <= 0 ? 'color:#A8261B;font-weight:600' : '',
        progText: tot ? dn + ' of ' + tot + ' complete' : 'No checklist', progBar: 'width:' + (tot ? Math.round(dn / tot * 100) : 0) + '%' }); };
    const q = s.q.trim().toLowerCase();
    const fdef = ['Due today', 'Active', 'Submitted', 'Won', 'Closed', 'All'];
    const inF = (t, f) => f === 'All' || (f === 'Due today' ? dueToday(t) : group(t) === f);
    const rows = s.tenders.filter(t => inF(t, s.filter) && (!q || (t.title + ' ' + t.buyer + ' ' + t.portalRef + ' TND-2026-0' + t.id).toLowerCase().includes(q))).sort((a, b) => a.deadline.localeCompare(b.deadline))
      .map(t => Object.assign(deco(t), { open: () => this.setState({ view: 'detail', selId: t.id, tab: 'reqs', noBidOpen: false, assignOpen: false }) }));
    const filters = fdef.map(f => ({ label: f, count: s.tenders.filter(t => inF(t, f)).length, style: f === s.filter ? (f === 'Due today' ? 'background:#A8261B;color:#FFFFFF;border-color:#A8261B' : this.pill(true, accent)) : (f === 'Due today' ? 'color:#A8261B;border-color:#F0C4BE' : ''), pick: () => this.setState({ filter: f }) }));
    const act = s.tenders.filter(t => group(t) === 'Active'), won = s.tenders.filter(t => this.stage(t) === 'Won').length, lostN = s.tenders.filter(t => this.stage(t) === 'Lost').length;
    const m = { active: act.length, activeValue: this.rwf(act.reduce((a, t) => a + t.premium, 0)), comm: this.rwf(act.reduce((a, t) => a + t.premium * t.rate / 100, 0)), today: s.tenders.filter(dueToday).length, todayPick: () => this.setState({ filter: 'Due today', view: 'list' }), soon: act.filter(t => this.dd(t.deadline) <= 14).length, rate: won + lostN ? Math.round(won / (won + lostN) * 100) + '%' : '—', rateSub: won + ' won, ' + lostN + ' lost' };
    const nf = s.nf || this.blank();
    const on = {}; Object.keys(this.blank()).forEach(k => { if (k !== 'lines') on[k] = e => { const f = Object.assign({}, this.state.nf || this.blank()); f[k] = this.val(e); const er = Object.assign({}, this.state.er); delete er[k]; this.setState({ nf: f, er: er }); }; });
    const lineChips = ['Group medical', 'Group life', 'Group accident', 'Property', 'Engineering', 'Public liability', 'Motor fleet', 'Goods in transit', 'Contractors all risk', 'Medical malpractice'].map(l => { const onL = nf.lines.indexOf(l) >= 0;
      return { label: l, style: this.pill(onL, accent), toggle: () => { const f = Object.assign({}, nf, { lines: onL ? nf.lines.filter(x => x !== l) : nf.lines.concat([l]) }); const er = Object.assign({}, this.state.er); delete er.lines; this.setState({ nf: f, er: er }); } }; });
    const er = {}, es = {}; ['buyer', 'title', 'premium', 'deadline', 'lines', 'portalRef', 'clarify', 'rate'].forEach(k => { er[k] = s.er[k] || ''; es[k] = s.er[k] ? 'border-color:#A8261B' : ''; });
    const raw = s.tenders.find(t => t.id === s.selId);
    let t = {}, steps = [], reqs = [], approvals = [], blockers = [], qa = [], docs = [], tabs = [], cl = {}, na = {}, miles = [];
    if (raw) { t = deco(raw);
      const mand = raw.reqs.filter(r => r.mandatory), reqsDone = mand.length > 0 && mand.every(r => r.checkedBy), working = raw.bid === 'bid' && raw.status === 'working';
      Object.assign(t, { bidPending: raw.bid === 'pending', isNoBid: raw.bid === 'no_bid', showWork: raw.bid !== 'no_bid', hasOutcomeBar: raw.status === 'submitted', awaitingOutcome: raw.status === 'submitted' && !raw.outcome, isWon: raw.outcome === 'awarded',
        outcomeTitle: raw.outcome === 'awarded' ? 'Awarded' : raw.outcome === 'lost' ? 'Not awarded' : 'Submitted, awaiting outcome', outcomeSub: raw.outcome === 'awarded' ? 'Next: onboard the client and place the cover.' : raw.outcome === 'lost' ? 'Loss recorded for win-rate reporting. Ask the buyer for feedback.' : 'Record the result when the buyer announces it.',
        outcomeStyle: raw.outcome === 'awarded' ? 'background:#E4F2E8;color:#1E6B3A' : raw.outcome === 'lost' ? 'background:#FBE9E7;color:#A8261B' : 'background:#E3EDF5;color:#174766', clarifyS: this.fmtD(raw.clarify),
        facts: [{ l: 'Buyer', v: raw.buyer }, { l: 'Source', v: raw.source }, { l: 'Portal reference', v: raw.portalRef || '—' }, { l: 'Lines of business', v: raw.lines.join(', ') }, { l: 'Estimated annual premium', v: this.rwfF(raw.premium) }, { l: 'Estimated commission (' + raw.rate + '%)', v: this.rwfF(raw.premium * raw.rate / 100) }, { l: 'Clarification deadline', v: this.fmtD(raw.clarify) }, { l: 'Submission deadline', v: this.fmtD(raw.deadline) }, { l: 'Scope and notes', v: raw.notes || '—' }] });
      const names = ['Identified', 'Bid decision', 'Preparing', 'Review', 'Submitted', 'Outcome'];
      const cur = raw.bid !== 'bid' ? 1 : raw.status === 'working' ? (reqsDone ? 3 : 2) : raw.outcome ? 6 : 4;
      steps = names.map((n, i) => ({ label: i === 5 && raw.outcome ? (raw.outcome === 'awarded' ? 'Won' : 'Lost') : i === 1 && raw.bid === 'no_bid' ? 'No bid' : n, style: i < cur ? 'background:#E4F2E8;color:#1E6B3A' : i === cur ? 'background:' + accent + ';color:#FFFFFF;font-weight:600' : 'background:#ECEAE3;color:#5B616B' }));
      reqs = raw.reqs.map((r, i) => Object.assign({}, r, { mLabel: r.mandatory ? 'Mandatory' : 'Optional', mTone: this.tone(r.mandatory ? 'blue' : 'grey'), prepared: !!r.preparedBy, notPrepared: !r.preparedBy, checked: !!r.checkedBy, notChecked: !r.checkedBy,
        cantCheck: !r.preparedBy || r.preparedBy === me || !working, checkHint: !r.preparedBy ? 'Prepare it first' : r.preparedBy === me ? 'You prepared this, so someone else must check it' : 'Check this item',
        prepare: () => this.upd(x => { x.reqs[i].preparedBy = me; }, 'Prepared by ' + me + '. A different person must check it.'), check: () => this.upd(x => { x.reqs[i].checkedBy = me; }, 'Checked by ' + me) }));
      const ap = raw.approvals;
      approvals = ap.map((a, i) => { const prevOk = i < 2 ? true : ap[0].by && ap[1].by; return { label: a.label, done: !!a.by, notDone: !a.by, blocked: !reqsDone || !prevOk || !working || me !== a.who,
        sub: a.by ? 'By ' + a.by : !reqsDone ? 'Waits for all mandatory items to be checked' : !prevOk ? 'Waits for pricing and technical approval' : 'Approver: ' + a.who + (me !== a.who ? ' (switch "Acting as")' : ''), approve: () => this.upd(x => { x.approvals[i].by = me; }, a.label + ' given by ' + me) }; });
      if (raw.bid !== 'bid') blockers.push('Bid decision not made');
      if (!mand.length) blockers.push('Add at least one mandatory requirement'); else if (!reqsDone) blockers.push(mand.filter(r => !r.checkedBy).length + ' mandatory item(s) not yet checked');
      ap.forEach(a => { if (!a.by) blockers.push(a.label + ' outstanding'); });
      const tot = raw.reqs.length, dn = raw.reqs.filter(r => r.checkedBy).length;
      cl = { text: dn + ' of ' + tot + ' complete', pct: tot ? Math.round(dn / tot * 100) : 0, bar: 'width:' + (tot ? Math.round(dn / tot * 100) : 0) + '%' };
      const nd = this.dd(raw.next.due);
      let nxt = raw.next;
      if (working) { if (!reqsDone) { const r1 = mand.find(r => !r.checkedBy); nxt = { text: r1.preparedBy ? 'Check: ' + r1.text : 'Prepare: ' + r1.text, sub: 'Owner ' + r1.owner, due: raw.next.due }; } else if (!ap[0].by || !ap[1].by) nxt = { text: 'Obtain management approval', sub: 'Draft bid needs internal approval before submission', due: raw.next.due }; else if (!ap[2].by) nxt = { text: 'Final sign-off', sub: 'Aline Mukamana signs off the bid', due: raw.next.due }; else nxt = { text: 'Submit the bid', sub: 'Everything is ready', due: raw.deadline }; }
      const nd2 = this.dd(nxt.due);
      na = { title: nxt.text, sub: nxt.sub, due: 'Due ' + this.fmtD(nxt.due) + (nd2 < 0 ? ' (' + Math.abs(nd2) + ' days overdue)' : nd2 === 0 ? ' (today)' : ' (' + nd2 + ' days left)'), box: nd2 <= 0 ? 'background:#FBE9E7;color:#A8261B' : 'background:#FCF0DC;color:#8A4B08' };
      const ml = [['Clarification questions', raw.clarify || raw.deadline, !!raw.clarify && this.dd(raw.clarify) < 0], ['Management approval', raw.next.due, ap[0].by && ap[1].by], ['Submit final bid', raw.deadline, raw.status === 'submitted'], ['Await outcome', this.addDays(raw.deadline, 21), !!raw.outcome]];
      let curSet = false;
      miles = ml.map(x => { let dot, stx; if (x[2]) { dot = 'background:#1E6B3A'; stx = 'Done'; } else if (!curSet) { dot = 'background:#eb6834'; stx = 'Pending'; curSet = true; } else { dot = 'background:#C9C5BA'; stx = ''; } return { name: x[0], dateS: this.fmtD(x[1]), dot: dot, statusText: stx }; });
      qa = raw.clarifications.map((c, i) => ({ q: c.q, a: c.a, status: c.status, tone: this.tone(c.a ? 'green' : 'amber'), answered: !!c.a, open: !c.a, draft: s.drafts[raw.id + ':' + i] || '',
        setDraft: e => { const d = Object.assign({}, this.state.drafts); d[raw.id + ':' + i] = this.val(e); this.setState({ drafts: d }); }, save: () => { const a = (s.drafts[raw.id + ':' + i] || '').trim(); if (!a) return; this.upd(x => { x.clarifications[i].a = a; x.clarifications[i].status = 'Answered'; }, 'Answer recorded'); } }));
      docs = raw.docs;
      tabs = [['reqs', 'Checklist · ' + raw.reqs.length], ['qa', 'Clarifications · ' + raw.clarifications.length], ['docs', 'Documents · ' + raw.docs.length], ['info', 'Details']].map(x => ({ label: x[1], style: this.tabSt(x[0] === s.tab, accent), pick: () => this.setState({ tab: x[0] }) })); }
    const tab = {}; ['reqs', 'qa', 'docs', 'info'].forEach(k => tab[k] = s.tab === k);
    const ron = {}; ['section', 'text', 'owner', 'mandatory'].forEach(k => ron[k] = e => this.setState({ rf: Object.assign({}, this.state.rf, { [k]: this.val(e) }) }));
    return {
      accent, toast: s.toast, v: { list: s.view === 'list', form: s.view === 'form', detail: s.view === 'detail' && !!raw },
      m, rows, none: rows.length === 0, filters, q: s.q, setQ: e => this.setState({ q: this.val(e) }),
      newTender: () => this.setState({ view: 'form', nf: this.blank(), er: {} }), toList: () => this.setState({ view: 'list' }), nf, on, lineChips, er, es,
      saveTender: () => { const e = {}; if (!nf.buyer.trim()) e.buyer = 'Required'; if (!nf.title.trim()) e.title = 'Required'; if (!Number(nf.premium)) e.premium = 'Required'; if (!nf.deadline) e.deadline = 'Required'; else if (nf.deadline <= '2026-09-24') e.deadline = 'Must be in the future'; if (!nf.lines.length) e.lines = 'Choose at least one';
        if (Object.keys(e).length) { this.setState({ er: e }); return this.flash('Please complete the highlighted fields'); }
        const id = s.nextId; const A = [{ label: 'Pricing approval', who: 'Aline Mukamana', by: '' }, { label: 'Technical approval', who: 'Jean Bosco Niyonzima', by: '' }, { label: 'Final sign-off', who: 'Aline Mukamana', by: '' }];
        const nt = { id: id, title: nf.title, buyer: nf.buyer, portalRef: nf.portalRef || '—', source: nf.source, lines: nf.lines, premium: Number(nf.premium), rate: Number(nf.rate) || 10, deadline: nf.deadline, clarify: nf.clarify, owner: nf.owner, notes: nf.notes, bid: 'pending', status: 'working', outcome: '', noBidReason: '', reqs: this.template(nf.lines), approvals: A, clarifications: [], docs: [], next: { text: 'Make the bid decision', sub: 'Within 2 days of registration', due: this.addDays('2026-09-24', 2) } };
        this.setState({ tenders: [nt].concat(s.tenders), nextId: id + 1, view: 'detail', selId: id, tab: 'reqs', filter: 'Active' }); this.flash('TND-2026-0' + id + ' registered. Make the bid decision next.'); },
      t, steps, reqs, approvals, blockers, hasBlockers: blockers.length > 0, submitLocked: blockers.length > 0 || !raw || raw.status !== 'working', locked: !raw || raw.status !== 'working' || raw.bid !== 'bid',
      cl, na, miles, qa, docs, tabs, tab, actingAs: me, setActing: e => this.setState({ actingAs: this.val(e) }),
      viewChecklist: () => this.setState({ tab: 'reqs' }), goDocs: () => this.setState({ tab: 'docs' }), assignOpen: s.assignOpen, toggleAssign: () => this.setState({ assignOpen: !s.assignOpen }),
      setOwner: e => this.upd(x => { x.owner = this.val(e); }, 'Tender assigned to ' + this.val(e)), exportChecklist: () => this.flash('Checklist exported (Excel) with owners and status'),
      rf: s.rf, ron, addReq: () => { const r = s.rf; if (!r.text.trim()) return this.flash('Describe the requirement'); this.upd(x => x.reqs.push({ id: Date.now(), section: r.section, text: r.text, mandatory: !!r.mandatory, owner: r.owner, due: 'TBC', preparedBy: '', checkedBy: '' }), 'Requirement added'); this.setState({ rf: Object.assign({}, r, { text: '' }) }); },
      newQ: s.newQ, setNewQ: e => this.setState({ newQ: this.val(e) }), addQ: () => { const qq = s.newQ.trim(); if (!qq) return; this.upd(x => x.clarifications.push({ q: qq, a: '', status: 'Awaiting answer' }), 'Question sent to the buyer'); this.setState({ newQ: '' }); },
      docType: s.docType, setDocType: e => this.setState({ docType: this.val(e) }),
      uploadDoc: () => this.upd(x => { const ex = x.docs.find(d => d.type === s.docType); if (ex) { ex.v += 1; ex.date = '24 Sep'; ex.by = me; } else x.docs.push({ name: s.docType.replace(/ /g, '_') + '.pdf', type: s.docType, by: me, date: '24 Sep', v: 1 }); }, s.docType + ' uploaded'),
      noBidOpen: s.noBidOpen, noBidReason: s.noBidReason, noBidInvalid: !s.noBidReason, setNoBidReason: e => this.setState({ noBidReason: this.val(e) }),
      bid: () => this.upd(x => { x.bid = 'bid'; x.next = { text: 'Prepare checklist items', sub: 'Owners have been notified', due: this.addDays('2026-09-24', 5) }; }, 'Bid decision recorded. Checklist owners have been notified.'), startNoBid: () => this.setState({ noBidOpen: true }),
      confirmNoBid: () => { this.upd(x => { x.bid = 'no_bid'; x.noBidReason = s.noBidReason; }, 'No-bid recorded'); this.setState({ noBidOpen: false, noBidReason: '' }); },
      reopen: () => this.upd(x => { x.bid = 'pending'; x.noBidReason = ''; }, 'Tender reopened'),
      submit: () => this.upd(x => { x.status = 'submitted'; x.next = { text: 'Await outcome', sub: '', due: this.addDays(x.deadline, 21) }; x.docs.push({ name: 'Submission_receipt.pdf', type: 'Final submission', by: me, date: '24 Sep', v: 1 }); }, 'Bid submitted. Receipt saved to documents.'),
      award: () => this.upd(x => { x.outcome = 'awarded'; }, 'Tender awarded'), lost: () => this.upd(x => { x.outcome = 'lost'; }, 'Loss recorded')
    };
  }
  addDays(d, n) { const p = d.split('-'); const x = new Date(Number(p[0]), Number(p[1]) - 1, Number(p[2]) + n); return x.getFullYear() + '-' + String(x.getMonth() + 1).padStart(2, '0') + '-' + String(x.getDate()).padStart(2, '0'); }

  view(V) {
    return (
      <>
      <div className="w-full h-screen flex font-sans text-[#1B1F24] bg-[#F4F3EF] overflow-hidden relative">
        <Sidebar active="tenders" accent={V.accent} />
        <div className="grow flex flex-col min-w-0">
          <Topbar accent={V.accent} />
          <main className="grow p-[24px_28px] box-border flex flex-col gap-[18px] min-h-0 overflow-auto">
            {V.v?.list ? (
              <>
                <div className="flex items-end justify-between">
                  <div className="flex flex-col gap-[4px]">
                    <h1 className="m-0 text-[26px] font-semibold">
                      Tenders
                    </h1>
                    <div className="text-[14px] text-[#5B616B]">
                      Public and private tenders from identification to outcome.
                    </div>
                  </div>
                  <button onClick={V.newTender} className="text-[#FFFFFF]" style={css(`background: ${V.accent ?? ''}; border-color: ${V.accent ?? ''}`)}>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M12 5v14M5 12h14" />
                    </svg>
                    Register tender
                  </button>
                </div>
                <div className="grid grid-cols-[repeat(5,minmax(0,1fr))] gap-[12px]">
                  <div className="p-[14px_16px] bg-[#FFFFFF] border border-[#DEDBD2] rounded-[12px] flex gap-[12px] min-w-0">
                    <span className="w-[36px] h-[36px] shrink-0 rounded-[10px] bg-[#E3EDF5] text-[#174766] flex items-center justify-center">
                      <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M7 3h7l5 5v13H7z" />
                        <path d="M14 3v5h5" />
                      </svg>
                    </span>
                    <span className="flex flex-col gap-[2px] min-w-0">
                      <span className="text-[12px] font-medium text-[#5B616B]">
                        Active tenders
                      </span>
                      <span className="text-[21px] font-semibold tracking-[-0.01em] text-[#1B1F24] whitespace-nowrap">
                        {V.m?.active}
                      </span>
                      <span className="text-[12px] text-[#5B616B]">
                        {V.m?.activeValue}{" premium"}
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
                        Est. commission (active)
                      </span>
                      <span className="text-[21px] font-semibold tracking-[-0.01em] text-[#1B1F24] whitespace-nowrap">
                        {V.m?.comm}
                      </span>
                      <span className="text-[12px] text-[#5B616B]">
                        At agreed broker rates
                      </span>
                    </span>
                  </div>
                  <button onClick={V.m?.todayPick} className="h-auto p-[14px_16px] text-left font-normal whitespace-normal items-start justify-start bg-[#FFFFFF] border border-[#DEDBD2] rounded-[12px] flex gap-[12px] min-w-0">
                    <span className="w-[36px] h-[36px] shrink-0 rounded-[10px] bg-[#FBE9E7] text-[#A8261B] flex items-center justify-center">
                      <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <circle cx="12" cy="12" r="9" />
                        <path d="M12 7v5l3 2" />
                      </svg>
                    </span>
                    <span className="flex flex-col gap-[2px] min-w-0">
                      <span className="text-[12px] font-medium text-[#5B616B]">
                        Due today
                      </span>
                      <span className="text-[21px] font-semibold tracking-[-0.01em] text-[#1B1F24] whitespace-nowrap">
                        {V.m?.today}
                      </span>
                      <span className="text-[12px] text-[#5B616B]">
                        Deadlines or next actions
                      </span>
                    </span>
                  </button>
                  <div className="p-[14px_16px] bg-[#FFFFFF] border border-[#DEDBD2] rounded-[12px] flex gap-[12px] min-w-0">
                    <span className="w-[36px] h-[36px] shrink-0 rounded-[10px] bg-[#FCF0DC] text-[#8A4B08] flex items-center justify-center">
                      <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <rect x="3" y="5" width="18" height="16" rx="2" />
                        <path d="M3 10h18M8 3v4M16 3v4" />
                      </svg>
                    </span>
                    <span className="flex flex-col gap-[2px] min-w-0">
                      <span className="text-[12px] font-medium text-[#5B616B]">
                        Deadline within 14 days
                      </span>
                      <span className="text-[21px] font-semibold tracking-[-0.01em] text-[#1B1F24] whitespace-nowrap">
                        {V.m?.soon}
                      </span>
                      <span className="text-[12px] text-[#5B616B]">
                        Active tenders
                      </span>
                    </span>
                  </div>
                  <div className="p-[14px_16px] bg-[#FFFFFF] border border-[#DEDBD2] rounded-[12px] flex gap-[12px] min-w-0">
                    <span className="w-[36px] h-[36px] shrink-0 rounded-[10px] bg-[#EEE8F6] text-[#5B3F8C] flex items-center justify-center">
                      <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M8 4h8v5a4 4 0 0 1-8 0z" />
                        <path d="M8 6H4a3 3 0 0 0 4 4M16 6h4a3 3 0 0 1-4 4M12 13v4M8 21h8M10 17h4" />
                      </svg>
                    </span>
                    <span className="flex flex-col gap-[2px] min-w-0">
                      <span className="text-[12px] font-medium text-[#5B616B]">
                        Win rate this year
                      </span>
                      <span className="text-[21px] font-semibold tracking-[-0.01em] text-[#1B1F24] whitespace-nowrap">
                        {V.m?.rate}
                      </span>
                      <span className="text-[12px] text-[#5B616B]">
                        {V.m?.rateSub}
                      </span>
                    </span>
                  </div>
                </div>
                <div className="flex gap-[10px] items-center">
                  <input type="search" value={V.q ?? ''} onChange={V.setQ} placeholder="Search reference, buyer or title" aria-label="Search tenders" className="w-[300px]" />
                  {(V.filters || []).map((_fl, _fl_i) => (
                    <React.Fragment key={_fl_i}>
                      <button onClick={_fl?.pick} className="rounded-[18px]" style={css(`${_fl?.style ?? ''}`)}>
                        {_fl?.label}
                        <span className="text-[12px] opacity-[0.8]">
                          {_fl?.count}
                        </span>
                      </button>
                    </React.Fragment>
                  ))}
                </div>
                <div className="bg-[#FFFFFF] border border-[#DEDBD2] rounded-[12px] overflow-hidden">
                  <div className="grid grid-cols-[118px_minmax(0,1.7fr)_110px_110px_120px_110px_minmax(0,1.2fr)_110px] gap-[10px] p-[10px_16px] text-[12px] font-medium text-[#5B616B] bg-[#F4F3EF]">
                    <span>
                      Reference
                    </span>
                    <span>
                      Tender and buyer
                    </span>
                    <span>
                      Est. premium
                    </span>
                    <span>
                      Est. commission
                    </span>
                    <span>
                      Deadline
                    </span>
                    <span>
                      Stage
                    </span>
                    <span>
                      Next action
                    </span>
                    <span>
                      Checklist
                    </span>
                  </div>
                  {(V.rows || []).map((_row, _row_i) => (
                    <React.Fragment key={_row_i}>
                      <button onClick={_row?.open} className="w-full h-auto border-0 border-t border-t-[#DEDBD2] rounded-[0] p-[11px_16px] grid grid-cols-[118px_minmax(0,1.7fr)_110px_110px_120px_110px_minmax(0,1.2fr)_110px] gap-[10px] items-center text-left font-normal text-[13px] whitespace-normal">
                        <span className="font-mono text-[#1F5F8B] text-[12px]">
                          {_row?.ref}
                        </span>
                        <span className="min-w-0">
                          <span className="block font-semibold text-[14px]">
                            {_row?.title}
                          </span>
                          <span className="block text-[#5B616B]">
                            {_row?.buyer}{" \u00b7 "}{_row?.owner}
                          </span>
                        </span>
                        <span>
                          {_row?.premiumS}
                        </span>
                        <span className="text-[#1E6B3A] font-semibold">
                          {_row?.commS}
                        </span>
                        <span>
                          <span className="block">
                            {_row?.deadlineS}
                          </span>
                          <span className="block text-[12px]" style={css(`${_row?.daysStyle ?? ''}`)}>
                            {_row?.daysText}
                          </span>
                        </span>
                        <span>
                          <span className="text-[12px] font-medium p-[3px_9px] rounded-[6px] whitespace-nowrap" style={css(`${_row?.tone ?? ''}`)}>
                            {_row?.stage}
                          </span>
                        </span>
                        <span style={css(`${_row?.nextStyle ?? ''}`)}>
                          {_row?.nextText}
                          <span className="block text-[12px]">
                            {_row?.nextDue}
                          </span>
                        </span>
                        <span className="flex flex-col gap-[4px]">
                          <span className="text-[12px] text-[#5B616B]">
                            {_row?.progText}
                          </span>
                          <span className="h-[5px] bg-[#ECEAE3] rounded-[3px] block">
                            <span className="block h-[5px] rounded-[3px] bg-[#1E6B3A]" style={css(`${_row?.progBar ?? ''}`)} />
                          </span>
                        </span>
                      </button>
                    </React.Fragment>
                  ))}
                  {V.none ? (
                    <>
                      <div className="p-[36px] text-center text-[#5B616B] border-t border-t-[#DEDBD2]">
                        No tenders match.
                      </div>
                    </>
                  ) : null}
                </div>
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
                      All tenders
                    </button>
                    <h1 className="m-0 text-[26px] font-semibold">
                      Register a tender
                    </h1>
                    <div className="text-[14px] text-[#5B616B]">
                      A standard checklist and approval chain are created from the lines of business you choose.
                    </div>
                  </div>
                  <div className="flex gap-[8px]">
                    <button onClick={V.toList}>
                      Cancel
                    </button>
                    <button onClick={V.saveTender} className="text-[#FFFFFF]" style={css(`background: ${V.accent ?? ''}; border-color: ${V.accent ?? ''}`)}>
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <circle cx="12" cy="12" r="9" />
                        <path d="M8 12l3 3 5-6" />
                      </svg>
                      Register tender
                    </button>
                  </div>
                </div>
                <div className="bg-[#FFFFFF] border border-[#DEDBD2] rounded-[12px] p-[20px]">
                  <div className="grid grid-cols-[repeat(3,minmax(0,1fr))] gap-y-[14px] gap-x-[18px]">
                    <label>
                      <span>
                        {"Buyer or client "}
                        <span className="text-[#A8261B]">
                          *
                        </span>
                      </span>
                      <input type="text" value={V.nf?.buyer ?? ''} onChange={V.on?.buyer} placeholder="e.g. Huye District" style={css(`${V.es?.buyer ?? ''}`)} />
                      {V.er?.buyer ? (
                        <>
                          <span className="text-[12px] text-[#A8261B]">
                            {V.er?.buyer}
                          </span>
                        </>
                      ) : null}
                    </label>
                    <label>
                      <span>
                        {"Tender title "}
                        <span className="text-[#A8261B]">
                          *
                        </span>
                      </span>
                      <input type="text" value={V.nf?.title ?? ''} onChange={V.on?.title} placeholder="What is being tendered" style={css(`${V.es?.title ?? ''}`)} />
                      {V.er?.title ? (
                        <>
                          <span className="text-[12px] text-[#A8261B]">
                            {V.er?.title}
                          </span>
                        </>
                      ) : null}
                    </label>
                    <label>
                      Source
                      <select value={V.nf?.source ?? ''} onChange={V.on?.source}>
                        <option>
                          Rwanda e-procurement (Umucyo)
                        </option>
                        <option>
                          Direct invitation
                        </option>
                        <option>
                          Existing client
                        </option>
                        <option>
                          Referral
                        </option>
                      </select>
                    </label>
                    <label>
                      <span>
                        Portal or buyer reference
                      </span>
                      <input type="text" value={V.nf?.portalRef ?? ''} onChange={V.on?.portalRef} placeholder="e.g. UMUCYO-2026-0445" style={css(`${V.es?.portalRef ?? ''}`)} />
                      {V.er?.portalRef ? (
                        <>
                          <span className="text-[12px] text-[#A8261B]">
                            {V.er?.portalRef}
                          </span>
                        </>
                      ) : null}
                    </label>
                    <label>
                      <span>
                        {"Estimated annual premium (RWF) "}
                        <span className="text-[#A8261B]">
                          *
                        </span>
                      </span>
                      <input type="number" value={V.nf?.premium ?? ''} onChange={V.on?.premium} placeholder="" style={css(`${V.es?.premium ?? ''}`)} />
                      {V.er?.premium ? (
                        <>
                          <span className="text-[12px] text-[#A8261B]">
                            {V.er?.premium}
                          </span>
                        </>
                      ) : null}
                    </label>
                    <label>
                      <span>
                        Broker commission rate (%)
                      </span>
                      <input type="number" value={V.nf?.rate ?? ''} onChange={V.on?.rate} placeholder="" style={css(`${V.es?.rate ?? ''}`)} />
                      {V.er?.rate ? (
                        <>
                          <span className="text-[12px] text-[#A8261B]">
                            {V.er?.rate}
                          </span>
                        </>
                      ) : null}
                    </label>
                    <label>
                      Owner
                      <select value={V.nf?.owner ?? ''} onChange={V.on?.owner}>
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
                      <span>
                        Clarification questions due
                      </span>
                      <input type="date" value={V.nf?.clarify ?? ''} onChange={V.on?.clarify} placeholder="" style={css(`${V.es?.clarify ?? ''}`)} />
                      {V.er?.clarify ? (
                        <>
                          <span className="text-[12px] text-[#A8261B]">
                            {V.er?.clarify}
                          </span>
                        </>
                      ) : null}
                    </label>
                    <label>
                      <span>
                        {"Submission deadline "}
                        <span className="text-[#A8261B]">
                          *
                        </span>
                      </span>
                      <input type="date" value={V.nf?.deadline ?? ''} onChange={V.on?.deadline} placeholder="" style={css(`${V.es?.deadline ?? ''}`)} />
                      {V.er?.deadline ? (
                        <>
                          <span className="text-[12px] text-[#A8261B]">
                            {V.er?.deadline}
                          </span>
                        </>
                      ) : null}
                    </label>
                  </div>
                  <div className="mt-[14px] flex flex-col gap-[6px]">
                    <span className="text-[13px] text-[#5B616B]">
                      {"Lines of business "}
                      <span className="text-[#A8261B]">
                        *
                      </span>
                    </span>
                    <div className="flex gap-[8px] flex-wrap">
                      {(V.lineChips || []).map((_lc, _lc_i) => (
                        <React.Fragment key={_lc_i}>
                          <button onClick={_lc?.toggle} className="rounded-[18px]" style={css(`${_lc?.style ?? ''}`)}>
                            {_lc?.label}
                          </button>
                        </React.Fragment>
                      ))}
                    </div>
                    {V.er?.lines ? (
                      <>
                        <span className="text-[12px] text-[#A8261B]">
                          {V.er?.lines}
                        </span>
                      </>
                    ) : null}
                  </div>
                  <label className="mt-[14px]">
                    Scope and notes
                    <textarea rows="3" value={V.nf?.notes ?? ''} onChange={V.on?.notes} placeholder="Number of employees, sites, current insurer, evaluation criteria" />
                  </label>
                </div>
              </>
            ) : null}
            {V.v?.detail ? (
              <>
                <button onClick={V.toList} className="h-auto p-0 border-0 bg-transparent text-[#1F5F8B] self-start">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M15 6l-6 6 6 6" />
                  </svg>
                  All tenders
                </button>
                <div className="flex justify-between items-start gap-[16px]">
                  <div className="flex flex-col gap-[4px]">
                    <div className="text-[13px] text-[#5B616B] font-mono">
                      {V.t?.ref}{" \u00b7 "}{V.t?.portalRef}
                    </div>
                    <h1 className="m-0 text-[24px] font-semibold">
                      {V.t?.title}{" \u00b7 "}{V.t?.buyer}
                    </h1>
                    <div className="text-[14px] text-[#5B616B]">
                      {"Est. premium "}{V.t?.premiumS}{" \u00b7 est. commission "}{V.t?.commS}{" \u00b7 "}{V.t?.linesText}{" \u00b7 Owner "}{V.t?.owner}
                    </div>
                  </div>
                  <div className="flex flex-col items-end gap-[8px]">
                    <div className="rounded-[10px] p-[10px_14px] text-right" style={css(`${V.t?.deadlineBox ?? ''}`)}>
                      <div className="text-[12px] font-medium">
                        {"Submission deadline "}{V.t?.deadlineS}
                      </div>
                      <div className="text-[20px] font-semibold">
                        {V.t?.daysText}
                      </div>
                    </div>
                    <label className="flex-row items-center gap-[8px]">
                      Acting as
                      <select value={V.actingAs ?? ''} onChange={V.setActing}>
                        <option>
                          Kevin Rumanyika
                        </option>
                        <option>
                          Jean Bosco Niyonzima
                        </option>
                        <option>
                          Aline Mukamana
                        </option>
                      </select>
                    </label>
                  </div>
                </div>
                <div className="flex gap-[3px] rounded-[10px] overflow-hidden">
                  {(V.steps || []).map((_sp, _sp_i) => (
                    <React.Fragment key={_sp_i}>
                      <div className="grow basis-0 text-center p-[9px_6px] text-[13px] font-medium" style={css(`${_sp?.style ?? ''}`)}>
                        {_sp?.label}
                      </div>
                    </React.Fragment>
                  ))}
                </div>
                {V.t?.bidPending ? (
                  <>
                    <div className="bg-[#FFFFFF] border border-[#DEDBD2] rounded-[12px] p-[16px_18px] flex flex-col gap-[10px]">
                      <div className="flex gap-[16px] items-center">
                        <div className="grow">
                          <h2 className="m-0 text-[16px] font-semibold">
                            Bid or no bid?
                          </h2>
                          <div className="text-[14px] text-[#5B616B]">
                            Decide before work starts. Consider fit, insurer appetite and the effort compared with the commission.
                          </div>
                        </div>
                        <button onClick={V.startNoBid}>
                          No bid
                        </button>
                        <button onClick={V.bid} className="text-[#FFFFFF]" style={css(`background: ${V.accent ?? ''}; border-color: ${V.accent ?? ''}`)}>
                          Bid
                        </button>
                      </div>
                      {V.noBidOpen ? (
                        <>
                          <div className="flex gap-[8px]">
                            <select value={V.noBidReason ?? ''} onChange={V.setNoBidReason} aria-label="No-bid reason">
                              <option value="">
                                Choose a reason
                              </option>
                              <option>
                                Outside our expertise
                              </option>
                              <option>
                                No insurer appetite
                              </option>
                              <option>
                                Deadline too short
                              </option>
                              <option>
                                Commission too small for the effort
                              </option>
                            </select>
                            <button onClick={V.confirmNoBid} disabled={!!(V.noBidInvalid)}>
                              Confirm no bid
                            </button>
                          </div>
                        </>
                      ) : null}
                    </div>
                  </>
                ) : null}
                {V.t?.isNoBid ? (
                  <>
                    <div className="bg-[#ECEAE3] rounded-[12px] p-[14px_18px] text-[14px] flex items-center gap-[10px]">
                      <span className="grow">
                        {"Decided not to bid: "}{V.t?.noBidReason}{". The reason is kept for reporting."}
                      </span>
                      <button onClick={V.reopen}>
                        Reopen
                      </button>
                    </div>
                  </>
                ) : null}
                {V.t?.hasOutcomeBar ? (
                  <>
                    <div className="rounded-[12px] p-[14px_18px] flex gap-[16px] items-center" style={css(`${V.t?.outcomeStyle ?? ''}`)}>
                      <div className="grow">
                        <div className="text-[16px] font-semibold">
                          {V.t?.outcomeTitle}
                        </div>
                        <div className="text-[14px]">
                          {V.t?.outcomeSub}
                        </div>
                      </div>
                      {V.t?.awaitingOutcome ? (
                        <>
                          <button onClick={V.lost} className="text-[#A8261B]">
                            Record loss
                          </button>
                          <button onClick={V.award} className="text-[#FFFFFF]" style={css(`background: ${V.accent ?? ''}; border-color: ${V.accent ?? ''}`)}>
                            Record award
                          </button>
                        </>
                      ) : null}
                      {V.t?.isWon ? (
                        <>
                          <A href="Onboarding.dc.html" className="text-[14px] font-medium">
                            Start client onboarding
                          </A>
                        </>
                      ) : null}
                    </div>
                  </>
                ) : null}
                {V.t?.showWork ? (
                  <>
                    <div className="grid grid-cols-[minmax(0,1fr)_330px] gap-[16px] items-start">
                      <div className="flex flex-col gap-[12px] min-w-0">
                        <div role="tablist" className="flex gap-[22px] border-b border-b-[#DEDBD2]">
                          {(V.tabs || []).map((_tb, _tb_i) => (
                            <React.Fragment key={_tb_i}>
                              <button role="tab" onClick={_tb?.pick} className="h-[40px] p-[0_2px] border-0 rounded-[0] bg-transparent text-[14px]" style={css(`${_tb?.style ?? ''}`)}>
                                {_tb?.label}
                              </button>
                            </React.Fragment>
                          ))}
                        </div>
                        {V.tab?.reqs ? (
                          <>
                            <div className="bg-[#FFFFFF] border border-[#DEDBD2] rounded-[12px] overflow-hidden">
                              <div className="p-[12px_16px] flex justify-between items-center">
                                <div>
                                  <h2 className="m-0 text-[15px] font-semibold">
                                    Checklist (requirement matrix)
                                  </h2>
                                  <div className="text-[12px] text-[#5B616B]">
                                    Each item is prepared by one person and checked by a different person.
                                  </div>
                                </div>
                              </div>
                              <div className="grid grid-cols-[minmax(0,0.8fr)_minmax(0,2fr)_96px_120px_70px_130px_130px] gap-[8px] p-[8px_16px] text-[12px] font-medium text-[#5B616B] bg-[#F4F3EF]">
                                <span>
                                  Section
                                </span>
                                <span>
                                  Requirement
                                </span>
                                <span>
                                  Type
                                </span>
                                <span>
                                  Owner
                                </span>
                                <span>
                                  Due
                                </span>
                                <span>
                                  Prepared
                                </span>
                                <span>
                                  Checked
                                </span>
                              </div>
                              {(V.reqs || []).map((_rq, _rq_i) => (
                                <React.Fragment key={_rq_i}>
                                  <div className="grid grid-cols-[minmax(0,0.8fr)_minmax(0,2fr)_96px_120px_70px_130px_130px] gap-[8px] items-center p-[9px_16px] border-t border-t-[#DEDBD2] text-[13px]">
                                    <span className="text-[#5B616B]">
                                      {_rq?.section}
                                    </span>
                                    <span>
                                      {_rq?.text}
                                    </span>
                                    <span>
                                      <span className="text-[11px] font-semibold p-[2px_7px] rounded-[6px]" style={css(`${_rq?.mTone ?? ''}`)}>
                                        {_rq?.mLabel}
                                      </span>
                                    </span>
                                    <span>
                                      {_rq?.owner}
                                    </span>
                                    <span>
                                      {_rq?.due}
                                    </span>
                                    <span>
                                      {_rq?.prepared ? (
                                        <>
                                          <span className="text-[#1E6B3A] text-[12px]">
                                            {_rq?.preparedBy}
                                          </span>
                                        </>
                                      ) : null}
                                      {_rq?.notPrepared ? (
                                        <>
                                          <button onClick={_rq?.prepare} disabled={!!(V.locked)} className="h-[30px] p-[0_8px]">
                                            Mark prepared
                                          </button>
                                        </>
                                      ) : null}
                                    </span>
                                    <span>
                                      {_rq?.checked ? (
                                        <>
                                          <span className="text-[#1E6B3A] text-[12px]">
                                            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                              <circle cx="12" cy="12" r="9" />
                                              <path d="M8 12l3 3 5-6" />
                                            </svg>
                                            {" "}{_rq?.checkedBy}
                                          </span>
                                        </>
                                      ) : null}
                                      {_rq?.notChecked ? (
                                        <>
                                          <button onClick={_rq?.check} disabled={!!(_rq?.cantCheck)} title={_rq?.checkHint} className="h-[30px] p-[0_8px]">
                                            Check
                                          </button>
                                        </>
                                      ) : null}
                                    </span>
                                  </div>
                                </React.Fragment>
                              ))}
                              <div className="grid grid-cols-[140px_minmax(0,1fr)_160px_120px_auto] gap-[8px] items-end p-[10px_16px] border-t border-t-[#DEDBD2] bg-[#F4F3EF]">
                                <label>
                                  Section
                                  <select value={V.rf?.section ?? ''} onChange={V.ron?.section}>
                                    <option>
                                      Eligibility
                                    </option>
                                    <option>
                                      Technical
                                    </option>
                                    <option>
                                      Commercial
                                    </option>
                                    <option>
                                      Optional
                                    </option>
                                  </select>
                                </label>
                                <label>
                                  Requirement
                                  <input value={V.rf?.text ?? ''} onChange={V.ron?.text} placeholder="What the buyer asks for" />
                                </label>
                                <label>
                                  Owner
                                  <select value={V.rf?.owner ?? ''} onChange={V.ron?.owner}>
                                    <option>
                                      Kevin Rumanyika
                                    </option>
                                    <option>
                                      Jean Bosco Niyonzima
                                    </option>
                                    <option>
                                      Diane Ingabire
                                    </option>
                                  </select>
                                </label>
                                <label className="flex-row items-center gap-[6px] h-[38px]">
                                  <input type="checkbox" checked={!!(V.rf?.mandatory)} onChange={V.ron?.mandatory} />
                                  Mandatory
                                </label>
                                <button onClick={V.addReq} disabled={!!(V.locked)}>
                                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                    <path d="M12 5v14M5 12h14" />
                                  </svg>
                                  Add
                                </button>
                              </div>
                            </div>
                          </>
                        ) : null}
                        {V.tab?.qa ? (
                          <>
                            <div className="bg-[#FFFFFF] border border-[#DEDBD2] rounded-[12px] overflow-hidden">
                              <div className="p-[12px_16px]">
                                <h2 className="m-0 text-[15px] font-semibold">
                                  Clarification questions
                                </h2>
                                <div className="text-[12px] text-[#5B616B]">
                                  {"Questions to the buyer must be sent by "}{V.t?.clarifyS}{"."}
                                </div>
                              </div>
                              {(V.qa || []).map((_qq, _qq_i) => (
                                <React.Fragment key={_qq_i}>
                                  <div className="border-t border-t-[#DEDBD2] p-[10px_16px] flex flex-col gap-[6px]">
                                    <div className="flex gap-[10px] items-center">
                                      <span className="grow text-[14px] font-medium">
                                        {_qq?.q}
                                      </span>
                                      <span className="text-[11px] font-semibold p-[2px_8px] rounded-[6px]" style={css(`${_qq?.tone ?? ''}`)}>
                                        {_qq?.status}
                                      </span>
                                    </div>
                                    {_qq?.answered ? (
                                      <>
                                        <div className="text-[13px] text-[#5B616B] pl-[12px] border-l-[3px] border-l-[#DEDBD2]">
                                          {_qq?.a}
                                        </div>
                                      </>
                                    ) : null}
                                    {_qq?.open ? (
                                      <>
                                        <div className="flex gap-[8px]">
                                          <input value={_qq?.draft ?? ''} onChange={_qq?.setDraft} placeholder="Record the buyer's answer" aria-label="Answer" className="grow" />
                                          <button onClick={_qq?.save}>
                                            Save answer
                                          </button>
                                        </div>
                                      </>
                                    ) : null}
                                  </div>
                                </React.Fragment>
                              ))}
                              <div className="flex gap-[8px] p-[10px_16px] border-t border-t-[#DEDBD2] bg-[#F4F3EF]">
                                <input value={V.newQ ?? ''} onChange={V.setNewQ} placeholder="New question for the buyer" aria-label="New question" className="grow" />
                                <button onClick={V.addQ}>
                                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                    <rect x="3" y="5" width="18" height="14" rx="2" />
                                    <path d="M3 7l9 6 9-6" />
                                  </svg>
                                  Send question
                                </button>
                              </div>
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
                                <div className="flex gap-[8px]">
                                  <select value={V.docType ?? ''} onChange={V.setDocType} aria-label="Document type">
                                    <option>
                                      Tender notice
                                    </option>
                                    <option>
                                      Buyer specification
                                    </option>
                                    <option>
                                      Insurer quote
                                    </option>
                                    <option>
                                      Draft submission
                                    </option>
                                    <option>
                                      Final submission
                                    </option>
                                  </select>
                                  <button onClick={V.uploadDoc}>
                                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                      <path d="M12 16V4M7 9l5-5 5 5M4 20h16" />
                                    </svg>
                                    Upload
                                  </button>
                                </div>
                              </div>
                              {(V.docs || []).map((_dc, _dc_i) => (
                                <React.Fragment key={_dc_i}>
                                  <div className="grid grid-cols-[minmax(0,1fr)_160px_160px_50px] gap-[10px] p-[10px_16px] border-t border-t-[#DEDBD2] text-[13px] items-center">
                                    <span className="flex gap-[8px] items-center">
                                      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                        <path d="M7 3h7l5 5v13H7z" />
                                        <path d="M14 3v5h5" />
                                      </svg>
                                      {_dc?.name}
                                    </span>
                                    <span>
                                      {_dc?.type}
                                    </span>
                                    <span className="text-[#5B616B]">
                                      {_dc?.by}{" \u00b7 "}{_dc?.date}
                                    </span>
                                    <span className="text-[#5B616B]">
                                      {"v"}{_dc?.v}
                                    </span>
                                  </div>
                                </React.Fragment>
                              ))}
                            </div>
                          </>
                        ) : null}
                        {V.tab?.info ? (
                          <>
                            <div className="bg-[#FFFFFF] border border-[#DEDBD2] rounded-[12px] p-[14px_16px]">
                              {(V.t?.facts || []).map((_fa, _fa_i) => (
                                <React.Fragment key={_fa_i}>
                                  <div className="flex justify-between gap-[16px] p-[8px_0] border-t border-t-[#DEDBD2] text-[13px]">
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
                          </>
                        ) : null}
                      </div>
                      <div className="flex flex-col gap-[14px]">
                        <div className="bg-[#FFFFFF] border border-[#DEDBD2] rounded-[12px] p-[16px_18px] flex flex-col gap-[10px]">
                          <div className="flex justify-between items-center">
                            <div>
                              <h2 className="m-0 text-[16px] font-semibold">
                                Tender checklist
                              </h2>
                              <div className="text-[13px] text-[#5B616B]">
                                {V.cl?.text}
                              </div>
                            </div>
                            <button onClick={V.viewChecklist} className="h-[30px]">
                              View checklist
                            </button>
                          </div>
                          <div className="flex items-center gap-[10px]">
                            <span className="grow h-[8px] bg-[#ECEAE3] rounded-[4px]">
                              <span className="block h-[8px] rounded-[4px] bg-[#1E6B3A]" style={css(`${V.cl?.bar ?? ''}`)} />
                            </span>
                            <span className="text-[13px] font-semibold">
                              {V.cl?.pct}{"%"}
                            </span>
                          </div>
                          <div className="rounded-[10px] p-[12px_14px] flex gap-[10px]" style={css(`${V.na?.box ?? ''}`)}>
                            <span>
                              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                <circle cx="12" cy="12" r="9" />
                                <path d="M12 7v5l3 2" />
                              </svg>
                            </span>
                            <div className="grow">
                              <div className="text-[12px] font-semibold">
                                Next action
                              </div>
                              <div className="text-[14px] font-semibold text-[#1B1F24]">
                                {V.na?.title}
                              </div>
                              <div className="text-[12px] text-[#5B616B]">
                                {V.na?.sub}
                              </div>
                              <div className="text-[12px] font-semibold mt-[2px]">
                                {V.na?.due}
                              </div>
                            </div>
                          </div>
                          <div>
                            <div className="text-[13px] font-semibold mb-[6px]">
                              Upcoming milestones
                            </div>
                            {(V.miles || []).map((_ml, _ml_i) => (
                              <React.Fragment key={_ml_i}>
                                <div className="grid grid-cols-[14px_minmax(0,1fr)_auto] gap-[8px] items-center p-[4px_0] text-[13px]">
                                  <span className="w-[10px] h-[10px] rounded-full" style={css(`${_ml?.dot ?? ''}`)} />
                                  <span>
                                    <span className="block">
                                      {_ml?.name}
                                    </span>
                                    <span className="block text-[12px] text-[#5B616B]">
                                      {_ml?.dateS}
                                    </span>
                                  </span>
                                  {_ml?.statusText}
                                </div>
                              </React.Fragment>
                            ))}
                          </div>
                          <div className="grid grid-cols-[repeat(2,minmax(0,1fr))] gap-[8px]">
                            <button onClick={V.goDocs} className="justify-center text-[#FFFFFF]" style={css(`background: ${V.accent ?? ''}; border-color: ${V.accent ?? ''}`)}>
                              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                <path d="M12 16V4M7 9l5-5 5 5M4 20h16" />
                              </svg>
                              Upload document
                            </button>
                            <button onClick={V.toggleAssign} className="justify-center">
                              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                <circle cx="9" cy="8" r="3" />
                                <path d="M3 20c0-3 3-5 6-5s6 2 6 5M16 5a3 3 0 0 1 0 6M18 15c2 .6 3 2.5 3 5" />
                              </svg>
                              Assign owner
                            </button>
                            <button onClick={V.submit} disabled={!!(V.submitLocked)} className="justify-center">
                              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                <path d="M21 3L10 14M21 3l-7 18-4-7-7-4z" />
                              </svg>
                              Submit bid
                            </button>
                            <button onClick={V.exportChecklist} className="justify-center">
                              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                <path d="M12 4v12M7 11l5 5 5-5M4 20h16" />
                              </svg>
                              Export checklist
                            </button>
                          </div>
                          {V.assignOpen ? (
                            <>
                              <div className="grid grid-cols-[minmax(0,1fr)_auto] gap-[8px]">
                                <select value={V.t?.owner ?? ''} onChange={V.setOwner} aria-label="Tender owner">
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
                                <button onClick={V.toggleAssign}>
                                  Done
                                </button>
                              </div>
                            </>
                          ) : null}
                          {V.hasBlockers ? (
                            <>
                              <div className="flex flex-col gap-[3px] border-t border-t-[#DEDBD2] pt-[8px]">
                                <div className="text-[12px] text-[#5B616B]">
                                  Submit is locked until:
                                </div>
                                {(V.blockers || []).map((_bl, _bl_i) => (
                                  <React.Fragment key={_bl_i}>
                                    <div className="text-[12px] text-[#A8261B] flex gap-[6px] items-center">
                                      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                        <path d="M6 6l12 12M18 6L6 18" />
                                      </svg>
                                      {_bl}
                                    </div>
                                  </React.Fragment>
                                ))}
                              </div>
                            </>
                          ) : null}
                        </div>
                        <div className="bg-[#FFFFFF] border border-[#DEDBD2] rounded-[12px] p-[16px_18px]">
                          <h2 className="m-[0_0_6px] text-[16px] font-semibold">
                            Approvals
                          </h2>
                          {(V.approvals || []).map((_ap, _ap_i) => (
                            <React.Fragment key={_ap_i}>
                              <div className="flex items-center gap-[10px] p-[9px_0] border-t border-t-[#DEDBD2]">
                                <div className="grow">
                                  <div className="text-[14px] font-medium">
                                    {_ap?.label}
                                  </div>
                                  <div className="text-[12px] text-[#5B616B]">
                                    {_ap?.sub}
                                  </div>
                                </div>
                                {_ap?.done ? (
                                  <>
                                    <span className="text-[12px] font-medium p-[3px_9px] rounded-[6px] text-[#1E6B3A] bg-[#E4F2E8]">
                                      Approved
                                    </span>
                                  </>
                                ) : null}
                                {_ap?.notDone ? (
                                  <>
                                    <button onClick={_ap?.approve} disabled={!!(_ap?.blocked)} className="h-[32px]">
                                      Approve
                                    </button>
                                  </>
                                ) : null}
                              </div>
                            </React.Fragment>
                          ))}
                        </div>
                      </div>
                    </div>
                  </>
                ) : null}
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
