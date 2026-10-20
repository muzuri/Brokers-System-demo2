import React from 'react';
import { DCLogic, A, css } from '../lib/dc.jsx';
import Sidebar from '../components/Sidebar.jsx';
import Topbar from '../components/Topbar.jsx';
import Toast from '../components/Toast.jsx';

// Generated from the BrokerDesk design mockup (QuoteComparison.dc.html). Logic below is the screen's state and actions;
// view() is the markup. Replace the in-memory sample data with API calls when wiring a backend.
export default class Quotes extends DCLogic {
  static screenKey = 'quotes';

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
    const Q = o => Object.assign({ status: 'Received', chased: '', dPrem: '', dEx: '' }, o);
    this.state = { toast: '', view: 'client', stF: '', sort: 'premium', diffOnly: false, recId: 'britam', rationale: 'Britam offers the best balance: the RWF 1M excess keeps frequent small losses insured, and it is the only quote that covers riot and strike with 6 months of business interruption, which matches your trading pattern. SONARWA is RWF 0.8M cheaper but excludes riot and strike.', sent: false, decision: '', converted: false, decOpen: false, decChoice: '', decNote: '',
      quotes: [
        Q({ id: 'britam', name: 'Britam', ref: 'BR-2026-0911', prem: 54e6, ex: 1e6, excl: 'Theft without forced entry', comm: 12.5, valid: '2026-10-05', tat: 6, feats: [['Fire and allied perils', 1], ['Riot and strike', 1], ['Business interruption 6 months', 1], ['Burglary', 1]], score: 8.5, note: 'Strong cover, fair price, fits client needs' }),
        Q({ id: 'om', name: 'Old Mutual', ref: 'OM-2026-0844', prem: 57e6, ex: 0.5e6, excl: 'Flood in basement', comm: 13, valid: '2026-09-30', tat: 5, feats: [['Fire and allied perils', 1], ['Riot and strike', 1], ['Business interruption 3 months', 0], ['Fast claims (5–7 days)', 1]], score: 7.8, note: 'Lowest excess, higher premium' }),
        Q({ id: 'son', name: 'SONARWA', ref: 'SON-2026-0812', prem: 53.2e6, ex: 2.5e6, excl: 'Riot and strike', comm: 11, valid: '2026-10-08', tat: 9, feats: [['Fire and allied perils', 1], ['Riot and strike excluded', 0], ['Business interruption 3 months', 0], ['Burglary', 1]], score: 7.2, note: 'Lowest premium but narrower cover' }),
        Q({ id: 'rad', name: 'Radiant', ref: 'RAD-2026-0918', status: 'Pending', req: '2026-09-18', due: '2026-09-25' })
      ] };
  }
  renderVals() {
    const s = this.state, accent = this.props.accent ?? '#1F5F8B';
    const recv = s.quotes.filter(q => q.status === 'Received');
    const minP = Math.min.apply(null, recv.map(q => q.prem)), minE = Math.min.apply(null, recv.map(q => q.ex));
    const bestP = recv.find(q => q.prem === minP), lowE = recv.find(q => q.ex === minE), rec = recv.find(q => q.id === s.recId);
    const sortFn = { premium: (a, b) => a.prem - b.prem, excess: (a, b) => a.ex - b.ex, score: (a, b) => b.score - a.score }[s.sort];
    const shown = recv.slice().sort(sortFn).concat(s.quotes.filter(q => q.status === 'Pending')).filter(q => !s.stF || q.status === s.stF);
    const internal = s.view === 'internal';
    const cards = shown.map(q => { const isRec = q.id === s.recId, pend = q.status === 'Pending';
      const badge = pend ? 'Pending' : isRec ? 'Recommended' : q.prem === minP ? 'Best premium' : q.ex === minE ? 'Lowest excess' : '';
      return Object.assign({}, q, { received: !pend, pending: pend, hasBadge: !!badge, badge: badge, badgeTone: this.tone(pend ? 'amber' : isRec ? 'blue' : q.prem === minP ? 'green' : 'amber'), border: isRec ? 'outline:2px solid ' + accent : '',
        premS: pend ? '' : this.rwfF(q.prem), premStyle: q.prem === minP ? 'color:#1E6B3A' : '', exS: pend ? '' : this.rwfF(q.ex), exStyle: q.ex === minE ? 'color:#1E6B3A;font-weight:600' : '', commS: pend ? '' : q.comm + '% · ' + this.rwf(q.prem * q.comm / 100), validS: pend ? '' : this.fmtD(q.valid),
        features: (q.feats || []).map(f => ({ t: f[0], style: f[1] ? 'color:#1E6B3A' : 'color:#8A4B08' })), scoreBar: 'width:' + (q.score || 0) * 10 + '%;background:' + ((q.score || 0) >= 8 ? '#1E6B3A' : (q.score || 0) >= 7.5 ? '#1baf7a' : '#eb6834'),
        isRec: isRec, recLabel: isRec ? 'Recommended' : 'Recommend this quote', reqS: q.req ? this.fmtD(q.req) : '', dueS: q.due ? this.fmtD(q.due) : '', chasedText: q.chased ? 'Chased ' + q.chased : '',
        recommend: () => { this.setState({ recId: q.id, sent: false }); this.flash(q.name + ' set as recommended. Update the rationale.'); },
        chase: () => { this.setQ(q.id, { chased: '24 Sep' }); this.flash('Chase email sent to ' + q.name); },
        setPrem: e => this.setQ(q.id, { dPrem: this.val(e) }), setEx: e => this.setQ(q.id, { dEx: this.val(e) }),
        record: () => { if (!Number(q.dPrem)) return this.flash('Enter the quoted premium'); this.setQ(q.id, { status: 'Received', prem: Number(q.dPrem), ex: Number(q.dEx) || 1e6, excl: 'See wording', comm: 12, valid: '2026-10-10', tat: 8, feats: [['Fire and allied perils', 1], ['Riot and strike', 1], ['Business interruption 3 months', 0], ['Burglary', 1]], score: 7.4, note: 'Received 24 Sep, check the wording' }); this.flash(q.name + ' quote recorded. All 4 quotes are in.'); } }); });
    const cols = recv.concat(s.quotes.filter(q => q.status === 'Pending'));
    const rowsDef = [['Annual premium', q => q.prem, v => this.rwf(v), 'min'], ['Excess per claim', q => q.ex, v => this.rwf(v), 'min'], ['Key exclusions', q => q.excl, v => v, ''], ['Riot and strike', q => q.feats.some(f => f[0] === 'Riot and strike' && f[1]) ? 'Covered' : 'Excluded', v => v, ''], ['Business interruption', q => (q.feats.find(f => f[0].indexOf('Business interruption') === 0) || ['—'])[0].replace('Business interruption ', ''), v => v, ''], ['Quote valid until', q => q.valid, v => this.fmtS(v), '']];
    if (internal) rowsDef.splice(3, 0, ['Commission', q => q.comm, v => v + '%', 'max'], ['Claims turnaround', q => q.tat, v => v + ' days', 'min']);
    rowsDef.push(['Overall fit', q => q.score, v => v >= 8 ? 'Excellent fit' : v >= 7.5 ? 'Good value' : 'Good, with exclusions', 'max']);
    let matrix = rowsDef.map(r => { const vals = recv.map(r[1]); const best = r[3] === 'min' ? Math.min.apply(null, vals) : r[3] === 'max' ? Math.max.apply(null, vals) : null;
      return { label: r[0], same: vals.every(v => v === vals[0]), cells: cols.map(q => q.status === 'Pending' ? { v: 'Pending', style: 'color:#5B616B' } : { v: r[2](r[1](q)), style: best !== null && r[1](q) === best ? 'background:#E4F2E8;color:#1E6B3A;font-weight:600' : '' }) }; });
    if (s.diffOnly) matrix = matrix.filter(r => !r.same);
    const decided = !!s.decision;
    const steps = [['RFQ sent', '18 Sep 2026', true], ['Quotes received', recv.length + ' of ' + s.quotes.length + ' insurers', recv.length === s.quotes.length], ['Comparison complete', rec && s.rationale.trim() ? '24 Sep 2026' : 'In progress', !!(rec && s.rationale.trim())], ['Client decision', decided ? (s.decision === 'none' ? 'Declined' : s.decision) : s.sent ? 'Awaiting response' : 'Not sent', decided], ['Convert to policy', s.converted ? 'Done' : '—', s.converted]];
    let curSet = false;
    const stepsV = steps.map((x, i) => { let dot; if (x[2]) dot = 'background:#1E6B3A;color:#FFFFFF'; else if (!curSet) { dot = 'background:#eb6834;color:#FFFFFF'; curSet = true; } else dot = 'background:#ECEAE3;color:#5B616B';
      return { n: x[2] ? '✓' : i + 1, label: x[0], sub: x[1], dot: dot, subStyle: !x[2] && dot.indexOf('eb6834') >= 0 ? 'color:#8A4B08' : '' }; });
    const pend = s.quotes.filter(q => q.status === 'Pending');
    const nextAct = s.converted ? ['Policy created', 'See Policy management'] : decided ? (s.decision === 'none' ? ['Close the renewal', 'Client declined'] : ['Convert to policy', 'Client chose ' + s.decision]) : s.sent ? ['Await client decision', 'Response due 30 Sep 2026'] : pend.length ? ['Chase ' + pend[0].name, 'Response due ' + this.fmtS(pend[0].due)] : ['Send recommendation', 'All quotes in'];
    const opts = recv.map(q => q.name);
    const choices = opts.concat(['none']).map(o => ({ label: o === 'none' ? 'Declined all quotes' : o, style: this.pill(o === s.decChoice, accent), pick: () => this.setState({ decChoice: o }) }));
    return {
      accent, toast: s.toast, respText: recv.length + ' of ' + s.quotes.length + ' insurers responded', internal,
      k: { recv: recv.length + ' / ' + s.quotes.length, recvSub: Math.round(recv.length / s.quotes.length * 100) + '% response rate', rec: rec ? rec.name : '—', recSub: rec ? 'Best overall balance' : 'Choose one', best: bestP.name + ' · ' + this.rwf(bestP.prem), bestSub: 'Lowest annual premium', low: lowE.name + ' · ' + this.rwf(lowE.ex), lowSub: 'Lowest excess per claim', next: nextAct[0], nextSub: nextAct[1] },
      views: [['client', 'Client view'], ['internal', 'Internal analysis']].map(x => ({ label: x[1], style: x[0] === s.view ? 'background:#FFFFFF;color:' + accent + ';font-weight:600' : 'background:transparent;color:#5B616B', pick: () => this.setState({ view: x[0] }) })),
      stF: s.stF, setStF: e => this.setState({ stF: this.val(e) }), sort: s.sort, setSort: e => this.setState({ sort: this.val(e) }), diffOnly: s.diffOnly, setDiff: e => this.setState({ diffOnly: this.val(e) }),
      cards, matrixHead: cols.map(q => q.name), matrix, hasRec: !!rec, recBadge: rec ? rec.name + ' recommended' : '', recTone: this.tone('blue'),
      rationale: s.rationale, setRationale: e => this.setState({ rationale: this.val(e) }),
      cantSend: !rec || !s.rationale.trim() || decided, cantDecide: !s.sent || decided, cantConvert: !decided || s.decision === 'none' || s.converted,
      sendRec: () => { this.setState({ sent: true }); this.flash('Recommendation sent to Diane Umutoni with the comparison PDF'); },
      exportPdf: () => this.flash(internal ? 'Internal analysis exported (PDF, includes commission)' : 'Client comparison exported (PDF, no commission shown)'),
      openDecision: () => this.setState({ decOpen: true, decChoice: rec ? rec.name : '' }), decOpen: s.decOpen, closeDecision: () => this.setState({ decOpen: false }), choices, decChoice: s.decChoice, setDecChoice: e => this.setState({ decChoice: this.val(e) }), noChoice: !s.decChoice, decNote: s.decNote, setDecNote: e => this.setState({ decNote: this.val(e) }),
      saveDecision: () => { this.setState({ decision: s.decChoice, decOpen: false }); this.flash(s.decChoice === 'none' ? 'Client declined all quotes' : 'Client chose ' + s.decChoice + '. You can convert it to a policy.'); },
      convert: () => { this.setState({ converted: true }); this.flash(s.decision + ' quote converted. Pending policy created in Policy management.'); },
      steps: stepsV
    };
  }
  setQ(id, patch) { this.setState({ quotes: this.state.quotes.map(q => q.id === id ? Object.assign({}, q, patch) : q) }); }

  view(V) {
    return (
      <>
      <div className="w-full h-screen flex font-sans text-[#1B1F24] bg-[#F4F3EF] overflow-hidden relative">
        <Sidebar active="quotes" accent={V.accent} />
        <div className="grow flex flex-col min-w-0">
          <Topbar accent={V.accent} />
          <main className="grow p-[24px_28px] box-border flex flex-col gap-[18px] min-h-0 overflow-auto">
            <div className="flex justify-between items-start gap-[16px]">
              <div className="flex flex-col gap-[4px]">
                <div className="text-[13px] text-[#5B616B]">
                  <A href="Pipeline.dc.html">
                    Quotes
                  </A>
                  {" / "}
                  <A href="Renewals.dc.html">
                    Renewals
                  </A>
                  {" / "}
                  <span className="font-mono">
                    QR-0987
                  </span>
                </div>
                <h1 className="m-0 text-[26px] font-semibold tracking-[-0.015em]">
                  {"Property renewal \u00b7 Prime Retail Ltd"}
                </h1>
                <div className="text-[14px] text-[#5B616B]">
                  {"Sum insured RWF 2.4B (stock and premises, Nyarugenge) \u00b7 cover from 22 Oct 2026 \u00b7 "}{V.respText}
                </div>
              </div>
              <div className="flex gap-[8px]">
                <button onClick={V.exportPdf}>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M12 4v12M7 11l5 5 5-5M4 20h16" />
                  </svg>
                  Export client comparison
                </button>
                <button onClick={V.openDecision} disabled={!!(V.cantDecide)} className="text-[#FFFFFF]" style={css(`background: ${V.accent ?? ''}; border-color: ${V.accent ?? ''}`)}>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <circle cx="12" cy="12" r="9" />
                    <path d="M8 12l3 3 5-6" />
                  </svg>
                  Record client decision
                </button>
              </div>
            </div>
            <div className="grid grid-cols-[repeat(5,minmax(0,1fr))] gap-[10px]">
              <div className="p-[14px_16px] bg-[#FFFFFF] border border-[#DEDBD2] rounded-[12px] flex gap-[12px] min-w-0">
                <span className="w-[36px] h-[36px] shrink-0 rounded-[10px] bg-[#E3EDF5] text-[#174766] flex items-center justify-center">
                  <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M7 3h7l5 5v13H7z" />
                    <path d="M14 3v5h5" />
                  </svg>
                </span>
                <span className="flex flex-col gap-[2px] min-w-0">
                  <span className="text-[12px] font-medium text-[#5B616B]">
                    Quotes received
                  </span>
                  <span className="text-[21px] font-semibold tracking-[-0.01em] text-[#1B1F24] whitespace-nowrap">
                    {V.k?.recv}
                  </span>
                  <span className="text-[12px] text-[#5B616B]">
                    {V.k?.recvSub}
                  </span>
                </span>
              </div>
              <div className="p-[14px_16px] bg-[#FFFFFF] border border-[#DEDBD2] rounded-[12px] flex gap-[12px] min-w-0">
                <span className="w-[36px] h-[36px] shrink-0 rounded-[10px] bg-[#E4F2E8] text-[#1E6B3A] flex items-center justify-center">
                  <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z" />
                  </svg>
                </span>
                <span className="flex flex-col gap-[2px] min-w-0">
                  <span className="text-[12px] font-medium text-[#5B616B]">
                    Recommended insurer
                  </span>
                  <span className="text-[21px] font-semibold tracking-[-0.01em] text-[#1B1F24] whitespace-nowrap">
                    {V.k?.rec}
                  </span>
                  <span className="text-[12px] text-[#5B616B]">
                    {V.k?.recSub}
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
                    Best premium
                  </span>
                  <span className="text-[21px] font-semibold tracking-[-0.01em] text-[#1B1F24] whitespace-nowrap">
                    {V.k?.best}
                  </span>
                  <span className="text-[12px] text-[#5B616B]">
                    {V.k?.bestSub}
                  </span>
                </span>
              </div>
              <div className="p-[14px_16px] bg-[#FFFFFF] border border-[#DEDBD2] rounded-[12px] flex gap-[12px] min-w-0">
                <span className="w-[36px] h-[36px] shrink-0 rounded-[10px] bg-[#FCF0DC] text-[#8A4B08] flex items-center justify-center">
                  <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z" />
                    <path d="M9 12l2 2 4-4" />
                  </svg>
                </span>
                <span className="flex flex-col gap-[2px] min-w-0">
                  <span className="text-[12px] font-medium text-[#5B616B]">
                    Lowest excess
                  </span>
                  <span className="text-[21px] font-semibold tracking-[-0.01em] text-[#1B1F24] whitespace-nowrap">
                    {V.k?.low}
                  </span>
                  <span className="text-[12px] text-[#5B616B]">
                    {V.k?.lowSub}
                  </span>
                </span>
              </div>
              <div className="p-[14px_16px] bg-[#FFFFFF] border border-[#DEDBD2] rounded-[12px] flex gap-[12px] min-w-0">
                <span className="w-[36px] h-[36px] shrink-0 rounded-[10px] bg-[#EEE8F6] text-[#5B3F8C] flex items-center justify-center">
                  <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <circle cx="12" cy="12" r="9" />
                    <path d="M12 7v5l3 2" />
                  </svg>
                </span>
                <span className="flex flex-col gap-[2px] min-w-0">
                  <span className="text-[12px] font-medium text-[#5B616B]">
                    Next action
                  </span>
                  <span className="text-[21px] font-semibold tracking-[-0.01em] text-[#1B1F24] whitespace-nowrap">
                    {V.k?.next}
                  </span>
                  <span className="text-[12px] text-[#5B616B]">
                    {V.k?.nextSub}
                  </span>
                </span>
              </div>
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
              <label className="flex-row items-center gap-[8px] text-[13px]">
                Quote status
                <select value={V.stF ?? ''} onChange={V.setStF} className="h-[34px]">
                  <option value="">
                    All quotes
                  </option>
                  <option>
                    Received
                  </option>
                  <option>
                    Pending
                  </option>
                </select>
              </label>
              <label className="flex-row items-center gap-[8px] text-[13px]">
                Sort by
                <select value={V.sort ?? ''} onChange={V.setSort} className="h-[34px]">
                  <option value="premium">
                    Premium (lowest first)
                  </option>
                  <option value="excess">
                    Excess (lowest first)
                  </option>
                  <option value="score">
                    Fit score (best first)
                  </option>
                </select>
              </label>
              <label className="flex-row items-center gap-[8px] text-[13px] text-[#1B1F24] ml-auto">
                <input type="checkbox" checked={!!(V.diffOnly)} onChange={V.setDiff} />
                Show differences only
              </label>
            </div>
            <div className="grid grid-cols-[repeat(4,minmax(0,1fr))] gap-[12px] items-start">
              {(V.cards || []).map((_c, _c_i) => (
                <React.Fragment key={_c_i}>
                  <div className="bg-[#FFFFFF] border border-[#DEDBD2] rounded-[12px] p-[14px] flex flex-col gap-[8px]" style={css(`${_c?.border ?? ''}`)}>
                    <div className="flex justify-between items-start gap-[6px]">
                      <div>
                        <div className="text-[18px] font-semibold">
                          {_c?.name}
                        </div>
                        <div className="text-[11px] text-[#5B616B] font-mono">
                          {_c?.ref}
                        </div>
                      </div>
                      {_c?.hasBadge ? (
                        <>
                          <span className="text-[11px] font-semibold p-[2px_8px] rounded-[6px] whitespace-nowrap" style={css(`${_c?.badgeTone ?? ''}`)}>
                            {_c?.badge}
                          </span>
                        </>
                      ) : null}
                    </div>
                    {_c?.received ? (
                      <>
                        <div>
                          <div className="text-[12px] text-[#5B616B]">
                            Annual premium
                          </div>
                          <div className="text-[22px] font-semibold" style={css(`${_c?.premStyle ?? ''}`)}>
                            {_c?.premS}
                          </div>
                        </div>
                        <div className="flex justify-between text-[13px] pt-[6px] border-t border-t-[#DEDBD2]">
                          <span className="text-[#5B616B]">
                            Excess per claim
                          </span>
                          <span style={css(`${_c?.exStyle ?? ''}`)}>
                            {_c?.exS}
                          </span>
                        </div>
                        <div className="flex justify-between gap-[8px] text-[13px] pt-[6px] border-t border-t-[#DEDBD2]">
                          <span className="text-[#5B616B]">
                            Key exclusions
                          </span>
                          <span className="text-right">
                            {_c?.excl}
                          </span>
                        </div>
                        {V.internal ? (
                          <>
                            <div className="flex justify-between text-[13px] pt-[6px] border-t border-t-[#DEDBD2]">
                              <span className="text-[#5B616B]">
                                Commission
                              </span>
                              <span>
                                {_c?.commS}
                              </span>
                            </div>
                            <div className="flex justify-between text-[13px] pt-[6px] border-t border-t-[#DEDBD2]">
                              <span className="text-[#5B616B]">
                                Claims turnaround
                              </span>
                              <span>
                                {_c?.tat}{" days"}
                              </span>
                            </div>
                          </>
                        ) : null}
                        <div className="flex justify-between text-[13px] pt-[6px] border-t border-t-[#DEDBD2]">
                          <span className="text-[#5B616B]">
                            Quote valid until
                          </span>
                          <span>
                            {_c?.validS}
                          </span>
                        </div>
                        <div className="bg-[#F4F3EF] rounded-[8px] p-[8px_10px] flex flex-col gap-[4px]">
                          {(_c?.features || []).map((_ft, _ft_i) => (
                            <React.Fragment key={_ft_i}>
                              <div className="flex gap-[6px] items-center text-[12px]">
                                <span style={css(`${_ft?.style ?? ''}`)}>
                                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                    <circle cx="12" cy="12" r="9" />
                                    <path d="M8 12l3 3 5-6" />
                                  </svg>
                                </span>
                                {_ft?.t}
                              </div>
                            </React.Fragment>
                          ))}
                        </div>
                        <div className="flex items-center gap-[10px]">
                          <span className="text-[18px] font-semibold">
                            {_c?.score}
                            <span className="text-[12px] text-[#5B616B]">
                              /10
                            </span>
                          </span>
                          <span className="grow h-[6px] bg-[#ECEAE3] rounded-[3px]">
                            <span className="block h-[6px] rounded-[3px]" style={css(`${_c?.scoreBar ?? ''}`)} />
                          </span>
                        </div>
                        <div className="text-[12px] text-[#5B616B]">
                          {_c?.note}
                        </div>
                        <button onClick={_c?.recommend} disabled={!!(_c?.isRec)} className="justify-center">
                          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                            <path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z" />
                          </svg>
                          {_c?.recLabel}
                        </button>
                      </>
                    ) : null}
                    {_c?.pending ? (
                      <>
                        <div className="text-center p-[10px_0] flex flex-col gap-[4px] items-center">
                          <span className="text-[#5B616B]">
                            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                              <circle cx="12" cy="12" r="9" />
                              <path d="M12 7v5l3 2" />
                            </svg>
                          </span>
                          <div className="text-[13px]">
                            {"Quote requested "}{_c?.reqS}
                          </div>
                          <div className="text-[13px] text-[#5B616B]">
                            {"Response due "}{_c?.dueS}
                          </div>
                          <div className="text-[12px] text-[#8A4B08]">
                            {_c?.chasedText}
                          </div>
                        </div>
                        <button onClick={_c?.chase} className="justify-center">
                          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                            <rect x="3" y="5" width="18" height="14" rx="2" />
                            <path d="M3 7l9 6 9-6" />
                          </svg>
                          Chase insurer
                        </button>
                        <div className="grid grid-cols-[repeat(2,minmax(0,1fr))] gap-[6px]">
                          <input type="number" value={_c?.dPrem ?? ''} onChange={_c?.setPrem} placeholder="Premium" aria-label="Quoted premium" />
                          <input type="number" value={_c?.dEx ?? ''} onChange={_c?.setEx} placeholder="Excess" aria-label="Excess" />
                        </div>
                        <button onClick={_c?.record} className="justify-center">
                          Record quote received
                        </button>
                        <div className="bg-[#E3EDF5] text-[#174766] rounded-[8px] p-[8px_10px] text-[12px]">
                          You'll be notified when the response arrives.
                        </div>
                      </>
                    ) : null}
                  </div>
                </React.Fragment>
              ))}
            </div>
            <div className="grid grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] gap-[12px] items-start">
              <div className="bg-[#FFFFFF] border border-[#DEDBD2] rounded-[12px] overflow-hidden">
                <div className="p-[12px_16px]">
                  <h2 className="m-0 text-[15px] font-semibold">
                    Comparison matrix
                  </h2>
                </div>
                <div className="grid grid-cols-[140px_repeat(4,minmax(0,1fr))] gap-0 text-[12px] font-semibold text-[#5B616B] bg-[#F4F3EF] p-[8px_16px]">
                  <span>
                    Criteria
                  </span>
                  {(V.matrixHead || []).map((_mh, _mh_i) => (
                    <React.Fragment key={_mh_i}>
                      <span className="text-center">
                        {_mh}
                      </span>
                    </React.Fragment>
                  ))}
                </div>
                {(V.matrix || []).map((_mr, _mr_i) => (
                  <React.Fragment key={_mr_i}>
                    <div className="grid grid-cols-[140px_repeat(4,minmax(0,1fr))] gap-[4px] items-center p-[6px_16px] border-t border-t-[#DEDBD2] text-[12px]">
                      <span className="text-[#5B616B] font-medium">
                        {_mr?.label}
                      </span>
                      {(_mr?.cells || []).map((_mc, _mc_i) => (
                        <React.Fragment key={_mc_i}>
                          <span className="text-center p-[4px] rounded-[6px]" style={css(`${_mc?.style ?? ''}`)}>
                            {_mc?.v}
                          </span>
                        </React.Fragment>
                      ))}
                    </div>
                  </React.Fragment>
                ))}
              </div>
              <div className="bg-[#FFFFFF] border border-[#DEDBD2] rounded-[12px] p-[14px_16px] flex flex-col gap-[10px]">
                <div className="flex justify-between items-center">
                  <h2 className="m-0 text-[15px] font-semibold flex gap-[6px] items-center">
                    <span className="text-[#8A4B08]">
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z" />
                      </svg>
                    </span>
                    Broker recommendation
                  </h2>
                  {V.hasRec ? (
                    <>
                      <span className="text-[11px] font-semibold p-[2px_8px] rounded-[6px] whitespace-nowrap" style={css(`${V.recTone ?? ''}`)}>
                        {V.recBadge}
                      </span>
                    </>
                  ) : null}
                </div>
                <label>
                  Rationale shown to the client
                  <textarea rows="4" value={V.rationale ?? ''} onChange={V.setRationale} />
                </label>
                <div className="flex gap-[8px]">
                  <button onClick={V.convert} disabled={!!(V.cantConvert)} className="text-[#FFFFFF]" style={css(`background: ${V.accent ?? ''}; border-color: ${V.accent ?? ''}`)}>
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M7 3h7l5 5v13H7z" />
                      <path d="M14 3v5h5" />
                    </svg>
                    Convert selected quote to policy
                  </button>
                  <button onClick={V.sendRec} disabled={!!(V.cantSend)}>
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M21 3L10 14M21 3l-7 18-4-7-7-4z" />
                    </svg>
                    Send recommendation to client
                  </button>
                </div>
                <div className="flex items-center gap-[6px] pt-[10px] border-t border-t-[#DEDBD2] text-[12px] flex-wrap">
                  <span className="font-semibold mr-[4px]">
                    Quote workflow
                  </span>
                  {(V.steps || []).map((_sp, _sp_i) => (
                    <React.Fragment key={_sp_i}>
                      <span className="flex items-center gap-[5px]">
                        <span className="w-[20px] h-[20px] rounded-full flex items-center justify-center text-[11px] font-semibold" style={css(`${_sp?.dot ?? ''}`)}>
                          {_sp?.n}
                        </span>
                        <span>
                          <span className="block font-medium">
                            {_sp?.label}
                          </span>
                          <span className="block text-[#5B616B]" style={css(`${_sp?.subStyle ?? ''}`)}>
                            {_sp?.sub}
                          </span>
                        </span>
                        <span className="text-[#C9C5BA] m-[0_2px]">
                          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                            <path d="M9 6l6 6-6 6" />
                          </svg>
                        </span>
                      </span>
                    </React.Fragment>
                  ))}
                </div>
              </div>
            </div>
          </main>
        </div>
        {V.decOpen ? (
          <>
            <div className="absolute inset-0 bg-[rgba(27,31,36,0.45)] flex items-center justify-center z-[25]">
              <div role="dialog" aria-label="Client decision" className="w-[520px] bg-[#FFFFFF] rounded-[16px] p-[24px] flex flex-col gap-[14px]">
                <h2 className="m-0 text-[20px] font-semibold">
                  Record client decision
                </h2>
                <div className="flex flex-col gap-[6px]">
                  <span className="text-[13px] text-[#5B616B]">
                    Client chose
                  </span>
                  <div className="flex flex-wrap gap-[8px]">
                    {(V.choices || []).map((_ch, _ch_i) => (
                      <React.Fragment key={_ch_i}>
                        <button onClick={_ch?.pick} className="rounded-[18px]" style={css(`${_ch?.style ?? ''}`)}>
                          {_ch?.label}
                        </button>
                      </React.Fragment>
                    ))}
                  </div>
                </div>
                <label>
                  Note
                  <input value={V.decNote ?? ''} onChange={V.setDecNote} placeholder="e.g. Confirmed by email from the operations manager" />
                </label>
                <div className="flex justify-end gap-[8px]">
                  <button onClick={V.closeDecision}>
                    Cancel
                  </button>
                  <button onClick={V.saveDecision} disabled={!!(V.noChoice)} className="text-[#FFFFFF]" style={css(`background: ${V.accent ?? ''}; border-color: ${V.accent ?? ''}`)}>
                    Save decision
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
