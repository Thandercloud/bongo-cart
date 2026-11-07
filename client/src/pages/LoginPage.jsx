import React, { useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { LogIn, Lock, Mail, ShieldAlert, KeyRound } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useLanguage } from '../context/LanguageContext';

export default function LoginPage() {
  const { login } = useAuth();
  const { t, lang } = useLanguage();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const redirectPath = searchParams.get('redirect') || '';

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      const data = await login(email, password);
      if (data.user.role === 'admin') {
        navigate('/admin');
      } else if (redirectPath) {
        navigate(`/${redirectPath}`);
      } else {
        navigate('/');
      }
    } catch (err) {
      setError(err.message || 'Login failed. Please check credentials.');
    } finally {
      setLoading(false);
    }
  };

  const fillDemo = (demoEmail, demoPass) => {
    setEmail(demoEmail);
    setPassword(demoPass);
  };

  return (
    <div className="container" style={{ padding: '4rem 1.5rem', display: 'flex', justifyContent: 'center' }}>
      <div style={{ background: '#111827', borderRadius: '16px', border: '1px solid #1f293d', padding: '2.5rem', width: '100%', maxWidth: '440px', boxShadow: '0 12px 30px rgba(0,0,0,0.5)' }}>
        <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
          <img src="/logo.png" alt="BongoCart" style={{ height: '76px', width: '76px', borderRadius: '50%', marginBottom: '1rem', objectFit: 'cover', border: '2px solid #f97316' }} />
          <h1 style={{ fontSize: '1.7rem', color: '#ffffff', marginBottom: '0.25rem' }}>{t('signInTitle')}</h1>
          <p style={{ color: '#94a3b8', fontSize: '0.85rem' }}>BongoCart Tech Platform</p>
        </div>

        {error && (
          <div className="alert alert-danger" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.88rem' }}>
            <ShieldAlert size={18} />
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label">{lang === 'bn' ? 'ইমেইল ঠিকানা' : 'Email Address'}</label>
            <div style={{ position: 'relative' }}>
              <input
                type="email"
                className="form-input"
                style={{ paddingLeft: '2.5rem' }}
                placeholder="name@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
              <Mail size={16} style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: '#94a3b8' }} />
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">{lang === 'bn' ? 'পাসওয়ার্ড' : 'Password'}</label>
            <div style={{ position: 'relative' }}>
              <input
                type="password"
                className="form-input"
                style={{ paddingLeft: '2.5rem' }}
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
              <Lock size={16} style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: '#94a3b8' }} />
            </div>
          </div>

          <button type="submit" className="btn btn-primary" style={{ width: '100%', padding: '0.85rem', marginTop: '0.5rem', fontWeight: 800 }} disabled={loading}>
            <LogIn size={18} />
            {loading ? t('authenticating') : t('login')}
          </button>
        </form>

        {/* Quick Demo Credentials Assistant */}
        <div style={{ background: '#0b0f19', borderRadius: '10px', padding: '1rem', border: '1px solid #1f293d', marginTop: '1.75rem', fontSize: '0.8rem' }}>
          <div style={{ color: '#f59e0b', fontWeight: 700, marginBottom: '0.5rem', display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
            <KeyRound size={14} /> Quick Demo Credentials:
          </div>
          <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
            <button
              type="button"
              onClick={() => fillDemo('admin@bongocart.com', 'admin123')}
              className="btn btn-outline"
              style={{ padding: '0.3rem 0.6rem', fontSize: '0.75rem', color: '#f97316' }}
            >
              Fill Admin (admin123)
            </button>
            <button
              type="button"
              onClick={() => fillDemo('customer@bongocart.com', 'customer123')}
              className="btn btn-outline"
              style={{ padding: '0.3rem 0.6rem', fontSize: '0.75rem', color: '#cbd5e1' }}
            >
              Fill Customer (customer123)
            </button>
          </div>
        </div>

        <p style={{ textAlign: 'center', marginTop: '1.75rem', fontSize: '0.9rem', color: '#94a3b8' }}>
          {t('dontHaveAccount')}{' '}
          <Link to="/register" style={{ color: '#f97316', fontWeight: 700 }}>
            {t('registerNow')}
          </Link>
        </p>
      </div>
    </div>
  );
}
