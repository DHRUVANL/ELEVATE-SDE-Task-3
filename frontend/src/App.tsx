import { useEffect, useState } from 'react';
import { Link, NavLink, Navigate, Route, Routes, useNavigate } from 'react-router-dom';
import {
  BadgeCheck,
  ArrowRight,
  ShieldCheck,
  Search,
  FileCheck2,
  Menu,
  X,
  LayoutDashboard,
  Files,
  LogOut,
  LockKeyhole,
  CheckCircle2,
  CircleHelp,
  Landmark,
  ChevronRight,
  ClipboardList,
  Ban,
  Clock3,
  Loader2,
  RefreshCw
} from 'lucide-react';
import toast, { Toaster } from 'react-hot-toast';
import { STATES } from './data';
import type { Application, Certificate } from './types';
import {
  requestCertificateApi,
  trackApplicationApi,
  verifyCertificateApi,
  adminLoginApi,
  fetchAdminApplicationsApi,
  approveApplicationApi,
  rejectApplicationApi,
  fetchAdminCertificatesApi,
  revokeCertificateApi,
  getAdminToken,
  setAdminToken,
  clearAdminToken
} from './api';

function dateLabel(isoString?: string | null): string {
  if (!isoString) return 'N/A';
  try {
    const d = new Date(isoString);
    if (isNaN(d.getTime())) return isoString;
    return d.toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'short',
      year: 'numeric'
    });
  } catch {
    return isoString;
  }
}

function Brand() {
  return (
    <Link to="/" className="brand">
      <span className="brand-mark">
        <BadgeCheck size={22} />
      </span>
      <span>
        Cred<span>Vault</span>
        <small>TRUSTED DIGITAL CERTIFICATES</small>
      </span>
    </Link>
  );
}

function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="topbar">
      <div className="container nav-wrap">
        <Brand />
        <button className="mobile-toggle" onClick={() => setOpen(!open)} aria-label="Toggle menu">
          {open ? <X /> : <Menu />}
        </button>
        <nav className={open ? 'nav-links show' : 'nav-links'}>
          <NavLink to="/request" onClick={() => setOpen(false)}>
            Request
          </NavLink>
          <NavLink to="/track" onClick={() => setOpen(false)}>
            Track application
          </NavLink>
          <NavLink to="/verify" onClick={() => setOpen(false)}>
            Verify certificate
          </NavLink>
          <Link className="admin-link" to="/admin/login" onClick={() => setOpen(false)}>
            <LockKeyhole size={15} /> Admin portal
          </Link>
        </nav>
      </div>
    </header>
  );
}

function Footer() {
  return (
    <footer>
      <div className="container footer-inner">
        <Brand />
        <span>© 2026 CredVault. A demonstration platform for digital public services.</span>
        <span className="secure-note">
          <ShieldCheck size={15} /> Secure • Transparent • Verifiable
        </span>
      </div>
    </footer>
  );
}

function Shell({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Header />
      {children}
      <Footer />
    </>
  );
}

function PageTitle({ eyebrow, title, desc }: { eyebrow: string; title: string; desc: string }) {
  return (
    <div className="page-title">
      <span className="eyebrow">{eyebrow}</span>
      <h1>{title}</h1>
      <p>{desc}</p>
    </div>
  );
}

function Home() {
  return (
    <Shell>
      <main>
        <section className="hero">
          <div className="container hero-grid">
            <div className="hero-copy">
              <div className="trust-pill">
                <ShieldCheck size={15} /> DIGITAL TRUST, MADE SIMPLE
              </div>
              <h1>
                Your certificates.
                <br />
                <em>Verified with confidence.</em>
              </h1>
              <p className="hero-desc">
                A simple, secure way to request, track and verify official certificates — all in one place.
              </p>
              <div className="hero-actions">
                <Link className="btn btn-primary" to="/request">
                  Request a certificate <ArrowRight size={17} />
                </Link>
                <Link className="btn btn-outline" to="/verify">
                  <ShieldCheck size={17} /> Verify a certificate
                </Link>
              </div>
              <div className="hero-proof">
                <span>
                  <CheckCircle2 /> Easy online applications
                </span>
                <span>
                  <CheckCircle2 /> Public verification
                </span>
              </div>
            </div>
            <div className="hero-art">
              <div className="orbit orbit-one"></div>
              <div className="orbit orbit-two"></div>
              <div className="certificate-card">
                <div className="cert-top">
                  <span className="mini-seal">
                    <Landmark />
                  </span>
                  <span>
                    GOVERNMENT SERVICES
                    <br />
                    <b>DIGITAL CERTIFICATE</b>
                  </span>
                  <BadgeCheck className="cert-check" />
                </div>
                <div className="cert-rule"></div>
                <div className="cert-label">CERTIFICATE OF AUTHENTICITY</div>
                <div className="cert-name">
                  Your identity,
                  <br />
                  officially recognized.
                </div>
                <div className="signature-row">
                  <span>
                    ISSUED BY
                    <br />
                    <b>Authorized Office</b>
                  </span>
                  <span className="qr-pattern">▦</span>
                </div>
                <div className="cert-footer">
                  <span>CV • 2026</span>
                  <span>SECURE RECORD</span>
                </div>
              </div>
              <div className="floating-check">
                <CheckCircle2 />{' '}
                <span>
                  <b>Verified</b>
                  <small>Certificate is authentic</small>
                </span>
              </div>
            </div>
          </div>
        </section>

        <section className="container quick-section">
          <div className="section-heading">
            <div>
              <span className="eyebrow">GET STARTED</span>
              <h2>What would you like to do?</h2>
            </div>
            <p>Choose a service to continue.</p>
          </div>
          <div className="action-grid">
            <ActionCard
              icon={<FileCheck2 />}
              number="01"
              title="Request certificate"
              desc="Submit your details and apply for a new certificate."
              to="/request"
              cta="Start request"
            />
            <ActionCard
              icon={<ClipboardList />}
              number="02"
              title="Track application"
              desc="Check the latest status of your submitted application."
              to="/track"
              cta="Track status"
            />
            <ActionCard
              icon={<ShieldCheck />}
              number="03"
              title="Verify certificate"
              desc="Confirm that a certificate is genuine and currently valid."
              to="/verify"
              cta="Verify now"
            />
          </div>
        </section>

        <section className="why-band">
          <div className="container why-grid">
            <div>
              <span className="eyebrow light">BUILT AROUND TRUST</span>
              <h2>Clarity at every step.</h2>
              <p>From application to verification, know where you stand with a transparent digital process.</p>
            </div>
            <div className="why-item">
              <span>
                <Clock3 />
              </span>
              <b>Simple tracking</b>
              <small>Follow your application with one ID.</small>
            </div>
            <div className="why-item">
              <span>
                <ShieldCheck />
              </span>
              <b>Public verification</b>
              <small>Check certificate status anytime.</small>
            </div>
            <div className="why-item">
              <span>
                <LockKeyhole />
              </span>
              <b>Admin control</b>
              <small>Manage records in one workspace.</small>
            </div>
          </div>
        </section>
      </main>
    </Shell>
  );
}

function ActionCard({
  icon,
  number,
  title,
  desc,
  to,
  cta
}: {
  icon: React.ReactNode;
  number: string;
  title: string;
  desc: string;
  to: string;
  cta: string;
}) {
  return (
    <Link to={to} className="action-card">
      <div className="action-top">
        <span className="action-icon">{icon}</span>
        <span className="action-number">{number}</span>
      </div>
      <h3>{title}</h3>
      <p>{desc}</p>
      <span className="card-cta">
        {cta}
        <ArrowRight size={16} />
      </span>
    </Link>
  );
}

function RequestPage() {
  const [form, setForm] = useState({ name: '', phone: '', gender: '', city: '', state: '' });
  const [created, setCreated] = useState('');
  const [loading, setLoading] = useState(false);

  const change = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!form.name.trim() || !form.phone.trim() || !form.gender || !form.city.trim() || !form.state) {
      toast.error('Please complete all required fields.');
      return;
    }
    if (!/^[6-9]\d{9}$/.test(form.phone)) {
      toast.error('Enter a valid 10-digit Indian mobile number.');
      return;
    }

    setLoading(true);
    try {
      const res = await requestCertificateApi(form);
      if (res.success && res.applicationId) {
        setCreated(res.applicationId);
        toast.success(res.message || 'Application submitted successfully!');
      } else {
        toast.error(res.message || 'Submission failed. Please try again.');
      }
    } catch {
      toast.error('Unable to connect to backend server.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <Shell>
      <main className="inner-page">
        <div className="container narrow">
          <PageTitle
            eyebrow="CITIZEN SERVICES / 01"
            title="Request Certificate"
            desc="Enter your details below to submit a new certificate application to the database."
          />
          <div className="form-card">
            {created ? (
              <div className="success-panel">
                <div className="success-icon">
                  <CheckCircle2 />
                </div>
                <span className="eyebrow">SUBMISSION COMPLETE</span>
                <h2>Application submitted successfully!</h2>
                <p>Your request has been saved in the database. Keep your Application ID to track its progress.</p>
                <div className="id-box">
                  <small>YOUR APPLICATION ID</small>
                  <strong>{created}</strong>
                </div>
                <div className="success-actions">
                  <Link className="btn btn-primary" to={`/track`}>
                    Track application <ArrowRight size={16} />
                  </Link>
                  <button
                    className="btn btn-outline"
                    onClick={() => {
                      setCreated('');
                      setForm({ name: '', phone: '', gender: '', city: '', state: '' });
                    }}
                  >
                    Submit another
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={submit}>
                <div className="form-heading">
                  <h2>Applicant information</h2>
                  <span>
                    <i className="required-dot"></i> Required fields
                  </span>
                </div>
                <div className="field-grid">
                  <label className="field full">
                    Full name
                    <input
                      name="name"
                      value={form.name}
                      onChange={change}
                      placeholder="Enter your full name"
                      required
                    />
                  </label>
                  <label className="field">
                    Phone number
                    <input
                      name="phone"
                      type="tel"
                      inputMode="numeric"
                      maxLength={10}
                      value={form.phone}
                      onChange={change}
                      placeholder="10-digit mobile number"
                      required
                    />
                  </label>
                  <fieldset className="field gender-field">
                    <legend>Gender</legend>
                    <div className="radio-row">
                      {['Male', 'Female', 'Other'].map(g => (
                        <label key={g}>
                          <input
                            type="radio"
                            name="gender"
                            value={g}
                            checked={form.gender === g}
                            onChange={change}
                          />{' '}
                          {g}
                        </label>
                      ))}
                    </div>
                  </fieldset>
                  <label className="field">
                    City
                    <input
                      name="city"
                      value={form.city}
                      onChange={change}
                      placeholder="Your city"
                      required
                    />
                  </label>
                  <label className="field">
                    State / Union Territory
                    <select name="state" value={form.state} onChange={change} required>
                      <option value="">Select your state</option>
                      {STATES.map(s => (
                        <option key={s}>{s}</option>
                      ))}
                    </select>
                  </label>
                </div>
                <div className="form-bottom">
                  <span>
                    <LockKeyhole size={14} /> Saved directly to secure backend database.
                  </span>
                  <button className="btn btn-primary" type="submit" disabled={loading}>
                    {loading ? (
                      <>
                        <Loader2 size={16} className="spin" /> Submitting...
                      </>
                    ) : (
                      <>
                        Submit application <ArrowRight size={16} />
                      </>
                    )}
                  </button>
                </div>
              </form>
            )}
          </div>
          <p className="back-link">
            <Link to="/">← Back to home</Link>
          </p>
        </div>
      </main>
    </Shell>
  );
}

function LookupPage({ kind }: { kind: 'track' | 'verify' }) {
  const [id, setId] = useState('');
  const [result, setResult] = useState<any>(undefined);
  const [searched, setSearched] = useState(false);
  const [loading, setLoading] = useState(false);
  const track = kind === 'track';

  async function search(e: React.FormEvent) {
    e.preventDefault();
    if (!id.trim()) {
      toast.error(`Enter a ${track ? 'Application' : 'Certificate'} ID.`);
      return;
    }

    setLoading(true);
    try {
      const data = track ? await trackApplicationApi(id.trim()) : await verifyCertificateApi(id.trim());
      if (data && data.success) {
        setResult(data);
      } else {
        setResult(null);
      }
    } catch {
      setResult(null);
      toast.error('Error connecting to backend database.');
    } finally {
      setLoading(false);
      setSearched(true);
    }
  }

  return (
    <Shell>
      <main className="inner-page">
        <div className="container narrow">
          <PageTitle
            eyebrow={track ? 'CITIZEN SERVICES / 02' : 'PUBLIC SERVICES / 03'}
            title={track ? 'Track Application' : 'Verify Certificate'}
            desc={
              track
                ? 'Enter your Application ID to fetch the live status from the database.'
                : 'Check the real authenticity and current status of a certificate using its unique ID.'
            }
          />
          <div className="lookup-card">
            <div className="lookup-icon">{track ? <Search /> : <ShieldCheck />}</div>
            <h2>{track ? 'Where is your application?' : 'Is this certificate authentic?'}</h2>
            <p>
              {track
                ? 'Your Application ID was generated upon submission (e.g., APP-2026-XXXXXX).'
                : 'Enter the Certificate ID to verify (e.g., CERT-2026-XXXXXX).'}
            </p>
            <form className="lookup-form" onSubmit={search}>
              <label className="sr-only" htmlFor="lookup-id">
                {track ? 'Application' : 'Certificate'} ID
              </label>
              <input
                id="lookup-id"
                value={id}
                onChange={e => setId(e.target.value)}
                placeholder={track ? 'e.g. APP-2026-0001' : 'e.g. CERT-2026-0001'}
              />
              <button className="btn btn-primary" disabled={loading}>
                {loading ? (
                  <>
                    <Loader2 size={16} className="spin" /> Searching...
                  </>
                ) : (
                  <>
                    {track ? 'Track' : 'Verify'} <ArrowRight size={16} />
                  </>
                )}
              </button>
            </form>

            {searched && (
              <div className={result ? 'result-panel' : 'not-found'}>
                {result ? (
                  track ? (
                    <>
                      <div className="result-head">
                        <span className="eyebrow">APPLICATION DETAILS</span>
                        <StatusBadge status={result.status} />
                      </div>
                      <div className="result-grid">
                        <Result label="Applicant name" value={result.name} />
                        <Result label="Application ID" value={result.applicationId || result.id} />
                        <Result label="Submission date" value={dateLabel(result.submittedAt)} />
                        <Result label="Current status" value={result.status} />
                        {result.certificateId && (
                          <Result label="Certificate ID" value={result.certificateId} />
                        )}
                        {result.rejectionReason && (
                          <Result label="Rejection reason" value={result.rejectionReason} />
                        )}
                      </div>
                    </>
                  ) : (
                    <>
                      <div className="result-head">
                        <span className="eyebrow">CERTIFICATE DETAILS</span>
                        <StatusBadge status={result.status} />
                      </div>
                      <div className="result-grid">
                        <Result label="Certificate holder" value={result.name} />
                        <Result label="Phone number" value={result.phone} />
                        <Result label="Certificate ID" value={result.certificateId || result.id} />
                        <Result label="Issued on" value={dateLabel(result.issuedOn || result.issuedAt)} />
                        <Result label="Status" value={result.status} />
                        <Result label="City & State" value={`${result.city}, ${result.state}`} />
                      </div>
                      <div className="authenticity">
                        <ShieldCheck />
                        <span>
                          <b>
                            {result.status === 'Valid'
                              ? 'Certificate is authentic & valid'
                              : 'Certificate has been revoked'}
                          </b>
                          <small>
                            {result.status === 'Valid'
                              ? 'This official record is registered and verified in the CredVault database.'
                              : 'This certificate has been revoked by administration and is no longer valid.'}
                          </small>
                        </span>
                      </div>
                    </>
                  )
                ) : (
                  <>
                    <CircleHelp />
                    <b>No record found in database</b>
                    <span>We couldn't find a record matching “{id}”. Check the ID and try again.</span>
                  </>
                )}
              </div>
            )}
          </div>
          <p className="back-link">
            <Link to="/">← Back to home</Link>
          </p>
        </div>
      </main>
    </Shell>
  );
}

function Result({ label, value }: { label: string; value?: string | null }) {
  return (
    <div className="result-cell">
      <small>{label}</small>
      <b>{value || 'N/A'}</b>
    </div>
  );
}

function StatusBadge({ status }: { status: string }) {
  const s = status ? status.toLowerCase() : 'pending';
  return <span className={`status status-${s}`}>{status}</span>;
}

function AdminLogin() {
  const [username, setUsername] = useState('admin');
  const [password, setPassword] = useState('admin123');
  const [loading, setLoading] = useState(false);
  const nav = useNavigate();

  async function login(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await adminLoginApi({ username, password });
      if (res.success && res.token) {
        setAdminToken(res.token);
        sessionStorage.setItem('credvault_admin', JSON.stringify(res.admin || { username }));
        toast.success('Welcome to the admin portal.');
        nav('/admin/applications');
      } else {
        toast.error(res.message || 'Incorrect username or password.');
      }
    } catch {
      toast.error('Unable to connect to backend auth service.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <Shell>
      <main className="inner-page admin-login-bg">
        <div className="login-card">
          <div className="login-symbol">
            <LockKeyhole />
          </div>
          <span className="eyebrow">CREDVAULT ADMINISTRATION</span>
          <h1>Admin Login</h1>
          <p>Sign in with your administrator credentials to access the live workspace.</p>
          <form onSubmit={login}>
            <label className="field">
              Username
              <input
                value={username}
                onChange={e => setUsername(e.target.value)}
                placeholder="Enter username"
                required
              />
            </label>
            <label className="field">
              Password
              <input
                type="password"
                value={password}
                onChange={e => setPassword(e.target.value)}
                placeholder="Enter password"
                required
              />
            </label>
            <button className="btn btn-primary full-btn" disabled={loading}>
              {loading ? (
                <>
                  <Loader2 size={16} className="spin" /> Signing in...
                </>
              ) : (
                <>
                  Sign in <ArrowRight size={16} />
                </>
              )}
            </button>
          </form>
          <div className="demo-hint">
            <b>Default Administrator Credentials</b>
            <span>
              Username: <code>admin</code> &nbsp; Password: <code>admin123</code>
            </span>
          </div>
          <p className="login-back">
            <Link to="/">← Return to public site</Link>
          </p>
        </div>
      </main>
    </Shell>
  );
}

function AdminLayout({ children }: { children: React.ReactNode }) {
  const nav = useNavigate();
  const [mobile, setMobile] = useState(false);

  useEffect(() => {
    if (!getAdminToken()) {
      toast.error('Session expired or unauthorized. Please log in.');
      nav('/admin/login', { replace: true });
    }
  }, [nav]);

  function logout() {
    clearAdminToken();
    toast.success('You have signed out.');
    nav('/admin/login');
  }

  return (
    <div className="admin-shell">
      <aside className={mobile ? 'sidebar sidebar-open' : 'sidebar'}>
        <Brand />
        <div className="side-label">WORKSPACE</div>
        <NavLink to="/admin/applications" onClick={() => setMobile(false)}>
          <LayoutDashboard /> Applications
        </NavLink>
        <NavLink to="/admin/certificates" onClick={() => setMobile(false)}>
          <Files /> Certificates
        </NavLink>
        <div className="sidebar-bottom">
          <div className="admin-user">
            <span>AD</span>
            <div>
              <b>Administrator</b>
              <small>Live Session</small>
            </div>
          </div>
          <button onClick={logout}>
            <LogOut /> Sign out
          </button>
          <Link to="/" className="public-link">
            ← View public site
          </Link>
        </div>
      </aside>
      <div className="admin-main">
        <header className="admin-top">
          <button className="mobile-toggle" onClick={() => setMobile(!mobile)}>
            <Menu />
          </button>
          <span>
            Administration <ChevronRight size={14} /> <b>Workspace</b>
          </span>
          <span className="admin-avatar">AD</span>
        </header>
        <main className="admin-content">{children}</main>
      </div>
    </div>
  );
}

function AdminApplications() {
  const [apps, setApps] = useState<Application[]>([]);
  const [loading, setLoading] = useState(true);
  const [actionId, setActionId] = useState<string | null>(null);

  async function loadData() {
    setLoading(true);
    try {
      const res = await fetchAdminApplicationsApi();
      if (res.success && Array.isArray(res.applications)) {
        setApps(res.applications);
      } else {
        toast.error(res.message || 'Failed to fetch applications');
      }
    } catch {
      toast.error('Error fetching applications from server');
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadData();
  }, []);

  async function handleApprove(app: Application) {
    const appId = app.applicationId || app.id;
    setActionId(appId);
    try {
      const res = await approveApplicationApi(appId);
      if (res.success) {
        toast.success(`Application approved! Issued ${res.certificateId}`);
        await loadData();
      } else {
        toast.error(res.message || 'Approval failed');
      }
    } catch {
      toast.error('Network error during approval');
    } finally {
      setActionId(null);
    }
  }

  async function handleReject(app: Application) {
    const appId = app.applicationId || app.id;
    const reason = window.prompt('Enter rejection reason (optional):', 'Incomplete residency documents');
    if (reason === null) return; // user cancelled

    setActionId(appId);
    try {
      const res = await rejectApplicationApi(appId, reason);
      if (res.success) {
        toast.success('Application rejected.');
        await loadData();
      } else {
        toast.error(res.message || 'Rejection failed');
      }
    } catch {
      toast.error('Network error during rejection');
    } finally {
      setActionId(null);
    }
  }

  const pending = apps.filter(a => a.status === 'Pending').length;

  return (
    <AdminLayout>
      <div className="admin-page-heading">
        <div>
          <span className="eyebrow">MANAGE RECORDS</span>
          <h1>Applications</h1>
          <p>Review citizen requests and manage their application status in the database.</p>
        </div>
        <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
          <button className="btn btn-outline" onClick={loadData} title="Refresh records">
            <RefreshCw size={14} className={loading ? 'spin' : ''} /> Refresh
          </button>
          <span className="live-tag live-online">
            <i /> DATABASE CONNECTED
          </span>
        </div>
      </div>

      <div className="stats-grid">
        <Stat icon={<ClipboardList />} label="Total applications" value={apps.length} />
        <Stat icon={<Clock3 />} label="Awaiting review" value={pending} />
        <Stat
          icon={<CheckCircle2 />}
          label="Approved"
          value={apps.filter(a => a.status === 'Approved').length}
        />
        <Stat
          icon={<Ban />}
          label="Rejected"
          value={apps.filter(a => a.status === 'Rejected').length}
        />
      </div>

      <div className="table-card">
        <div className="table-heading">
          <div>
            <h2>All applications</h2>
            <p>{apps.length} records in the database</p>
          </div>
          <span className="table-count">{apps.length} TOTAL</span>
        </div>
        <div className="table-scroll">
          {loading ? (
            <div className="empty-state">
              <Loader2 className="spin" size={28} />
              <b>Loading applications from database...</b>
            </div>
          ) : (
            <table>
              <thead>
                <tr>
                  <th>APPLICATION ID</th>
                  <th>APPLICANT</th>
                  <th>PHONE</th>
                  <th>GENDER</th>
                  <th>CITY</th>
                  <th>STATE</th>
                  <th>STATUS</th>
                  <th>ACTION</th>
                </tr>
              </thead>
              <tbody>
                {apps.map(a => {
                  const appId = a.applicationId || a.id;
                  const isProcessing = actionId === appId;
                  return (
                    <tr key={appId}>
                      <td>
                        <b className="mono">{appId}</b>
                        <small className="cell-sub">{dateLabel(a.submittedAt)}</small>
                      </td>
                      <td>
                        <b>{a.name}</b>
                      </td>
                      <td>{a.phone}</td>
                      <td>{a.gender}</td>
                      <td>{a.city}</td>
                      <td>{a.state}</td>
                      <td>
                        <StatusBadge status={a.status} />
                      </td>
                      <td>
                        <div className="table-actions">
                          <button
                            className="mini-btn approve"
                            disabled={a.status !== 'Pending' || isProcessing}
                            onClick={() => handleApprove(a)}
                          >
                            {isProcessing ? 'Processing...' : 'Issue'}
                          </button>
                          <button
                            className="mini-btn reject"
                            disabled={a.status !== 'Pending' || isProcessing}
                            onClick={() => handleReject(a)}
                          >
                            Reject
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          )}
          {!loading && apps.length === 0 && (
            <Empty
              title="No applications yet"
              desc="New citizen requests submitted on the public request page will appear here."
            />
          )}
        </div>
      </div>
      <p className="admin-footnote">
        <ShieldCheck size={14} /> Issuing an approved application automatically creates a verifiable certificate in the database.
      </p>
    </AdminLayout>
  );
}

function Stat({ icon, label, value }: { icon: React.ReactNode; label: string; value: number }) {
  return (
    <div className="stat-card">
      <span>{icon}</span>
      <div>
        <small>{label}</small>
        <b>{value}</b>
      </div>
    </div>
  );
}

function AdminCertificates() {
  const [certs, setCerts] = useState<Certificate[]>([]);
  const [query, setQuery] = useState('');
  const [loading, setLoading] = useState(true);
  const [revokingId, setRevokingId] = useState<string | null>(null);

  async function loadCertificates() {
    setLoading(true);
    try {
      const res = await fetchAdminCertificatesApi();
      if (res.success && Array.isArray(res.certificates)) {
        setCerts(res.certificates);
      } else {
        toast.error(res.message || 'Failed to fetch certificates');
      }
    } catch {
      toast.error('Error fetching certificates from server');
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadCertificates();
  }, []);

  async function handleRevoke(c: Certificate) {
    const certId = c.certificateId || c.id;
    if (c.status === 'Revoked') return;
    if (!window.confirm(`Revoke certificate ${certId}? This updates the status in the database to Revoked.`)) {
      return;
    }

    setRevokingId(certId);
    try {
      const res = await revokeCertificateApi(certId);
      if (res.success) {
        toast.success(`Certificate ${certId} revoked successfully.`);
        await loadCertificates();
      } else {
        toast.error(res.message || 'Revocation failed');
      }
    } catch {
      toast.error('Network error during certificate revocation');
    } finally {
      setRevokingId(null);
    }
  }

  const filtered = certs.filter(c => {
    const certId = c.certificateId || c.id;
    return [certId, c.name, c.phone].some(v => v.toLowerCase().includes(query.toLowerCase()));
  });

  return (
    <AdminLayout>
      <div className="admin-page-heading">
        <div>
          <span className="eyebrow">MANAGE RECORDS</span>
          <h1>Certificates</h1>
          <p>View issued certificates and manage their validity in the database.</p>
        </div>
        <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
          <button className="btn btn-outline" onClick={loadCertificates} title="Refresh certificates">
            <RefreshCw size={14} className={loading ? 'spin' : ''} /> Refresh
          </button>
          <span className="live-tag live-online">
            <i /> DATABASE CONNECTED
          </span>
        </div>
      </div>

      <div className="stats-grid cert-stats">
        <Stat icon={<Files />} label="Total certificates" value={certs.length} />
        <Stat
          icon={<ShieldCheck />}
          label="Valid certificates"
          value={certs.filter(c => c.status === 'Valid').length}
        />
        <Stat
          icon={<Ban />}
          label="Revoked certificates"
          value={certs.filter(c => c.status === 'Revoked').length}
        />
      </div>

      <div className="table-card">
        <div className="table-heading">
          <div>
            <h2>Issued certificates</h2>
            <p>All certificates generated from approved applications</p>
          </div>
          <label className="table-search">
            <Search size={16} />
            <input
              value={query}
              onChange={e => setQuery(e.target.value)}
              placeholder="Search by ID, name, or phone"
            />
          </label>
        </div>
        <div className="table-scroll">
          {loading ? (
            <div className="empty-state">
              <Loader2 className="spin" size={28} />
              <b>Loading certificates from database...</b>
            </div>
          ) : (
            <table>
              <thead>
                <tr>
                  <th>CERTIFICATE ID</th>
                  <th>HOLDER</th>
                  <th>PHONE</th>
                  <th>CITY</th>
                  <th>STATE</th>
                  <th>ISSUED ON</th>
                  <th>STATUS</th>
                  <th>ACTION</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map(c => {
                  const certId = c.certificateId || c.id;
                  const isRevoking = revokingId === certId;
                  return (
                    <tr key={certId}>
                      <td>
                        <b className="mono">{certId}</b>
                      </td>
                      <td>
                        <b>{c.name}</b>
                      </td>
                      <td>{c.phone}</td>
                      <td>{c.city}</td>
                      <td>{c.state}</td>
                      <td>{dateLabel(c.issuedOn || c.issuedAt)}</td>
                      <td>
                        <StatusBadge status={c.status} />
                      </td>
                      <td>
                        <button
                          className="mini-btn revoke"
                          disabled={c.status === 'Revoked' || isRevoking}
                          onClick={() => handleRevoke(c)}
                        >
                          {isRevoking ? 'Revoking...' : c.status === 'Revoked' ? 'Revoked' : 'Revoke'}
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          )}
          {!loading && filtered.length === 0 && (
            <Empty
              title="No certificates found"
              desc={
                query
                  ? 'Try a different search term.'
                  : 'Issued certificates will appear here after an application is approved.'
              }
            />
          )}
        </div>
      </div>
      <p className="admin-footnote">
        <ShieldCheck size={14} /> Revoked certificates remain searchable and display their revoked status publicly.
      </p>
    </AdminLayout>
  );
}

function Empty({ title, desc }: { title: string; desc: string }) {
  return (
    <div className="empty-state">
      <span>
        <Files />
      </span>
      <b>{title}</b>
      <p>{desc}</p>
    </div>
  );
}

export default function App() {
  return (
    <>
      <Toaster
        position="top-right"
        toastOptions={{ duration: 3500, style: { borderRadius: '12px', fontSize: '14px' } }}
      />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/request" element={<RequestPage />} />
        <Route path="/track" element={<LookupPage kind="track" />} />
        <Route path="/verify" element={<LookupPage kind="verify" />} />
        <Route path="/admin/login" element={<AdminLogin />} />
        <Route path="/admin/applications" element={<AdminApplications />} />
        <Route path="/admin/certificates" element={<AdminCertificates />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </>
  );
}
