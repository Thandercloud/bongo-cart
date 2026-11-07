import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { UserPlus, ShieldAlert, User, Mail, Lock, Phone, MapPin } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useLanguage } from '../context/LanguageContext';

export default function RegisterPage() {
  const { register } = useAuth();
  const { t, lang } = useLanguage();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    phone: '',
    address: ''
  });
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      await register(
        formData.name,
        formData.email,
        formData.password,
        formData.phone,
        formData.address
      );
      navigate('/');
    } catch (err) {
      setError(err.message || 'Registration failed.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container" style={{ padding: '3.5rem 1.5rem', display: 'flex', justifyContent: 'center' }}>
      <div style={{ background: '#111827', borderRadius: '16px', border: '1px solid #1f293d', padding: '2.5rem', width: '100%', maxWidth: '480px', boxShadow: '0 12px 30px rgba(0,0,0,0.5)' }}>
        <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
          <img src="/logo.png" alt="BongoCart" style={{ height: '76px', width: '76px', borderRadius: '50%', marginBottom: '1rem', objectFit: 'cover', border: '2px solid #f97316' }} />
          <h1 style={{ fontSize: '1.7rem', color: '#ffffff', marginBottom: '0.25rem' }}>{t('registerTitle')}</h1>
          <p style={{ color: '#94a3b8', fontSize: '0.85rem' }}>Create an account for saved addresses and fast tracking</p>
        </div>

        {error && (
          <div className="alert alert-danger" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.88rem' }}>
            <ShieldAlert size={18} />
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label">{t('fullName')} *</label>
            <div style={{ position: 'relative' }}>
              <input
                type="text"
                name="name"
                className="form-input"
                style={{ paddingLeft: '2.5rem' }}
                placeholder="Tanvir Hossain"
                value={formData.name}
                onChange={handleChange}
                required
              />
              <User size={16} style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: '#94a3b8' }} />
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">{lang === 'bn' ? 'ইমেইল ঠিকানা' : 'Email Address'} *</label>
            <div style={{ position: 'relative' }}>
              <input
                type="email"
                name="email"
                className="form-input"
                style={{ paddingLeft: '2.5rem' }}
                placeholder="user@example.com"
                value={formData.email}
                onChange={handleChange}
                required
              />
              <Mail size={16} style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: '#94a3b8' }} />
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">{lang === 'bn' ? 'পাসওয়ার্ড (কমপক্ষে ৬ অক্ষর)' : 'Password (Min 6 characters)'} *</label>
            <div style={{ position: 'relative' }}>
              <input
                type="password"
                name="password"
                className="form-input"
                style={{ paddingLeft: '2.5rem' }}
                placeholder="••••••••"
                value={formData.password}
                onChange={handleChange}
                required
                minLength={6}
              />
              <Lock size={16} style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: '#94a3b8' }} />
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">{t('phoneNumber')}</label>
            <div style={{ position: 'relative' }}>
              <input
                type="tel"
                name="phone"
                className="form-input"
                style={{ paddingLeft: '2.5rem' }}
                placeholder="01700123456"
                value={formData.phone}
                onChange={handleChange}
              />
              <Phone size={16} style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: '#94a3b8' }} />
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">{t('shippingAddress')}</label>
            <div style={{ position: 'relative' }}>
              <input
                type="text"
                name="address"
                className="form-input"
                style={{ paddingLeft: '2.5rem' }}
                placeholder="House, Road, Area, District"
                value={formData.address}
                onChange={handleChange}
              />
              <MapPin size={16} style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: '#94a3b8' }} />
            </div>
          </div>

          <button type="submit" className="btn btn-primary" style={{ width: '100%', padding: '0.85rem', marginTop: '1rem', fontWeight: 800 }} disabled={loading}>
            <UserPlus size={18} />
            {loading ? t('creatingAccount') : t('registerNow')}
          </button>
        </form>

        <p style={{ textAlign: 'center', marginTop: '1.75rem', fontSize: '0.9rem', color: '#94a3b8' }}>
          {t('alreadyHaveAccount')}{' '}
          <Link to="/login" style={{ color: '#f97316', fontWeight: 700 }}>
            {t('login')}
          </Link>
        </p>
      </div>
    </div>
  );
}
