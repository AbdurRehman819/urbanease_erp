import React, { useState } from 'react';
import { Eye, EyeOff, Lock, User, Sun, Moon, ShieldCheck, Boxes, Factory, Receipt, Wallet, ArrowRight } from 'lucide-react';
import { api } from '../api/client';

export default function LoginPage({ onLogin, theme, onToggleTheme }) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const res = await api.post('/auth/login', { username, password });
      onLogin(res.user);
    } catch (err) {
      setError(err.message || 'Sign in failed');
    } finally {
      setLoading(false);
    }
  }

  function fillDefaults() {
    setUsername('admin');
    setPassword('urbanease123');
    setError('');
  }

  return (
    <div className="login-shell">
      <button
        type="button"
        className="login-theme-btn"
        onClick={onToggleTheme}
        title={theme === 'light' ? 'Switch to Dark Mode' : 'Switch to Light Mode'}
      >
        {theme === 'light' ? <Moon size={16} /> : <Sun size={16} />}
        <span>{theme === 'light' ? 'Dark Mode' : 'Light Mode'}</span>
      </button>

      <div className="login-card">
        <div className="login-brand-panel">
          <div className="login-brand-orb login-orb-1" />
          <div className="login-brand-orb login-orb-2" />
          <div className="login-brand-top">
            <img
              src="/urbanease-logo-white.png"
              alt="Urbanease Footwear"
              className="login-logo-white"
            />
            <div className="login-brand-badge">
              <ShieldCheck size={14} />
              <span>Urbanease ERP · v2.0</span>
            </div>
            <h1>Urbanease Footwear</h1>
            <p>
              Complete factory operations platform — from raw uppers, insoles &amp; fixed assets to
              strobel, production packing, gate-pass billing, and accounts.
            </p>
          </div>

          <div className="login-feature-list">
            <div className="login-feature-item">
              <div className="login-feature-icon"><Boxes size={16} /></div>
              <div>
                <strong>Inventory &amp; Fixed Assets</strong>
                <span>Raw materials, insoles, chemicals &amp; factory equipment</span>
              </div>
            </div>
            <div className="login-feature-item">
              <div className="login-feature-icon"><Factory size={16} /></div>
              <div>
                <strong>Strobel &amp; Carton Packing</strong>
                <span>Regular cartons, cut-size cartons &amp; separate loose pairs</span>
              </div>
            </div>
            <div className="login-feature-item">
              <div className="login-feature-icon"><Receipt size={16} /></div>
              <div>
                <strong>Gate-Pass Sales &amp; Billing</strong>
                <span>Party dispatch, multi-grade sales, gifts &amp; printable invoices</span>
              </div>
            </div>
            <div className="login-feature-item">
              <div className="login-feature-icon"><Wallet size={16} /></div>
              <div>
                <strong>Accounts &amp; Finance</strong>
                <span>Customer/vendor ledgers, daily expenses &amp; payroll</span>
              </div>
            </div>
          </div>

          <div className="login-brand-footer">
            © {new Date().getFullYear()} Urbanease Footwear · Internal Factory ERP
          </div>
        </div>

        <div className="login-form-panel">
          <div className="login-form-header">
            <img
              src={theme === 'dark' ? '/urbanease-logo-white.png' : '/urbanease-logo-blue.png'}
              alt="Urbanease Footwear"
              className="login-logo-inline"
            />
            <div className="login-welcome-pill">Factory Portal Access</div>
            <h2>Welcome back</h2>
            <p>Sign in with your operator or administrator account to continue.</p>
          </div>

          {error && (
            <div className="login-error" role="alert">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="login-form">
            <div className="login-field">
              <label htmlFor="erp-username">Username</label>
              <div className="login-input-wrap">
                <User size={16} className="login-input-icon" />
                <input
                  id="erp-username"
                  type="text"
                  autoComplete="username"
                  placeholder="Enter username"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  required
                />
              </div>
            </div>

            <div className="login-field">
              <label htmlFor="erp-password">Password</label>
              <div className="login-input-wrap">
                <Lock size={16} className="login-input-icon" />
                <input
                  id="erp-password"
                  type={showPass ? 'text' : 'password'}
                  autoComplete="current-password"
                  placeholder="Enter password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
                <button
                  type="button"
                  className="login-eye-btn"
                  onClick={() => setShowPass((v) => !v)}
                  aria-label={showPass ? 'Hide password' : 'Show password'}
                >
                  {showPass ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>

            <button type="submit" className="login-submit-btn" disabled={loading}>
              <span>{loading ? 'Signing in...' : 'Sign In to Workspace'}</span>
              {!loading && <ArrowRight size={16} />}
            </button>
          </form>

          <div className="login-creds-box">
            <div>
              <div className="login-creds-title">Default Credentials</div>
              <div className="login-creds-row">
                <span>Username: <code>admin</code></span>
                <span>Password: <code>urbanease123</code></span>
              </div>
            </div>
            <button type="button" className="login-fill-btn" onClick={fillDefaults}>
              Auto-fill
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
