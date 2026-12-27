import React, { useCallback, useEffect, useState } from 'react';
import {
  LayoutDashboard,
  Boxes,
  Factory,
  Truck,
  Monitor,
  Settings,
  RefreshCw,
  Sun,
  Moon,
  PackageCheck,
  Receipt,
  LogOut,
  Wallet,
  FileSpreadsheet,
  Banknote,
} from 'lucide-react';
import { api } from './api/client';
import LoginPage from './pages/LoginPage';
import DashboardPage from './pages/DashboardPage';
import ModuleInventory from './pages/ModuleInventory';
import ModuleProduction from './pages/ModuleProduction';
import ModuleSalesDispatch from './pages/ModuleSalesDispatch';
import ModuleAccounts from './pages/ModuleAccounts';
import ModuleReports from './pages/ModuleReports';
import ModuleFinance from './pages/ModuleFinance';
import FixedAssetsPage from './pages/FixedAssetsPage';
import SettingsPage from './pages/SettingsPage';

export default function App() {
  const [page, setPage] = useState('dashboard');
  const [subTab, setSubTab] = useState(null);
  const [navKey, setNavKey] = useState(0);
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [actionError, setActionError] = useState('');
  const [theme, setTheme] = useState(() => localStorage.getItem('urbanease_theme') || 'light');
  const [authUser, setAuthUser] = useState(() => {
    try {
      const saved = localStorage.getItem('urbanease_auth');
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('urbanease_theme', theme);
  }, [theme]);

  const loadSnapshot = useCallback(async () => {
    try {
      setError('');
      const snap = await api.getSnapshot();
      setData(snap);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (authUser) {
      setLoading(true);
      loadSnapshot();
    }
  }, [authUser, loadSnapshot]);

  function handleLogin(user) {
    localStorage.setItem('urbanease_auth', JSON.stringify(user));
    setAuthUser(user);
  }

  function handleLogout() {
    localStorage.removeItem('urbanease_auth');
    setAuthUser(null);
    setData(null);
  }

  const navigate = useCallback((nextPage, nextSubTab = null) => {
    setActionError('');
    setPage(nextPage);
    setSubTab(nextSubTab);
    setNavKey((k) => k + 1);
  }, []);

  const checkAlertCount = data
    ? data.dashboard.checks.filter((c) => c.result === 'CHECK' || c.result === 'REVIEW').length
    : 0;
  const lowStockCount = data
    ? data.inventory.summary.filter((i) => i.status === 'LOW' || i.status === 'OUT OF STOCK').length
    : 0;

  const navSections = [
    {
      title: 'Overview',
      items: [
        { key: 'dashboard', page: 'dashboard', sub: null, label: 'Dashboard', icon: LayoutDashboard, badge: checkAlertCount > 0 ? checkAlertCount : null, warn: true },
      ],
    },
    {
      title: 'Operations',
      items: [
        { key: 'inventory', page: 'inventory', sub: 'summary', label: 'Inventory', icon: Boxes, badge: lowStockCount > 0 ? lowStockCount : null, warn: true },
        { key: 'production', page: 'production', sub: 'strobel', label: 'Production', icon: Factory },
        { key: 'loose-pack', page: 'production', sub: 'finished:loose_pack', label: 'Loose Pairs → Carton', icon: PackageCheck },
        { key: 'sales', page: 'sales', sub: 'ledger', label: 'Sales & Dispatch', icon: Truck },
        { key: 'invoices', page: 'sales', sub: 'invoices', label: 'Sale Invoices', icon: Receipt },
        { key: 'accounts', page: 'accounts', sub: 'customers', label: 'Accounts', icon: Wallet },
        { key: 'finance', page: 'finance', sub: 'expenses', label: 'Expenses & Salaries', icon: Banknote },
        { key: 'reports', page: 'reports', sub: null, label: 'Reports Center', icon: FileSpreadsheet },
      ],
    },
    {
      title: 'Administration',
      items: [
        { key: 'assets', page: 'assets', sub: null, label: 'Fixed Assets', icon: Monitor },
        { key: 'settings', page: 'settings', sub: null, label: 'Settings', icon: Settings },
      ],
    },
  ];

  function renderPage() {
    if (!data) return null;
    const props = { data, onRefresh: loadSnapshot, onError: setActionError, onNavigate: navigate };
    switch (page) {
      case 'dashboard':
        return <DashboardPage {...props} />;
      case 'inventory':
        return <ModuleInventory key={`inv-${navKey}`} {...props} initialTab={subTab || 'summary'} />;
      case 'production':
        return <ModuleProduction key={`prod-${navKey}`} {...props} initialTab={subTab || 'pipeline'} />;
      case 'sales':
        return <ModuleSalesDispatch key={`sales-${navKey}`} {...props} initialTab={subTab || 'ledger'} />;
      case 'accounts':
        return <ModuleAccounts key={`acc-${navKey}`} {...props} initialTab={subTab || 'customers'} />;
      case 'finance':
        return <ModuleFinance key={`fin-${navKey}`} {...props} initialTab={subTab || 'expenses'} />;
      case 'reports':
        return <ModuleReports key={`rep-${navKey}`} {...props} />;
      case 'assets':
        return <FixedAssetsPage {...props} />;
      case 'settings':
        return <SettingsPage {...props} />;
      default:
        return <DashboardPage {...props} />;
    }
  }

  if (!authUser) {
    return (
      <LoginPage
        onLogin={handleLogin}
        theme={theme}
        onToggleTheme={() => setTheme((t) => (t === 'light' ? 'dark' : 'light'))}
      />
    );
  }

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="sidebar-brand">
          <img src="/urbanease-logo-white.png" alt="Urbanease Footwear" className="brand-logo" />
          <h1>{data?.settings?.factory_name || 'Urbanease Footwear'}</h1>
          <span className="sub">Footwear Manufacturing ERP</span>
        </div>

        <nav style={{ flex: 1, paddingBottom: 16 }}>
          {navSections.map((sec) => (
            <div className="nav-section" key={sec.title}>
              <div className="nav-section-title">{sec.title}</div>
              {sec.items.map((item) => {
                const Icon = item.icon;
                const currentSub = subTab || (page === 'inventory' ? 'summary' : page === 'production' ? 'strobel' : 'ledger');
                const isActive =
                  page === item.page &&
                  (item.sub === null ||
                    currentSub === item.sub ||
                    (item.key === 'production' && currentSub !== 'finished:loose_pack') ||
                    (item.key === 'sales' && currentSub !== 'invoices'));
                return (
                  <button
                    key={item.key}
                    className={`nav-btn ${isActive ? 'active' : ''}`}
                    onClick={() => navigate(item.page, item.sub)}
                  >
                    <Icon size={16} />
                    <span>{item.label}</span>
                    {item.badge !== null && item.badge !== undefined && (
                      <span className={`nav-badge ${item.warn ? 'warn' : ''}`}>{item.badge}</span>
                    )}
                  </button>
                );
              })}
            </div>
          ))}
        </nav>

        <div style={{ padding: 12, borderTop: '1px solid rgba(255,255,255,0.12)', display: 'flex', flexDirection: 'column', gap: 8 }}>
          <button
            className="nav-btn"
            onClick={() => setTheme((t) => (t === 'light' ? 'dark' : 'light'))}
            style={{ justifyContent: 'center', background: 'rgba(255,255,255,0.08)', color: '#fff' }}
          >
            {theme === 'light' ? <Moon size={14} /> : <Sun size={14} />}
            <span>{theme === 'light' ? 'Dark Mode' : 'Light Mode'}</span>
          </button>
          <button
            className="nav-btn"
            onClick={loadSnapshot}
            style={{ justifyContent: 'center', background: 'rgba(255,255,255,0.14)', color: '#fff' }}
          >
            <RefreshCw size={14} />
            <span>Refresh Live Data</span>
          </button>
          <button
            className="nav-btn"
            onClick={handleLogout}
            style={{ justifyContent: 'center', background: 'rgba(220,38,38,0.22)', color: '#fecaca' }}
          >
            <LogOut size={14} />
            <span>Sign Out ({authUser.username})</span>
          </button>
        </div>
      </aside>

      <main className="main-content">
        {actionError && (
          <div className="error-banner" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span><strong>Error:</strong> {actionError}</span>
            <button className="btn btn-secondary" style={{ padding: '4px 10px' }} onClick={() => setActionError('')}>Dismiss</button>
          </div>
        )}

        {loading && <div className="card">Loading Urbanease Footwear ERP data from PostgreSQL...</div>}

        {!loading && error && (
          <div className="error-banner">
            <strong>Could not load ERP data:</strong> {error}
            <div style={{ marginTop: 8, fontSize: 12.5 }}>
              Make sure your local PostgreSQL is running, <code>.env</code> is configured, and you have run <code>npm run db:reset</code>.
            </div>
          </div>
        )}

        {!loading && !error && renderPage()}
      </main>
    </div>
  );
}
