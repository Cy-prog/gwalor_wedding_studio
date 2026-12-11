import { Lock } from 'lucide-react';
import { useState, type FormEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { adminLogin } from '../../api/adminClient';
import { useSiteConfig } from '../../context/SiteConfigContext';

export function AdminLoginPage() {
  const { siteConfig } = useSiteConfig();
  const navigate = useNavigate();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setError(null);
    try {
      await adminLogin(username, password);
      navigate('/admin', { replace: true });
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Login failed');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-ivory flex flex-col items-center justify-center p-4">
      <div className="w-full max-w-md bg-cream border border-beige rounded-xl p-6 sm:p-8 shadow-sm">
        <div className="text-center">
          <div className="w-12 h-12 rounded-full bg-gold-soft mx-auto flex items-center justify-center">
            <Lock className="w-5 h-5 text-gold-hover" />
          </div>
          <h1 className="mt-4 font-serif text-3xl font-semibold text-ink">
            {siteConfig.agencyName} Admin
          </h1>
          <p className="mt-1 text-sm text-ink-muted">
            Sign in to manage stories, packages, enquiries, and quotations.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <div>
            <label htmlFor="admin-user" className="block text-sm font-medium text-ink mb-1">
              Username
            </label>
            <input
              id="admin-user"
              type="text"
              required
              autoComplete="username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="w-full min-h-[48px] px-3.5 rounded-md border border-sand bg-ivory text-ink"
            />
          </div>

          <div>
            <label htmlFor="admin-pass" className="block text-sm font-medium text-ink mb-1">
              Password
            </label>
            <input
              id="admin-pass"
              type="password"
              required
              autoComplete="current-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full min-h-[48px] px-3.5 rounded-md border border-sand bg-ivory text-ink"
            />
          </div>

          {error && (
            <p className="p-3 rounded-md bg-red-50 border border-red-200 text-red-800 text-sm" role="alert">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={submitting}
            className="w-full min-h-[48px] rounded-md bg-gold text-white font-medium hover:bg-gold-hover transition-colors cursor-pointer"
          >
            {submitting ? 'Signing in...' : 'Sign In'}
          </button>
        </form>

        <div className="mt-6 text-center">
          <Link to="/" className="text-sm text-ink-muted hover:text-ink underline">
            &larr; Back to Public Website
          </Link>
        </div>
      </div>
    </div>
  );
}
