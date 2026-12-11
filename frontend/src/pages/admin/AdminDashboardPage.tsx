import {
  Camera,
  ExternalLink,
  Film,
  Inbox,
  LayoutDashboard,
  LogOut,
  Menu,
  Package,
  Settings,
  Sliders,
  Users,
  X,
} from 'lucide-react';
import { useCallback, useEffect, useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import {
  adminLogin,
  adminMe,
  getAdminToken,
  getDashboardSummary,
  setAdminToken,
  type DashboardSummary,
} from '../../api/adminClient';
import { SeoHead } from '../../components/SeoHead';
import { usePublicData } from '../../context/PublicDataContext';
import { AdminCustomersTab } from './AdminCustomersTab';
import { AdminEnquiriesTab } from './AdminEnquiriesTab';
import { AdminOverviewTab } from './AdminOverviewTab';
import { AdminPackagesTab } from './AdminPackagesTab';
import { AdminServicesTestimonialsTab } from './AdminServicesTestimonialsTab';
import { AdminSettingsAboutTab } from './AdminSettingsAboutTab';
import { AdminStoriesTab } from './AdminStoriesTab';
import { AdminVideosTab } from './AdminVideosTab';

type AdminTab =
  | 'overview'
  | 'enquiries'
  | 'customers'
  | 'stories'
  | 'videos'
  | 'packages'
  | 'services'
  | 'settings';

const NAV_ITEMS: { id: AdminTab; label: string; icon: typeof LayoutDashboard }[] = [
  { id: 'overview', label: 'Overview', icon: LayoutDashboard },
  { id: 'enquiries', label: 'Enquiries & Quotes', icon: Inbox },
  { id: 'customers', label: 'Customers', icon: Users },
  { id: 'stories', label: 'Stories & Photos', icon: Camera },
  { id: 'videos', label: 'Videos', icon: Film },
  { id: 'packages', label: 'Packages', icon: Package },
  { id: 'services', label: 'Services & Reviews', icon: Sliders },
  { id: 'settings', label: 'About & Settings', icon: Settings },
];

export function AdminDashboardPage() {
  const { refreshPublicData } = usePublicData();
  const [checkingAuth, setCheckingAuth] = useState(true);
  const [adminUser, setAdminUser] = useState<{
    username: string;
    fullName: string;
  } | null>(null);

  // Login form state
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [loginError, setLoginError] = useState<string | null>(null);
  const [loggingIn, setLoggingIn] = useState(false);

  // Dashboard state
  const [activeTab, setActiveTab] = useState<AdminTab>('overview');
  const [selectedEnquiryId, setSelectedEnquiryId] = useState<number | null>(null);
  const [summary, setSummary] = useState<DashboardSummary | null>(null);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);

  const loadSummary = useCallback(async () => {
    try {
      const data = await getDashboardSummary();
      setSummary(data);
    } catch (err) {
      if (err instanceof Error && err.message === 'UNAUTHORIZED') {
        setAdminUser(null);
      }
    }
  }, []);

  useEffect(() => {
    const token = getAdminToken();
    if (!token) {
      setCheckingAuth(false);
      return;
    }
    adminMe()
      .then((me) => {
        setAdminUser({ username: me.username, fullName: me.fullName });
        return loadSummary();
      })
      .catch(() => {
        setAdminToken(null);
        setAdminUser(null);
      })
      .finally(() => setCheckingAuth(false));
  }, [loadSummary]);

  const handleLogin = async (e: FormEvent) => {
    e.preventDefault();
    setLoggingIn(true);
    setLoginError(null);
    try {
      const res = await adminLogin(username.trim(), password);
      setAdminUser({ username: res.username, fullName: res.fullName });
      setPassword('');
      await loadSummary();
    } catch (err) {
      setLoginError(err instanceof Error ? err.message : 'Login failed');
    } finally {
      setLoggingIn(false);
    }
  };

  const handleLogout = () => {
    setAdminToken(null);
    setAdminUser(null);
    setSummary(null);
  };

  const handleDataChanged = () => {
    void loadSummary();
    void refreshPublicData();
  };

  if (checkingAuth) {
    return (
      <div className="min-h-screen bg-ivory flex items-center justify-center text-ink-muted">
        <SeoHead title="Studio Admin" description="Studio Admin Dashboard" noIndex />
        Checking session...
      </div>
    );
  }

  if (!adminUser) {
    return (
      <div className="min-h-screen bg-ivory flex items-center justify-center p-4">
        <SeoHead title="Studio Admin Login" description="Admin dashboard login" noIndex />
        <div className="max-w-md w-full bg-cream border border-beige rounded-xl p-6 sm:p-8 shadow-sm">
          <div className="text-center">
            <p className="text-xs uppercase tracking-[0.2em] text-gold font-semibold">
              Studio Admin
            </p>
            <h1 className="mt-2 font-serif text-4xl font-semibold text-ink">
              Owner Login
            </h1>
            <p className="mt-2 text-base text-ink-muted">
              Sign in with the admin credentials configured in your environment variables.
            </p>
          </div>

          <form onSubmit={handleLogin} className="mt-6 space-y-4">
            <div>
              <label htmlFor="admin-username" className="block text-sm font-medium text-ink mb-1">
                Username
              </label>
              <input
                id="admin-username"
                type="text"
                required
                autoComplete="username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="w-full min-h-[48px] px-3.5 rounded-md border border-sand bg-ivory text-ink"
              />
            </div>

            <div>
              <label htmlFor="admin-password" className="block text-sm font-medium text-ink mb-1">
                Password
              </label>
              <input
                id="admin-password"
                type="password"
                required
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full min-h-[48px] px-3.5 rounded-md border border-sand bg-ivory text-ink"
              />
            </div>

            {loginError && (
              <p className="text-sm text-red-700 bg-red-50 border border-red-200 rounded-md p-3" role="alert">
                {loginError}
              </p>
            )}

            <button
              type="submit"
              disabled={loggingIn}
              className="w-full min-h-[48px] rounded-md bg-gold text-white font-medium hover:bg-gold-hover transition-colors cursor-pointer"
            >
              {loggingIn ? 'Signing in...' : 'Sign In'}
            </button>
          </form>

          <div className="mt-6 text-center">
            <Link to="/" className="text-sm text-ink-muted hover:text-ink underline">
              Back to Public Website
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-ivory text-ink flex flex-col">
      <SeoHead title="Studio Admin" description="Studio Admin Dashboard" noIndex />
      {/* Top Admin Header */}
      <header className="sticky top-0 z-30 bg-cream border-b border-beige h-16 px-4 sm:px-6 flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => setMobileNavOpen((prev) => !prev)}
            aria-label="Toggle admin menu"
            className="lg:hidden min-h-[44px] min-w-[44px] inline-flex items-center justify-center rounded-md border border-sand bg-ivory cursor-pointer"
          >
            {mobileNavOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
          <div>
            <p className="font-serif text-2xl font-semibold text-ink leading-none">
              Studio Admin
            </p>
            <p className="text-xs text-ink-subtle mt-0.5">
              Signed in as {adminUser.fullName}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 sm:gap-3">
          <Link
            to="/"
            className="min-h-[42px] px-3.5 rounded-md border border-sand bg-ivory text-sm font-medium inline-flex items-center gap-1.5 hover:border-gold"
          >
            <span className="hidden sm:inline">View Site</span>
            <ExternalLink className="w-4 h-4" />
          </Link>
          <button
            type="button"
            onClick={handleLogout}
            className="min-h-[42px] px-3.5 rounded-md border border-sand bg-ivory text-sm font-medium inline-flex items-center gap-1.5 hover:border-red-400 text-red-800 cursor-pointer"
          >
            <LogOut className="w-4 h-4" />
            <span className="hidden sm:inline">Logout</span>
          </button>
        </div>
      </header>

      <div className="flex-1 max-w-7xl w-full mx-auto flex flex-col lg:flex-row">
        {/* Sidebar Navigation (Desktop + Mobile Drawer) */}
        <aside
          className={`${
            mobileNavOpen ? 'block' : 'hidden'
          } lg:block w-full lg:w-64 shrink-0 border-b lg:border-b-0 lg:border-r border-beige bg-cream/60 p-4`}
        >
          <nav aria-label="Admin sections" className="space-y-1">
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              const active = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    setActiveTab(item.id);
                    setMobileNavOpen(false);
                  }}
                  className={`w-full min-h-[48px] px-3.5 rounded-md flex items-center gap-3 text-left text-base font-medium transition-colors cursor-pointer ${
                    active
                      ? 'bg-gold text-white'
                      : 'text-ink-muted hover:bg-cream hover:text-ink'
                  }`}
                >
                  <Icon className="w-5 h-5 shrink-0" />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>
        </aside>

        {/* Main Content Area */}
        <main className="flex-1 p-4 sm:p-8 min-w-0">
          {activeTab === 'overview' && (
            <AdminOverviewTab
              summary={summary}
              onGoToTab={(tab) => setActiveTab(tab as AdminTab)}
              onOpenEnquiry={(id) => {
                setSelectedEnquiryId(id);
                setActiveTab('enquiries');
              }}
            />
          )}

          {activeTab === 'enquiries' && (
            <AdminEnquiriesTab
              initialEnquiryId={selectedEnquiryId}
              onDataChanged={handleDataChanged}
            />
          )}

          {activeTab === 'customers' && (
            <AdminCustomersTab
              onOpenEnquiry={(id) => {
                setSelectedEnquiryId(id);
                setActiveTab('enquiries');
              }}
            />
          )}

          {activeTab === 'stories' && (
            <AdminStoriesTab onDataChanged={handleDataChanged} />
          )}

          {activeTab === 'videos' && (
            <AdminVideosTab onDataChanged={handleDataChanged} />
          )}

          {activeTab === 'packages' && (
            <AdminPackagesTab onDataChanged={handleDataChanged} />
          )}

          {activeTab === 'services' && (
            <AdminServicesTestimonialsTab onDataChanged={handleDataChanged} />
          )}

          {activeTab === 'settings' && (
            <AdminSettingsAboutTab onDataChanged={handleDataChanged} />
          )}
        </main>
      </div>
    </div>
  );
}
