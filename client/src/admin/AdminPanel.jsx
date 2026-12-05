import { useCallback, useEffect, useMemo, useState } from 'react'
import {
  Activity, ArrowDownToLine, ArrowLeft, BadgeIndianRupee, ChevronRight, ClipboardList,
  HeartHandshake, LayoutDashboard, Leaf, LogOut, Mail, MessageSquare, RefreshCw,
  Search, Settings, ShieldCheck, Trash2, Users, Wallet, X,
} from 'lucide-react'
import { Link, Navigate, NavLink, Route, Routes, useNavigate } from 'react-router-dom'
import api from '../api'
import { buildDonationWorkbook, downloadBlob } from './exportXlsx'
import './admin.css'

const formatDate = (value) => value ? new Date(value).toLocaleString('en-IN', { dateStyle: 'medium', timeStyle: 'short' }) : '—'
const formatMoney = (value) => new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(Number(value || 0))
const missionLabel = (value) => ({ general: 'General', education: 'Education', rivers: 'River cleanliness', gaushala: 'Gaushala' }[value] || value || 'General')
const statusLabel = (value) => ({ 'in-progress': 'In progress', reviewing: 'Reviewing', contacted: 'Contacted', accepted: 'Accepted', resolved: 'Resolved', received: 'Received', cancelled: 'Cancelled', enquiry: 'Enquiry', new: 'New', closed: 'Closed' }[value] || value || 'New')
const getAdminUser = () => {
  try { return JSON.parse(localStorage.getItem('nsyu_admin_user') || '{}') } catch { return {} }
}

function AdminPanel() {
  const navigate = useNavigate()
  const token = localStorage.getItem('nsyu_admin_token')
  const admin = useMemo(getAdminUser, [])

  const logout = () => {
    localStorage.removeItem('nsyu_admin_token')
    localStorage.removeItem('nsyu_admin_user')
    navigate('/admin/login', { replace: true })
  }

  if (!token) return <Navigate to="/admin/login" replace />

  return (
    <div className="admin-app-shell">
      <aside className="admin-sidebar">
        <Link to="/" className="admin-sidebar-brand">
          <span className="admin-brand-mark"><Leaf size={23} /></span>
          <span><strong>Nayi Soch</strong><small>FOUNDATION ADMIN</small></span>
        </Link>

        <div className="admin-sidebar-label">WORKSPACE</div>
        <nav className="admin-side-nav">
          <NavLink to="/admin" end><LayoutDashboard size={18} /> Overview</NavLink>
          <NavLink to="/admin/enquiries"><MessageSquare size={18} /> Enquiries</NavLink>
          <NavLink to="/admin/donations"><Wallet size={18} /> Donations</NavLink>
          <NavLink to="/admin/volunteers"><HeartHandshake size={18} /> Volunteers</NavLink>
          <NavLink to="/admin/security"><Settings size={18} /> Security</NavLink>
        </nav>

        <div className="admin-sidebar-bottom">
          <div className="admin-sidebar-label">ACCOUNT</div>
          <button type="button" onClick={logout}><LogOut size={18} /> Sign out</button>
          <div className="admin-user-card">
            <span className="admin-user-avatar">{(admin.name || 'A').slice(0, 1).toUpperCase()}</span>
            <span><strong>{admin.name || 'Administrator'}</strong><small>{admin.username || 'Admin account'}</small></span>
          </div>
        </div>
      </aside>

      <div className="admin-main-area">
        <header className="admin-topbar">
          <div className="admin-topbar-mobile-brand"><span className="admin-brand-mark"><Leaf size={19} /></span><strong>Nayi Soch Admin</strong></div>
          <div className="admin-topbar-breadcrumb"><span>Workspace</span><ChevronRight size={14} /><strong>Administration</strong></div>
          <div className="admin-topbar-right"><span className="admin-secure-indicator"><ShieldCheck size={15} /> Secure session</span><Link to="/" target="_blank" rel="noreferrer"><ArrowLeft size={15} /> View website</Link><button className="admin-mobile-logout" type="button" onClick={logout}><LogOut size={15} /> Sign out</button></div>
        </header>
        <main className="admin-content">
          <Routes>
            <Route index element={<DashboardPage />} />
            <Route path="enquiries" element={<EnquiriesPage />} />
            <Route path="donations" element={<DonationsPage />} />
            <Route path="volunteers" element={<VolunteersPage />} />
            <Route path="security" element={<SecurityPage onPasswordChanged={logout} />} />
            <Route path="*" element={<Navigate to="/admin" replace />} />
          </Routes>
        </main>
        <footer className="admin-footer">Nayi Soch Ki Nayi Udaan Foundation <span>•</span> Administration workspace</footer>
      </div>
    </div>
  )
}

function PageHeading({ eyebrow, title, description, action }) {
  return (
    <div className="admin-page-heading">
      <div><span className="admin-eyebrow">{eyebrow}</span><h1>{title}</h1>{description && <p>{description}</p>}</div>
      {action && <div className="admin-heading-action">{action}</div>}
    </div>
  )
}

function Alert({ children, type = 'success', onClose }) {
  if (!children) return null
  return <div className={`admin-alert admin-alert-${type}`} role="status">{children}{onClose && <button type="button" onClick={onClose} aria-label="Dismiss"><X size={15} /></button>}</div>
}

function DashboardPage() {
  const [data, setData] = useState(null)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(true)

  const load = useCallback(async () => {
    setLoading(true)
    setError('')
    try {
      const response = await api.get('/admin/dashboard')
      setData(response.data)
    } catch (requestError) {
      setError(requestError.response?.data?.message || 'Could not load dashboard information.')
    } finally { setLoading(false) }
  }, [])

  useEffect(() => { load() }, [load])
  const counts = data?.counts || {}

  const cards = [
    { label: 'Total enquiries', value: counts.contacts ?? '—', note: `${counts.newContacts || 0} need attention`, icon: MessageSquare, tone: 'green' },
    { label: 'Donation enquiries', value: counts.donations ?? '—', note: `${counts.receivedDonations || 0} marked received`, icon: Wallet, tone: 'gold' },
    { label: 'Volunteer applications', value: counts.volunteers ?? '—', note: `${counts.newVolunteers || 0} new applications`, icon: HeartHandshake, tone: 'blue' },
    { label: 'Verified contributions', value: formatMoney(counts.receivedTotal), note: 'Admin-verified records only', icon: BadgeIndianRupee, tone: 'purple' },
  ]

  return <>
    <PageHeading eyebrow="FOUNDATION OVERVIEW" title="Dashboard overview." description="A clear view of the enquiries, supporters and contributions coming through your website." action={<button className="admin-outline-button" onClick={load} disabled={loading}><RefreshCw size={15} className={loading ? 'admin-spin' : ''} /> Refresh</button>} />
    {error && <Alert type="error">{error}</Alert>}
    <div className="admin-stat-grid">
      {cards.map(({ label, value, note, icon: Icon, tone }) => <article className="admin-stat-card" key={label}>
        <div className={`admin-stat-icon ${tone}`}><Icon size={19} /></div>
        <span className="admin-stat-label">{label}</span>
        <strong>{value}</strong>
        <small>{note}</small>
      </article>)}
    </div>

    <div className="admin-dashboard-grid">
      <section className="admin-panel-card admin-recent-card">
        <div className="admin-card-heading"><div><span className="admin-eyebrow">LATEST UPDATES</span><h2>Recent activity</h2></div><Activity size={19} /></div>
        {loading ? <div className="admin-empty-state">Loading recent activity…</div> : data?.recentActivity?.length ? <div className="admin-activity-list">
          {data.recentActivity.map((item) => {
            const typeLabel = item.recordType === 'donation' ? 'Donation enquiry' : item.recordType === 'volunteer' ? 'Volunteer application' : 'Website enquiry'
            const Icon = item.recordType === 'donation' ? Wallet : item.recordType === 'volunteer' ? Users : Mail
            return <div className="admin-activity-item" key={`${item.recordType}-${item._id}`}>
              <span className="admin-activity-icon"><Icon size={17} /></span>
              <div><strong>{item.name || 'Website submission'}</strong><p>{typeLabel}{item.recordType === 'donation' ? ` · ${formatMoney(item.amount)}` : item.subject ? ` · ${item.subject}` : ''}</p></div>
              <time>{formatDate(item.createdAt)}</time>
            </div>
          })}
        </div> : <div className="admin-empty-state"><ClipboardList size={25} /><strong>No activity yet</strong><span>New website submissions will appear here.</span></div>}
      </section>

      <section className="admin-panel-card admin-quick-card">
        <div className="admin-card-heading"><div><span className="admin-eyebrow">QUICK ACCESS</span><h2>Manage records</h2></div><LayoutDashboard size={19} /></div>
        <Link to="/admin/enquiries" className="admin-quick-link"><span className="admin-quick-icon"><MessageSquare size={18} /></span><span><strong>Review enquiries</strong><small>Read and update incoming messages</small></span><ChevronRight size={17} /></Link>
        <Link to="/admin/donations" className="admin-quick-link"><span className="admin-quick-icon gold"><Wallet size={18} /></span><span><strong>Donation register</strong><small>Track pledges and export Excel</small></span><ChevronRight size={17} /></Link>
        <Link to="/admin/volunteers" className="admin-quick-link"><span className="admin-quick-icon blue"><HeartHandshake size={18} /></span><span><strong>Volunteer applications</strong><small>Review people who want to help</small></span><ChevronRight size={17} /></Link>
      </section>
    </div>
    <div className="admin-notice"><ShieldCheck size={19} /><p><strong>Donation transparency:</strong> Website donation submissions are enquiries, not payments. Only mark a contribution as received after independently verifying the bank entry or receipt and recording its reference.</p></div>
  </>
}

function useAdminRecords(endpoint, status, search) {
  const [records, setRecords] = useState([])
  const [total, setTotal] = useState(0)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const load = useCallback(async () => {
    setLoading(true)
    setError('')
    try {
      const response = await api.get(endpoint, { params: { status, q: search, limit: 300 } })
      setRecords(response.data.items || [])
      setTotal(response.data.total ?? response.data.items?.length ?? 0)
    } catch (requestError) {
      setError(requestError.response?.data?.message || 'Could not load records.')
    } finally { setLoading(false) }
  }, [endpoint, status, search])
  useEffect(() => { load() }, [load])
  return { records, setRecords, total, loading, error, setError, load }
}

function RecordsToolbar({ search, setSearch, status, setStatus, statuses, onSearch, onRefresh, loading }) {
  return <div className="admin-toolbar">
    <form className="admin-search" onSubmit={(event) => { event.preventDefault(); onSearch() }}>
      <Search size={17} /><input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search name, email or details…" /><button type="submit">Search</button>
    </form>
    <div className="admin-toolbar-right">
      <select aria-label="Filter by status" value={status} onChange={(event) => setStatus(event.target.value)}>
        <option value="all">All statuses</option>{statuses.map((item) => <option key={item.value} value={item.value}>{item.label}</option>)}
      </select>
      <button className="admin-icon-button" type="button" onClick={onRefresh} disabled={loading} title="Refresh"><RefreshCw size={16} className={loading ? 'admin-spin' : ''} /></button>
    </div>
  </div>
}

function StatusBadge({ status }) {
  return <span className={`admin-status-badge status-${String(status || 'new').replace(/[^a-z-]/g, '')}`}>{statusLabel(status)}</span>
}

function RecordModal({ record, onClose, kind }) {
  if (!record) return null
  return <div className="admin-modal-backdrop" onMouseDown={(event) => { if (event.target === event.currentTarget) onClose() }}>
    <section className="admin-modal" role="dialog" aria-modal="true" aria-label="Submission details">
      <div className="admin-modal-heading"><div><span className="admin-eyebrow">SUBMISSION DETAILS</span><h2>{record.name}</h2></div><button className="admin-icon-button" onClick={onClose} aria-label="Close"><X size={18} /></button></div>
      <div className="admin-detail-grid">
        <div><small>Email</small><strong>{record.email || '—'}</strong></div>
        <div><small>Phone</small><strong>{record.phone || '—'}</strong></div>
        <div><small>Submitted</small><strong>{formatDate(record.createdAt)}</strong></div>
        <div><small>Record type</small><strong>{kind}</strong></div>
        {record.subject && <div className="full"><small>Subject</small><strong>{record.subject}</strong></div>}
        {record.interest && <div><small>Area of interest</small><strong>{record.interest}</strong></div>}
        {record.availability && <div><small>Availability</small><strong>{record.availability}</strong></div>}
        {record.amount !== undefined && <div><small>Contribution pledge</small><strong>{formatMoney(record.amount)}</strong></div>}
        {record.mission && <div><small>Purpose</small><strong>{missionLabel(record.mission)}</strong></div>}
        {record.paymentReference && <div><small>Payment reference</small><strong>{record.paymentReference}</strong></div>}
        <div className="full"><small>Message</small><p>{record.message || 'No message provided.'}</p></div>
        {record.adminNote && <div className="full"><small>Internal note</small><p>{record.adminNote}</p></div>}
      </div>
      <div className="admin-modal-footer"><StatusBadge status={record.status} /><button className="admin-primary-button" onClick={onClose}>Close details</button></div>
    </section>
  </div>
}

function EnquiriesPage() {
  const [searchDraft, setSearchDraft] = useState('')
  const [search, setSearch] = useState('')
  const [status, setStatus] = useState('all')
  const [selected, setSelected] = useState(null)
  const [notice, setNotice] = useState('')
  const { records, setRecords, total, loading, error, setError, load } = useAdminRecords('/admin/contacts', status, search)

  const updateStatus = async (id, nextStatus) => {
    try {
      const response = await api.patch(`/admin/contacts/${id}`, { status: nextStatus })
      setRecords((current) => current.map((item) => item._id === id ? response.data : item))
      setNotice('Enquiry status updated.')
    } catch (requestError) { setError(requestError.response?.data?.message || 'Could not update enquiry.') }
  }

  const remove = async (item) => {
    if (!window.confirm(`Delete the enquiry from ${item.name}? This cannot be undone.`)) return
    try {
      await api.delete(`/admin/contacts/${item._id}`)
      setRecords((current) => current.filter((record) => record._id !== item._id))
      setNotice('Enquiry deleted.')
    } catch (requestError) { setError(requestError.response?.data?.message || 'Could not delete enquiry.') }
  }

  return <>
    <PageHeading eyebrow="INCOMING MESSAGES" title="Manage enquiries" description="Review messages sent through the website and keep track of follow-ups." action={<span className="admin-total-chip"><MessageSquare size={15} /> {total} records</span>} />
    <Alert>{notice}</Alert><Alert type="error">{error}</Alert>
    <section className="admin-panel-card admin-table-card">
      <RecordsToolbar search={searchDraft} setSearch={setSearchDraft} status={status} setStatus={setStatus} statuses={[{ value: 'new', label: 'New' }, { value: 'in-progress', label: 'In progress' }, { value: 'resolved', label: 'Resolved' }]} onSearch={() => setSearch(searchDraft.trim())} onRefresh={load} loading={loading} />
      {loading ? <div className="admin-empty-state">Loading enquiries…</div> : records.length ? <div className="admin-table-wrap"><table className="admin-table"><thead><tr><th>Person</th><th>Subject & message</th><th>Received</th><th>Status</th><th>Actions</th></tr></thead><tbody>
        {records.map((item) => <tr key={item._id}>
          <td><strong>{item.name}</strong><span>{item.email}</span>{item.phone && <small>{item.phone}</small>}</td>
          <td><strong>{item.subject || 'General enquiry'}</strong><span className="admin-message-preview">{item.message || '—'}</span></td>
          <td className="admin-date-cell">{formatDate(item.createdAt)}</td>
          <td><select className="admin-status-select" value={item.status || 'new'} onChange={(event) => updateStatus(item._id, event.target.value)}><option value="new">New</option><option value="in-progress">In progress</option><option value="resolved">Resolved</option></select></td>
          <td><div className="admin-row-actions"><button className="admin-text-button" onClick={() => setSelected(item)}>View</button><button className="admin-danger-icon" onClick={() => remove(item)} title="Delete enquiry"><Trash2 size={16} /></button></div></td>
        </tr>)}
      </tbody></table></div> : <div className="admin-empty-state"><Mail size={26} /><strong>No enquiries found</strong><span>Website contact form submissions will appear here.</span></div>}
    </section>
    {selected && <RecordModal record={selected} onClose={() => setSelected(null)} kind="Website enquiry" />}
  </>
}

function DonationsPage() {
  const [searchDraft, setSearchDraft] = useState('')
  const [search, setSearch] = useState('')
  const [status, setStatus] = useState('all')
  const [selected, setSelected] = useState(null)
  const [notice, setNotice] = useState('')
  const [exporting, setExporting] = useState(false)
  const { records, setRecords, total, loading, error, setError, load } = useAdminRecords('/admin/donations', status, search)

  const updateStatus = async (item, nextStatus) => {
    let paymentReference = item.paymentReference || ''
    if (nextStatus === 'received' && !paymentReference) {
      paymentReference = window.prompt('Enter the verified bank reference / receipt number. Do not mark a pledge as received until funds are independently verified.') || ''
      if (!paymentReference.trim()) return
    }
    try {
      const response = await api.patch(`/admin/donations/${item._id}`, { status: nextStatus, paymentReference })
      setRecords((current) => current.map((record) => record._id === item._id ? response.data : record))
      setNotice(nextStatus === 'received' ? 'Contribution marked as received with a reference.' : 'Donation record updated.')
    } catch (requestError) { setError(requestError.response?.data?.message || 'Could not update donation record.') }
  }

  const remove = async (item) => {
    if (!window.confirm(`Delete the donation enquiry from ${item.name}? This cannot be undone.`)) return
    try {
      await api.delete(`/admin/donations/${item._id}`)
      setRecords((current) => current.filter((record) => record._id !== item._id))
      setNotice('Donation record deleted.')
    } catch (requestError) { setError(requestError.response?.data?.message || 'Could not delete donation record.') }
  }

  const exportExcel = async () => {
    setExporting(true)
    setError('')
    try {
      const first = await api.get('/admin/donations', { params: { limit: 500, page: 1, status: 'all' } })
      const allRecords = [...(first.data.items || [])]
      const pages = Math.ceil((first.data.total || 0) / 500)
      if (pages > 1) {
        const remaining = await Promise.all(Array.from({ length: pages - 1 }, (_, index) => api.get('/admin/donations', { params: { limit: 500, page: index + 2, status: 'all' } })))
        remaining.forEach((response) => allRecords.push(...(response.data.items || [])))
      }
      const rows = [
        ['Donation ID', 'Date submitted', 'Donor name', 'Email', 'Phone', 'Amount (INR)', 'Purpose', 'Status', 'Anonymous request', 'Payment reference', 'Received date', 'Message'],
        ...allRecords.map((item) => [
          item._id,
          formatDate(item.createdAt),
          item.name,
          item.email,
          item.phone || '',
          Number(item.amount || 0),
          missionLabel(item.mission),
          statusLabel(item.status),
          item.anonymous ? 'Yes' : 'No',
          item.paymentReference || item.transactionId || '',
          item.receivedAt ? formatDate(item.receivedAt) : '',
          item.message || '',
        ]),
      ]
      const blob = buildDonationWorkbook(rows)
      downloadBlob(blob, `nayi-soch-donation-register-${new Date().toISOString().slice(0, 10)}.xlsx`)
      setNotice(`Excel file prepared with ${allRecords.length} donation record(s).`)
    } catch (requestError) { setError(requestError.response?.data?.message || 'Could not export donation records.') }
    finally { setExporting(false) }
  }

  return <>
    <PageHeading eyebrow="DONOR RECORDS" title="Manage donations" description="Track donation enquiries, verify contributions received outside the website and export the complete register." action={<button className="admin-primary-button" onClick={exportExcel} disabled={exporting}><ArrowDownToLine size={16} /> {exporting ? 'Preparing Excel…' : 'Download Excel'}</button>} />
    <Alert>{notice}</Alert><Alert type="error">{error}</Alert>
    <div className="admin-donation-warning"><Wallet size={18} /><p><strong>Payment status:</strong> A website submission is only a pledge/enquiry. Use “Received” only after verifying an actual contribution and adding its bank reference or receipt number.</p></div>
    <section className="admin-panel-card admin-table-card">
      <RecordsToolbar search={searchDraft} setSearch={setSearchDraft} status={status} setStatus={setStatus} statuses={[{ value: 'enquiry', label: 'Enquiry' }, { value: 'contacted', label: 'Contacted' }, { value: 'received', label: 'Received' }, { value: 'cancelled', label: 'Cancelled' }]} onSearch={() => setSearch(searchDraft.trim())} onRefresh={load} loading={loading} />
      {loading ? <div className="admin-empty-state">Loading donation records…</div> : records.length ? <div className="admin-table-wrap"><table className="admin-table"><thead><tr><th>Donor</th><th>Contribution</th><th>Purpose</th><th>Submitted</th><th>Status</th><th>Actions</th></tr></thead><tbody>
        {records.map((item) => <tr key={item._id}>
          <td><strong>{item.name}</strong><span>{item.email}</span>{item.phone && <small>{item.phone}</small>}</td>
          <td><strong className="admin-money-cell">{formatMoney(item.amount)}</strong>{item.anonymous && <small>Anonymous request</small>}</td>
          <td>{missionLabel(item.mission)}</td>
          <td className="admin-date-cell">{formatDate(item.createdAt)}</td>
          <td><select className="admin-status-select" value={item.status || 'enquiry'} onChange={(event) => updateStatus(item, event.target.value)}><option value="enquiry">Enquiry</option><option value="contacted">Contacted</option><option value="received">Received</option><option value="cancelled">Cancelled</option></select>{item.paymentReference && <small className="admin-reference-hint">Ref: {item.paymentReference}</small>}</td>
          <td><div className="admin-row-actions"><button className="admin-text-button" onClick={() => setSelected(item)}>View</button><button className="admin-danger-icon" onClick={() => remove(item)} title="Delete donation record"><Trash2 size={16} /></button></div></td>
        </tr>)}
      </tbody></table></div> : <div className="admin-empty-state"><Wallet size={26} /><strong>No donation records found</strong><span>Donation enquiries submitted from the website will appear here.</span></div>}
    </section>
    {selected && <RecordModal record={selected} onClose={() => setSelected(null)} kind="Donation enquiry" />}
  </>
}

function VolunteersPage() {
  const [searchDraft, setSearchDraft] = useState('')
  const [search, setSearch] = useState('')
  const [status, setStatus] = useState('all')
  const [selected, setSelected] = useState(null)
  const [notice, setNotice] = useState('')
  const { records, setRecords, total, loading, error, setError, load } = useAdminRecords('/admin/volunteers', status, search)

  const updateStatus = async (id, nextStatus) => {
    try {
      const response = await api.patch(`/admin/volunteers/${id}`, { status: nextStatus })
      setRecords((current) => current.map((item) => item._id === id ? response.data : item))
      setNotice('Volunteer application updated.')
    } catch (requestError) { setError(requestError.response?.data?.message || 'Could not update volunteer application.') }
  }

  const remove = async (item) => {
    if (!window.confirm(`Delete the volunteer application from ${item.name}? This cannot be undone.`)) return
    try {
      await api.delete(`/admin/volunteers/${item._id}`)
      setRecords((current) => current.filter((record) => record._id !== item._id))
      setNotice('Volunteer application deleted.')
    } catch (requestError) { setError(requestError.response?.data?.message || 'Could not delete volunteer application.') }
  }

  return <>
    <PageHeading eyebrow="COMMUNITY PARTICIPATION" title="Manage volunteers" description="Review people who have offered their time, skills and experience to the Foundation." action={<span className="admin-total-chip"><HeartHandshake size={15} /> {total} applications</span>} />
    <Alert>{notice}</Alert><Alert type="error">{error}</Alert>
    <section className="admin-panel-card admin-table-card">
      <RecordsToolbar search={searchDraft} setSearch={setSearchDraft} status={status} setStatus={setStatus} statuses={[{ value: 'new', label: 'New' }, { value: 'reviewing', label: 'Reviewing' }, { value: 'contacted', label: 'Contacted' }, { value: 'accepted', label: 'Accepted' }, { value: 'closed', label: 'Closed' }]} onSearch={() => setSearch(searchDraft.trim())} onRefresh={load} loading={loading} />
      {loading ? <div className="admin-empty-state">Loading volunteer applications…</div> : records.length ? <div className="admin-table-wrap"><table className="admin-table"><thead><tr><th>Applicant</th><th>Interest</th><th>Availability</th><th>Submitted</th><th>Status</th><th>Actions</th></tr></thead><tbody>
        {records.map((item) => <tr key={item._id}>
          <td><strong>{item.name}</strong><span>{item.email}</span>{item.phone && <small>{item.phone}</small>}</td>
          <td>{item.interest || 'General volunteering'}<span className="admin-message-preview">{item.message || ''}</span></td>
          <td>{item.availability || 'Not specified'}</td>
          <td className="admin-date-cell">{formatDate(item.createdAt)}</td>
          <td><select className="admin-status-select" value={item.status || 'new'} onChange={(event) => updateStatus(item._id, event.target.value)}><option value="new">New</option><option value="reviewing">Reviewing</option><option value="contacted">Contacted</option><option value="accepted">Accepted</option><option value="closed">Closed</option></select></td>
          <td><div className="admin-row-actions"><button className="admin-text-button" onClick={() => setSelected(item)}>View</button><button className="admin-danger-icon" onClick={() => remove(item)} title="Delete application"><Trash2 size={16} /></button></div></td>
        </tr>)}
      </tbody></table></div> : <div className="admin-empty-state"><Users size={26} /><strong>No volunteer applications found</strong><span>Get Involved form submissions will appear here.</span></div>}
    </section>
    {selected && <RecordModal record={selected} onClose={() => setSelected(null)} kind="Volunteer application" />}
  </>
}

function SecurityPage({ onPasswordChanged }) {
  const [form, setForm] = useState({ currentPassword: '', newPassword: '', confirmPassword: '' })
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const [loading, setLoading] = useState(false)
  const update = (field, value) => setForm((current) => ({ ...current, [field]: value }))

  const submit = async (event) => {
    event.preventDefault()
    setError('')
    setSuccess('')
    if (form.newPassword.length < 8) return setError('New password must contain at least 8 characters.')
    if (form.newPassword !== form.confirmPassword) return setError('New password and confirmation do not match.')
    setLoading(true)
    try {
      const response = await api.post('/admin/change-password', { currentPassword: form.currentPassword, newPassword: form.newPassword })
      setSuccess(response.data.message || 'Password updated.')
      setForm({ currentPassword: '', newPassword: '', confirmPassword: '' })
      window.setTimeout(onPasswordChanged, 1400)
    } catch (requestError) { setError(requestError.response?.data?.message || 'Could not update password.') }
    finally { setLoading(false) }
  }

  return <>
    <PageHeading eyebrow="ACCOUNT PROTECTION" title="Security settings" description="Change the administrator password. You will be signed out after a successful password update." />
    <section className="admin-panel-card admin-security-card">
      <div className="admin-security-intro"><span className="admin-security-icon"><ShieldCheck size={23} /></span><div><h2>Change admin password</h2><p>Use a strong, unique password that is not shared with other accounts.</p></div></div>
      <form className="admin-security-form" onSubmit={submit}>
        <label>Current password<input type="password" autoComplete="current-password" value={form.currentPassword} onChange={(event) => update('currentPassword', event.target.value)} required /></label>
        <label>New password<input type="password" autoComplete="new-password" minLength={8} value={form.newPassword} onChange={(event) => update('newPassword', event.target.value)} required /><small>At least 8 characters. A longer passphrase is recommended.</small></label>
        <label>Confirm new password<input type="password" autoComplete="new-password" minLength={8} value={form.confirmPassword} onChange={(event) => update('confirmPassword', event.target.value)} required /></label>
        {error && <Alert type="error">{error}</Alert>}{success && <Alert>{success}</Alert>}
        <button className="admin-primary-button" type="submit" disabled={loading}><ShieldCheck size={16} /> {loading ? 'Updating…' : 'Update password'}</button>
      </form>
    </section>
  </>
}

export default AdminPanel
