import React from 'react';
import { DCLogic, A, css } from '../lib/dc.jsx';
import Sidebar from '../components/Sidebar.jsx';
import Topbar from '../components/Topbar.jsx';
import Toast from '../components/Toast.jsx';
import { LanguageSwitcher } from '../i18n/index.jsx';

// Generated from the BrokerDesk design mockup (Login.dc.html). Logic below is the screen's state and actions;
// view() is the markup. Replace the in-memory sample data with API calls when wiring a backend.
export default class Login extends DCLogic {
  static screenKey = 'login';

  tone(t) { return ({red:'color:#A8261B;background:#FBE9E7',amber:'color:#8A4B08;background:#FCF0DC',green:'color:#1E6B3A;background:#E4F2E8',blue:'color:#174766;background:#E3EDF5',grey:'color:#5B616B;background:#ECEAE3'})[t] || ''; }
  flash(msg) { this.setState({ toast: msg }); clearTimeout(this._t); this._t = setTimeout(() => this.setState({ toast: '' }), 2600); }
  componentWillUnmount() { clearTimeout(this._t); if (this._iv) clearInterval(this._iv); }
  val(e) { return e && e.target ? (e.target.type === 'checkbox' ? e.target.checked : e.target.value) : e; }

  constructor(props) { super(props); this.state = { step: 'login', email: '', pw: '', code: '', err: '', info: '', attempts: 0, trust: true, setupStep: 1, saved: false, showTimeout: false, countdown: 60, toast: '' }; }
  go(step, extra) { this.setState(Object.assign({ step: step, err: '' }, extra || {})); }
  renderVals() {
    const s = this.state;
    const qr = [];
    for (let y = 0; y < 21; y++) for (let x = 0; x < 21; x++) {
      const finder = (a, b) => a < 7 && b < 7 && (a === 0 || a === 6 || b === 0 || b === 6 || (a > 1 && a < 5 && b > 1 && b < 5));
      let on = finder(x, y) || finder(20 - x, y) || finder(x, 20 - y);
      const inF = (x < 8 && y < 8) || (x > 12 && y < 8) || (x < 8 && y > 12);
      if (!inF) on = ((x * 7 + y * 13 + x * y) % 5) < 2;
      qr.push({ s: 'background:' + (on ? '#1B1F24' : '#FFFFFF') });
    }
    return {
      accent: this.props.accent ?? '#1F5F8B', toast: s.toast,
      is: { login: s.step === 'login', mfa: s.step === 'mfa', setup: s.step === 'setup', forgot: s.step === 'forgot', sent: s.step === 'sent', done: s.step === 'done' },
      email: s.email, pw: s.pw, code: s.code, err: s.err, info: s.info, trust: s.trust, locked: s.attempts >= 5,
      setupStep: s.setupStep, setup1: s.setupStep === 1, setup2: s.setupStep === 2, saved: s.saved, notSaved: !s.saved, qr: qr,
      codes: ['4F7K-92QD', 'M3XP-1L8Z', 'Q8WN-5TRA', 'H2CE-7YJB', 'Z9UV-3KMP', 'B6RT-8NXE', 'P1DS-4GHW', 'L5AQ-6FYC'],
      showTimeout: s.showTimeout, countdown: s.countdown, barStyle: 'width:' + Math.round(s.countdown / 60 * 100) + '%',
      setEmail: e => this.setState({ email: this.val(e) }),
      setPw: e => this.setState({ pw: this.val(e) }),
      setCode: e => this.setState({ code: String(this.val(e)).replace(/[^0-9]/g, '').slice(0, 6) }),
      setTrust: e => this.setState({ trust: this.val(e) }),
      setSaved: e => this.setState({ saved: this.val(e) }),
      signIn: () => {
        if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(s.email)) return this.setState({ err: 'Enter a valid work email address.', info: '' });
        if (s.pw.length < 8) {
          const a = s.attempts + 1;
          return this.setState({ attempts: a, info: '', err: a >= 5 ? 'Account locked for 15 minutes after 5 failed attempts. Your administrator has been notified.' : 'Incorrect email or password. ' + (5 - a) + ' attempt' + (5 - a === 1 ? '' : 's') + ' left before the account locks.' });
        }
        this.go('mfa', { attempts: 0, info: '', code: '' });
      },
      verify: () => { if (s.code.length !== 6) return this.setState({ err: 'Enter all 6 digits of the code.' }); this.go('done'); },
      useRecovery: () => this.flash('Recovery-code entry would open here'),
      back: () => this.go('login', { setupStep: 1, saved: false }),
      goForgot: () => this.go('forgot'),
      sendReset: () => { if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(s.email)) return this.setState({ err: 'Enter a valid work email address.' }); this.go('sent'); },
      goSetup: () => this.go('setup', { setupStep: 1, saved: false }),
      setupNext: () => this.setState({ setupStep: 2 }),
      finishSetup: () => { this.go('done', { email: s.email || 'kevin.rumanyika@brokerdesk.rw' }); this.flash('Two-step verification is now on'); },
      signOut: () => { if (this._iv) clearInterval(this._iv); this.go('login', { showTimeout: false, pw: '', code: '', info: 'You have been signed out.' }); },
      startTimeout: () => {
        this.setState({ showTimeout: true, countdown: 60 });
        if (this._iv) clearInterval(this._iv);
        this._iv = setInterval(() => {
          const c = this.state.countdown - 1;
          if (c <= 0) { clearInterval(this._iv); this.go('login', { showTimeout: false, pw: '', code: '', info: 'You were signed out after 30 minutes without activity.' }); }
          else this.setState({ countdown: c });
        }, 1000);
      },
      stay: () => { clearInterval(this._iv); this.setState({ showTimeout: false }); this.flash('Session extended by 30 minutes'); }
    };
  }

  view(V) {
    return (
      <>
      <div className="w-full h-screen flex font-sans text-[#1B1F24] bg-[#F4F3EF] relative overflow-hidden">
        <div className="w-[560px] shrink-0 text-[#FFFFFF] p-[56px] box-border flex flex-col justify-between" style={css(`background: ${V.accent ?? ''}`)}>
          <div className="flex items-center gap-[12px]">
            <div className="w-[38px] h-[38px] rounded-[10px] bg-[#FFFFFF] flex items-center justify-center font-semibold text-[18px]" style={css(`color: ${V.accent ?? ''}`)}>
              B
            </div>
            <div className="text-[20px] font-semibold">
              BrokerDesk
            </div>
          </div>
          <div className="flex flex-col gap-[18px]">
            <div className="text-[36px] font-semibold leading-[1.2] tracking-[-0.02em]">
              Every client, policy and claim in one place.
            </div>
            <div className="text-[16px] leading-[1.6] opacity-[0.9]">
              Your day starts with a clear list of what needs doing, what you are waiting for, and what is about to slip.
            </div>
          </div>
          <div className="text-[13px] opacity-[0.85] flex items-center gap-[8px]">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <rect x="5" y="11" width="14" height="10" rx="2" />
              <path d="M8 11V7a4 4 0 0 1 8 0v4" />
            </svg>
            Protected by two-step verification. All sign-ins are logged.
          </div>
        </div>
        <div className="grow flex items-center justify-center relative">
          <LanguageSwitcher accent={V.accent} className="absolute top-[24px] right-[32px]" />
          <div className="w-[420px] bg-[#FFFFFF] border border-[#DEDBD2] rounded-[16px] p-[36px] box-border flex flex-col gap-[18px]">
            {V.is?.login ? (
              <>
                <div className="flex flex-col gap-[6px]">
                  <h1 className="m-0 text-[24px] font-semibold">
                    Sign in
                  </h1>
                  <div className="text-[14px] text-[#5B616B]">
                    Use your work email address.
                  </div>
                </div>
                {V.info ? (
                  <>
                    <div className="text-[13px] p-[10px_12px] rounded-[8px] bg-[#E3EDF5] text-[#174766]">
                      {V.info}
                    </div>
                  </>
                ) : null}
                <label>
                  Work email
                  <input type="email" value={V.email ?? ''} onChange={V.setEmail} placeholder="name@company.rw" className="h-[42px]" />
                </label>
                <label>
                  Password
                  <input type="password" value={V.pw ?? ''} onChange={V.setPw} placeholder="At least 8 characters" className="h-[42px]" />
                </label>
                {V.err ? (
                  <>
                    <div role="alert" className="text-[13px] p-[10px_12px] rounded-[8px] bg-[#FBE9E7] text-[#A8261B]">
                      {V.err}
                    </div>
                  </>
                ) : null}
                <button onClick={V.signIn} disabled={!!(V.locked)} className="h-[44px] justify-center text-[15px] text-[#FFFFFF]" style={css(`background: ${V.accent ?? ''}; border-color: ${V.accent ?? ''}`)}>
                  Sign in
                </button>
                <div className="flex justify-between text-[13px]">
                  <button onClick={V.goForgot} className="h-auto p-0 border-0 bg-transparent text-[#1F5F8B]">
                    Forgot password?
                  </button>
                  <button onClick={V.goSetup} className="h-auto p-0 border-0 bg-transparent text-[#1F5F8B]">
                    First sign-in? Set up MFA
                  </button>
                </div>
                <div className="text-[12px] text-[#5B616B] border-t border-t-[#DEDBD2] pt-[14px]">
                  Demo: any email with a password of 8+ characters. A shorter password shows the failed-attempt and lockout rules.
                </div>
              </>
            ) : null}
            {V.is?.mfa ? (
              <>
                <div className="w-[48px] h-[48px] rounded-[12px] bg-[#E3EDF5] text-[#174766] flex items-center justify-center">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z" />
                    <path d="M9 12l2 2 4-4" />
                  </svg>
                </div>
                <div className="flex flex-col gap-[6px]">
                  <h1 className="m-0 text-[24px] font-semibold">
                    Two-step verification
                  </h1>
                  <div className="text-[14px] text-[#5B616B]">
                    {"Enter the 6-digit code from your authenticator app for "}{V.email}{"."}
                  </div>
                </div>
                <label>
                  Verification code
                  <input inputMode="numeric" value={V.code ?? ''} onChange={V.setCode} placeholder="000000" className="h-[52px] text-[24px] tracking-[0.4em] text-center font-mono" />
                </label>
                {V.err ? (
                  <>
                    <div role="alert" className="text-[13px] p-[10px_12px] rounded-[8px] bg-[#FBE9E7] text-[#A8261B]">
                      {V.err}
                    </div>
                  </>
                ) : null}
                <label className="flex-row items-center gap-[8px] text-[#1B1F24]">
                  <input type="checkbox" checked={!!(V.trust)} onChange={V.setTrust} />
                  Trust this device for 30 days
                </label>
                <button onClick={V.verify} className="h-[44px] justify-center text-[15px] text-[#FFFFFF]" style={css(`background: ${V.accent ?? ''}; border-color: ${V.accent ?? ''}`)}>
                  Verify
                </button>
                <div className="flex justify-between text-[13px]">
                  <button onClick={V.back} className="h-auto p-0 border-0 bg-transparent text-[#1F5F8B]">
                    Back to sign in
                  </button>
                  <button onClick={V.useRecovery} className="h-auto p-0 border-0 bg-transparent text-[#1F5F8B]">
                    Use a recovery code
                  </button>
                </div>
              </>
            ) : null}
            {V.is?.setup ? (
              <>
                <div className="flex flex-col gap-[6px]">
                  <h1 className="m-0 text-[24px] font-semibold">
                    Set up two-step verification
                  </h1>
                  <div className="text-[14px] text-[#5B616B]">
                    {"Step "}{V.setupStep}{" of 2"}
                  </div>
                </div>
                {V.setup1 ? (
                  <>
                    <div className="text-[14px] leading-[1.5]">
                      Scan this code with Microsoft Authenticator, Google Authenticator or a similar app.
                    </div>
                    <div className="self-center p-[12px] border border-[#DEDBD2] rounded-[10px] grid grid-cols-[repeat(21,8px)] gap-0">
                      {(V.qr || []).map((_c, _c_i) => (
                        <React.Fragment key={_c_i}>
                          <span className="w-[8px] h-[8px]" style={css(`${_c?.s ?? ''}`)} />
                        </React.Fragment>
                      ))}
                    </div>
                    <div className="text-[12px] text-[#5B616B] text-center">
                      {"Can't scan? Key: "}
                      <span className="font-mono text-[#1B1F24]">
                        JBSW Y3DP EHPK 3PXP
                      </span>
                    </div>
                    <button onClick={V.setupNext} className="h-[44px] justify-center text-[#FFFFFF]" style={css(`background: ${V.accent ?? ''}; border-color: ${V.accent ?? ''}`)}>
                      I've scanned it
                    </button>
                  </>
                ) : null}
                {V.setup2 ? (
                  <>
                    <div className="text-[14px] leading-[1.5]">
                      Save these recovery codes somewhere safe. Each works once if you lose your phone.
                    </div>
                    <div className="grid grid-cols-[repeat(2,minmax(0,1fr))] gap-[8px] p-[14px] bg-[#F4F3EF] rounded-[10px] font-mono text-[14px]">
                      {(V.codes || []).map((_rc, _rc_i) => (
                        <React.Fragment key={_rc_i}>
                          <span>
                            {_rc}
                          </span>
                        </React.Fragment>
                      ))}
                    </div>
                    <label className="flex-row items-center gap-[8px] text-[#1B1F24]">
                      <input type="checkbox" checked={!!(V.saved)} onChange={V.setSaved} />
                      I have saved my recovery codes
                    </label>
                    <button onClick={V.finishSetup} disabled={!!(V.notSaved)} className="h-[44px] justify-center text-[#FFFFFF]" style={css(`background: ${V.accent ?? ''}; border-color: ${V.accent ?? ''}`)}>
                      Finish setup
                    </button>
                  </>
                ) : null}
                <button onClick={V.back} className="h-auto p-0 border-0 bg-transparent text-[#1F5F8B] self-start">
                  Cancel
                </button>
              </>
            ) : null}
            {V.is?.forgot ? (
              <>
                <div className="flex flex-col gap-[6px]">
                  <h1 className="m-0 text-[24px] font-semibold">
                    Reset your password
                  </h1>
                  <div className="text-[14px] text-[#5B616B]">
                    We'll email a reset link that works for 30 minutes.
                  </div>
                </div>
                <label>
                  Work email
                  <input type="email" value={V.email ?? ''} onChange={V.setEmail} className="h-[42px]" />
                </label>
                {V.err ? (
                  <>
                    <div role="alert" className="text-[13px] p-[10px_12px] rounded-[8px] bg-[#FBE9E7] text-[#A8261B]">
                      {V.err}
                    </div>
                  </>
                ) : null}
                <button onClick={V.sendReset} className="h-[44px] justify-center text-[#FFFFFF]" style={css(`background: ${V.accent ?? ''}; border-color: ${V.accent ?? ''}`)}>
                  Send reset link
                </button>
                <button onClick={V.back} className="h-auto p-0 border-0 bg-transparent text-[#1F5F8B] self-start">
                  Back to sign in
                </button>
              </>
            ) : null}
            {V.is?.sent ? (
              <>
                <div className="w-[48px] h-[48px] rounded-[12px] bg-[#E4F2E8] text-[#1E6B3A] flex items-center justify-center">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <rect x="3" y="5" width="18" height="14" rx="2" />
                    <path d="M3 7l9 6 9-6" />
                  </svg>
                </div>
                <h1 className="m-0 text-[24px] font-semibold">
                  Check your email
                </h1>
                <div className="text-[14px] text-[#5B616B] leading-[1.5]">
                  {"If an account exists for "}{V.email}{", a reset link is on its way. For security we show this message either way."}
                </div>
                <button onClick={V.back} className="h-[44px] justify-center">
                  Back to sign in
                </button>
              </>
            ) : null}
            {V.is?.done ? (
              <>
                <div className="w-[48px] h-[48px] rounded-[12px] bg-[#E4F2E8] text-[#1E6B3A] flex items-center justify-center">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <circle cx="12" cy="12" r="9" />
                    <path d="M8 12l3 3 5-6" />
                  </svg>
                </div>
                <h1 className="m-0 text-[24px] font-semibold">
                  You're signed in
                </h1>
                <div className="text-[14px] text-[#5B616B] leading-[1.5]">
                  {"Signed in as "}{V.email}{". Sessions end after 30 minutes without activity, with a one-minute warning first."}
                </div>
                <A href="Main.dc.html" className="h-[44px] flex items-center justify-center rounded-[8px] text-[15px] font-medium no-underline text-[#FFFFFF]" style={css(`background: ${V.accent ?? ''}`)}>
                  Go to My day
                </A>
                <button onClick={V.startTimeout} className="h-[40px] justify-center">
                  Preview the session-timeout warning
                </button>
                <button onClick={V.signOut} className="h-auto p-0 border-0 bg-transparent text-[#1F5F8B] self-start">
                  Sign out
                </button>
              </>
            ) : null}
          </div>
        </div>
        {V.showTimeout ? (
          <>
            <div className="absolute inset-0 bg-[rgba(27,31,36,0.45)] flex items-center justify-center z-[10]">
              <div role="alertdialog" aria-label="Session expiring" className="w-[420px] bg-[#FFFFFF] rounded-[16px] p-[28px] flex flex-col gap-[14px]">
                <div className="w-[44px] h-[44px] rounded-[12px] bg-[#FCF0DC] text-[#8A4B08] flex items-center justify-center">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <circle cx="12" cy="12" r="9" />
                    <path d="M12 7v5l3 2" />
                  </svg>
                </div>
                <h2 className="m-0 text-[20px] font-semibold">
                  Your session is about to end
                </h2>
                <div className="text-[14px] text-[#5B616B] leading-[1.5]">
                  {"For security you'll be signed out in "}
                  <span className="font-semibold text-[#1B1F24]">
                    {V.countdown}{" seconds"}
                  </span>
                  . Unsaved changes on open forms will be kept as a draft.
                </div>
                <div className="h-[6px] bg-[#ECEAE3] rounded-[3px] overflow-hidden">
                  <div className="h-[6px] bg-[#8A4B08]" style={css(`${V.barStyle ?? ''}`)} />
                </div>
                <div className="flex gap-[8px] justify-end">
                  <button onClick={V.signOut}>
                    Sign out now
                  </button>
                  <button onClick={V.stay} className="text-[#FFFFFF]" style={css(`background: ${V.accent ?? ''}; border-color: ${V.accent ?? ''}`)}>
                    Stay signed in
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
