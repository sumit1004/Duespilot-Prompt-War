import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import {
  ArrowRight,
  ChevronRight,
  ArrowUpRight,
  FileText,
  ShieldCheck,
  Wallet,
  Inbox,
  Route,
  Eye,
  EyeOff,
  CalendarDays,
  Menu,
  X,
  Bot,
  Check,
  Clock3,
  FileCheck2,
  Users2,
  WalletCards,
  Send,
} from 'lucide-react'
import { Brand, Field, Notice, Button, api, useApp } from './common'
import { beginGooglePopup, getGoogleIdToken, prepareGoogleAuth } from './firebaseClient'
export function Landing() {
  const nav = useNavigate(),
    { setAuthUser } = useApp(),
    [menu, setMenu] = useState(false),
    [demoBusy, setDemoBusy] = useState(false),
    [demoError, setDemoError] = useState('')
  async function enterDemo() {
    setDemoBusy(true)
    setDemoError('')
    try {
      const r = await api('/demo/enter', 'POST', {})
      if (!r?.user?.demo || !r.demoMode) throw new Error('Demo authorization was not confirmed.')
      setAuthUser(r.user)
      nav('/app/overview')
    } catch (e) {
      setDemoError(e.message)
    } finally {
      setDemoBusy(false)
    }
  }
  return (
    <div className="public">
      <header className="topnav">
        <div className="navinner">
          <Brand />
          <nav id="public-navigation" className={menu ? 'open' : ''}>
            <a href="#features" onClick={() => setMenu(false)}>
              Features
            </a>
            <a href="#how" onClick={() => setMenu(false)}>
              How it works
            </a>
            <Link className="mobile-nav-only" to="/login" onClick={() => setMenu(false)}>
              Log in
            </Link>
            <button className="mobile-nav-only btn" type="button" onClick={enterDemo} disabled={demoBusy}>
              {demoBusy ? 'Opening demo…' : 'Explore Demo'}
            </button>
            <Link className="mobile-nav-only btn primary" to="/signup" onClick={() => setMenu(false)}>
              Create Workspace <ArrowRight size={17} />
            </Link>
          </nav>
          <div className="navright">
            <Link to="/login">Log in</Link>
            <button className="btn" type="button" onClick={enterDemo} disabled={demoBusy}>
              {demoBusy ? 'Opening demo…' : 'Explore Demo'}
            </button>
            <Link className="btn primary" to="/signup">
              Get started <ArrowUpRight size={16} />
            </Link>
            <button
              aria-label={menu ? 'Close navigation' : 'Open navigation'}
              aria-controls="public-navigation"
              aria-expanded={menu}
              className="mobile-menu icon"
              onClick={() => setMenu(!menu)}
            >
              {menu ? <X /> : <Menu />}
            </button>
          </div>
        </div>
      </header>
      <main>
        <section className="hero">
          <div className="hero-inner">
            <div className="product-label">
              <span>
                <Route size={13} />
              </span>{' '}
              Autonomous business operations
            </div>
            <h1>
              Less chasing.
              <br />
              <em>More doing.</em>
            </h1>
            <p>
              Recover outstanding payments, coordinate your workforce and automate everyday
              operations with an AI agent that takes action.
            </p>
            <div className="hero-buttons">
              <button className="btn" type="button" onClick={enterDemo} disabled={demoBusy}>
                {demoBusy ? 'Opening demo…' : 'Explore Demo'} <ArrowRight size={17} />
              </button>
              <Link className="btn primary" to="/signup">Create Workspace <ArrowRight size={17} /></Link>
            </div>
            {demoError && <p className="notice bad" role="alert">{demoError}</p>}
            <div className="preview-rim" role="region" aria-label="Representative DuesPilot dashboard preview">
              <div className="preview-window">
                <div className="windowbar"><div className="dots"><i/><i/><i/></div><span>DuesPilot AI · Sample workspace</span><small>Representative preview</small></div>
                <div className="preview-main">
                  <aside className="preview-side"><div className="mini-brand"><img src="/mark.svg" alt=""/>DuesPilot <b>AI</b></div><span><FileText size={14}/> Invoices</span><span><Inbox size={14}/> Inbox</span><span><Users2 size={14}/> Workforce</span><span><Bot size={14}/> Copilot</span><div className="mini-account"><i>DP</i> Sample business</div></aside>
                  <div className="preview-content">
                    <div className="pv-heading"><div><small>OVERVIEW · REPRESENTATIVE DATA</small><h2>Business snapshot</h2></div><span className="pv-active"><i/> Agent ready</span></div>
                    <div className="pv-stats"><div><span><FileCheck2 size={13}/> Invoices to review</span><strong>Review</strong></div><div><span><Clock3 size={13}/> Follow-ups</span><strong>Owner approved</strong></div><div><span><WalletCards size={13}/> Payments</span><strong>Verified</strong></div></div>
                    <div className="pv-bottom"><div className="pv-queue"><strong>Recovery workflow</strong><div><span className="pv-icon"><FileText size={14}/></span><span><b>Observe → Reason</b><small>Find overdue invoices and read context</small></span><Check size={15}/></div><div><span className="pv-icon"><Send size={14}/></span><span><b>Act → Verify</b><small>Follow up, then reconcile verified payments</small></span><Check size={15}/></div></div><div className="pv-agent"><strong>Business Copilot</strong><span><Bot size={14}/> Ready for a question</span><p>Ask about receivables, tasks or cash flow.</p><small>Actions follow your workspace approval rules.</small></div></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section id="how" className="public-section">
          <div className="section-intro">
            <div className="eyebrow">How it works</div>
            <h2>One clear path from invoice to verified payment.</h2>
            <p>
              When invoices, promises and email threads live in different places, follow-ups slip.
              Keep the whole conversation with the invoice.
            </p>
          </div>
          <div className="feature-grid">
            {[
              [
                FileText,
                'Upload',
                'Add an invoice, check the extracted details and confirm what is still owed.',
              ],
              [
                Route,
                'Automate',
                'Review a contextual draft and approve it. The assistant reads buyer replies and plans the next step.',
              ],
              [
                Wallet,
                'Recover',
                'Track promised dates, verify receipts and close the balance in your ledger.',
              ],
            ].map(([Icon, t, p]) => (
              <article key={t}>
                <i>
                  <Icon />
                </i>
                <h3>{t}</h3>
                <p>{p}</p>
              </article>
            ))}
          </div>
        </section>
        <section id="features" className="capabilities">
          <div className="public-section">
            <div className="section-intro">
              <div className="eyebrow">Workspace features</div>
              <h2>Every follow-up has context.</h2>
            </div>
            <div className="feature-grid">
              {[
                [
                  Inbox,
                  'A connected inbox',
                  'See drafts, replies, documents and review tasks alongside each buyer conversation.',
                ],
                [
                  CalendarDays,
                  'Payment commitments',
                  'Capture promised amounts and dates, and surface missed commitments for review.',
                ],
                [
                  ShieldCheck,
                  'Owner approval',
                  'Review every outgoing email. Only a seller-verified receipt changes the balance.',
                ],
              ].map(([Icon, t, p]) => (
                <article key={t}>
                  <i>
                    <Icon />
                  </i>
                  <h3>{t}</h3>
                  <p>{p}</p>
                </article>
              ))}
            </div>
            <div className="workflow">
              {[
                'Observe',
                'Reason',
                'Act',
                'Verify',
                'Adapt',
              ].map((x, i) => (
                <React.Fragment key={x}>
                  <span>{x}</span>
                  {i < 4 && <ChevronRight size={16} />}
                </React.Fragment>
              ))}
            </div>
          </div>
        </section>
        <section className="public-section operations-section">
          <div className="section-intro"><div className="eyebrow">More than receivables</div><h2>Keep the daily work moving.</h2><p>Bring invoices, buyer conversations, workforce tasks and attendance into a single workspace.</p></div>
          <div className="feature-grid">
            <article><i><Users2/></i><h3>Coordinate your workforce</h3><p>Assign tasks, review progress, confirm attendance and prepare payroll records with owner oversight.</p></article>
            <article><i><Bot/></i><h3>Ask the Business Copilot</h3><p>Get grounded answers from your workspace data and use the existing approval controls for actions.</p></article>
            <article><i><ShieldCheck/></i><h3>Keep financial records verifiable</h3><p>Seller-confirmed receipts and verified payment callbacks update the ledger. A buyer promise or screenshot does not.</p></article>
          </div>
        </section>
        <section className="final-cta">
          <div>
            <ShieldCheck size={26} />
            <h2>Less busywork, with your approval in control.</h2>
            <p>Explore the interactive demo or create a workspace for your business.</p>
          </div>
          <div className="buttons"><button className="btn" type="button" onClick={enterDemo} disabled={demoBusy}>{demoBusy?'Opening demo…':'Explore Demo'}</button><Link className="btn primary" to="/signup">Create Workspace <ArrowRight size={16}/></Link></div>
        </section>
      </main>
      <footer>
        <Brand />
        <span>Built for clear receivables and calmer operations.</span>
        <a href="https://github.com/sumit1004/Duespilot-Prompt-War" target="_blank" rel="noreferrer">Source code</a>
      </footer>
    </div>
  )
}
export function AuthPage({ signup = false }) {
  const nav = useNavigate(),
    { setAuthUser } = useApp(),
    [show, setShow] = useState(false),
    [err, setErr] = useState(''),
    [googleStatus, setGoogleStatus] = useState(null),
    [googleBusy, setGoogleBusy] = useState(false),
    [googleBusiness, setGoogleBusiness] = useState(''),
    [busy, setBusy] = useState(false)
  React.useEffect(() => {let active=true;Promise.all([api('/auth/me'),api('/auth/google/config')]).then(async([,status])=>{if(status.configured)await prepareGoogleAuth(status.config);if(active)setGoogleStatus(status)}).catch(error=>{if(active)setGoogleStatus({configured:false,error:error.message})});return()=>{active=false}}, [])
  async function googleSignIn() {
    setErr('')
    setGoogleBusy(true)
    let popup
    try {
      popup=beginGooglePopup()
      const idToken = await getGoogleIdToken(popup)
      const business = signup ? new FormData(document.querySelector('.auth-card form')).get('business') : googleBusiness
      const r = await api('/auth/google', 'POST', { idToken, business })
      setAuthUser(r.user)
      nav('/app/overview')
    } catch (e) {
      setErr(e.code === 'auth/popup-closed-by-user' ? 'Google sign-in was cancelled.' : e.code === 'auth/popup-blocked' ? 'Allow pop-ups for this site, then try Google sign-in again.' : e.message)
    } finally { setGoogleBusy(false) }
  }
  async function submit(e) {
    e.preventDefault()
    setErr('')
    const v = Object.fromEntries(new FormData(e.currentTarget))
    if (signup && v.confirm !== v.password) return setErr('Passwords must match.')
    setBusy(true)
    try {
      await api('/auth/me')
      const r = await api('/auth/' + (signup ? 'signup' : 'login'), 'POST', v)
      setAuthUser(r.user)
      nav('/app/overview')
    } catch (e) {
      setErr(e.message)
    } finally {
      setBusy(false)
    }
  }
  return (
    <main className="auth-page">
      <Brand />
      <section className="auth-card">
        <div className="eyebrow">DuesPilot workspace</div>
        <h1>{signup ? 'Create your account' : 'Welcome back'}</h1>
        <p>{signup ? 'Set up your business workspace.' : 'Log in to manage your receivables.'}</p>
        {!signup && <Field label="Business name if creating a new workspace" value={googleBusiness} onChange={e=>setGoogleBusiness(e.target.value)} maxLength={150} />}
        <button className="btn google-auth" type="button" disabled={googleBusy || googleStatus === null || !googleStatus.configured} onClick={googleSignIn}>
          <span aria-hidden="true">G</span>{googleBusy ? 'Connecting to Google…' : 'Continue with Google'}
        </button>
        {googleStatus&&!googleStatus.configured&&!googleStatus.error&&<p className="setup-hint" role="status">Google sign-in setup required. Email and password sign-in remains available.</p>}
        {googleStatus?.error&&<Notice bad>{googleStatus.error}</Notice>}
        <div className="auth-divider" aria-hidden="true">or continue with email</div>
        <form onSubmit={submit}>
          {signup && (
            <>
              <Field label="Full name" name="name" required maxLength={100} autoComplete="name" />
              <Field
                label="Business name"
                name="business"
                required
                maxLength={150}
                autoComplete="organization"
              />
            </>
          )}
          <Field label="Email address" type="email" name="email" required autoComplete="email" />
          <Field label="Password">
            <div className="password">
              <input
                required
                name="password"
                type={show ? 'text' : 'password'}
                minLength={signup ? 10 : 1}
                maxLength={64}
                pattern={signup ? '(?=.*[A-Za-z])(?=.*[0-9]).{10,}' : undefined}
                title="At least 10 characters, including a letter and number"
                autoComplete={signup ? 'new-password' : 'current-password'}
              />
              <button
                type="button"
                aria-label={show ? 'Hide password' : 'Show password'}
                onClick={() => setShow(!show)}
              >
                {show ? <EyeOff size={17} /> : <Eye size={17} />}
              </button>
            </div>
          </Field>
          {signup && (
            <>
              <small>Use at least 10 characters, including a letter and a number.</small>
              <Field
                label="Confirm password"
                type={show ? 'text' : 'password'}
                name="confirm"
                required
                autoComplete="new-password"
              />
            </>
          )}
          <Notice bad>{err}</Notice>
          <button className="btn primary" disabled={busy}>
            {busy ? 'Please wait…' : signup ? 'Create workspace' : 'Log in'}{' '}
            <ArrowRight size={16} />
          </button>
        </form>
        <p>
          {signup ? 'Already have an account?' : 'New to DuesPilot?'}{' '}
          <Link to={signup ? '/login' : '/signup'}>{signup ? 'Log in' : 'Create an account'}</Link>
        </p>
      </section>
    </main>
  )
}
