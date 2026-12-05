import { useState } from 'react'
import { Link, Navigate, useNavigate } from 'react-router-dom'
import { ArrowLeft, Eye, EyeOff, Leaf, LockKeyhole, ShieldCheck } from 'lucide-react'
import api from '../api'
import './admin.css'

export default function AdminLogin() {
  const navigate = useNavigate()
  const [loginId, setLoginId] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  if (localStorage.getItem('nsyu_admin_token')) return <Navigate to="/admin" replace />

  const handleSubmit = async (event) => {
    event.preventDefault()
    setError('')
    setLoading(true)
    try {
      const response = await api.post('/auth/login', { loginId, password })
      localStorage.setItem('nsyu_admin_token', response.data.token)
      localStorage.setItem('nsyu_admin_user', JSON.stringify(response.data.admin || {}))
      navigate('/admin', { replace: true })
    } catch (requestError) {
      setError(requestError.response?.data?.message || 'Unable to sign in. Please check that the API server is running.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <main className="admin-login-page">
      <div className="admin-login-backdrop" />
      <Link to="/" className="admin-login-back"><ArrowLeft size={17} /> Back to website</Link>
      <section className="admin-login-card">
        <div className="admin-login-brand">
          <span className="admin-brand-mark"><Leaf size={25} /></span>
          <div>
            <strong>Nayi Soch Ki Nayi Udaan</strong>
            <small>FOUNDATION ADMINISTRATION</small>
          </div>
        </div>
        <div className="admin-login-icon"><ShieldCheck size={25} /></div>
        <span className="admin-eyebrow">RESTRICTED ACCESS</span>
        <h1>Welcome back.</h1>
        <p className="admin-login-description">Sign in to manage enquiries, donation records and volunteer applications.</p>

        <form onSubmit={handleSubmit} className="admin-login-form">
          <label htmlFor="admin-login-id">Login ID</label>
          <input
            id="admin-login-id"
            type="text"
            autoComplete="username"
            placeholder="Enter your admin ID"
            value={loginId}
            onChange={(event) => setLoginId(event.target.value)}
            required
          />

          <label htmlFor="admin-login-password">Password</label>
          <div className="admin-password-field">
            <input
              id="admin-login-password"
              type={showPassword ? 'text' : 'password'}
              autoComplete="current-password"
              placeholder="Enter your password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              required
            />
            <button type="button" onClick={() => setShowPassword((visible) => !visible)} aria-label={showPassword ? 'Hide password' : 'Show password'}>
              {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
          </div>

          {error && <div className="admin-alert admin-alert-error" role="alert">{error}</div>}
          <button type="submit" className="admin-primary-button admin-login-submit" disabled={loading}>
            <LockKeyhole size={17} /> {loading ? 'Signing in…' : 'Sign in to Admin Panel'}
          </button>
        </form>
        <div className="admin-login-footnote">Authorised Foundation administrators only. Your session expires automatically after 8 hours.</div>
      </section>
      <div className="admin-login-footer">© {new Date().getFullYear()} Nayi Soch Ki Nayi Udaan Foundation</div>
    </main>
  )
}
