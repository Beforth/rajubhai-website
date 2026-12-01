import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Phone, Lock, User, ArrowRight, Eye, EyeOff, ShieldCheck, Award } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { Input } from '../components/common/Input';

export const Login = () => {
  const [mode, setMode] = useState('login'); // 'login' | 'register'
  const [phone, setPhone] = useState('');
  const [name, setName] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const { login, register } = useAuth();
  const { addToast } = useToast();
  const navigate = useNavigate();
  const location = useLocation();

  const from = location.state?.from?.pathname || '/profile';
  const isRegister = mode === 'register';

  const switchMode = (next) => {
    setMode(next);
    setPassword('');
    setShowPassword(false);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (phone.length !== 10) {
      addToast('Please enter a valid 10-digit mobile number', 'error');
      return;
    }
    if (isRegister && !name.trim()) {
      addToast('Please enter your name', 'error');
      return;
    }
    if (!password) {
      addToast('Please enter your password', 'error');
      return;
    }
    if (isRegister && password.length < 8) {
      addToast('Password must be at least 8 characters', 'error');
      return;
    }

    setSubmitting(true);
    try {
      if (isRegister) {
        await register(name.trim(), phone, password);
        // The account exists now; the customer logs in next (phone stays filled in).
        switchMode('login');
        addToast('Account created! Please log in to continue.', 'success');
        return;
      }
      await login(phone, password);
      addToast('Welcome to Annapurna’s Rajubhai Dabeliwale!', 'success');
      navigate(from, { replace: true });
    } catch (err) {
      addToast(err.message || (isRegister ? 'Could not create your account' : 'Login failed'), 'error');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="page-shell" style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '75vh' }}>
      <div
        style={{
          width: '100%',
          maxWidth: '960px',
          backgroundColor: 'var(--bg-card)',
          borderRadius: 'var(--radius-xl)',
          boxShadow: '0 20px 50px rgba(43, 23, 18, 0.12)',
          border: '1.5px solid var(--border-subtle)',
          overflow: 'hidden',
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))',
        }}
      >
        {/* Left Side: Aesthetic Brand Card with Street-Food Story & Images */}
        <div
          style={{
            background: 'linear-gradient(145deg, var(--bg-maroon-dark) 0%, #2B1712 100%)',
            color: 'var(--text-white)',
            padding: 'clamp(32px, 5vw, 48px)',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            position: 'relative',
            overflow: 'hidden',
          }}
        >
          {/* Subtle Decorative Backdrop Elements */}
          <div
            style={{
              position: 'absolute',
              top: -40,
              right: -40,
              width: 180,
              height: 180,
              borderRadius: '50%',
              backgroundColor: 'rgba(255, 223, 84, 0.08)',
              pointerEvents: 'none',
            }}
          />

          <div>
            {/* Circular Logo from public folder */}
            <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: 24 }}>
              <img
                src="/logo.png"
                alt="Annapurna's Rajubhai Dabeliwale Logo"
                style={{
                  width: 54,
                  height: 54,
                  objectFit: 'contain',
                  flexShrink: 0,
                }}
              />
              <div>
                <h3 style={{ color: 'var(--text-white)', fontSize: '1.25rem', margin: 0, fontWeight: 900 }}>
                  Annapurna’s Rajubhai
                </h3>
                <span style={{ color: 'var(--brand-yellow)', fontSize: '0.74rem', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.8px' }}>
                  Taste The Real • Since 1987
                </span>
              </div>
            </div>

            <h2 style={{ fontSize: '1.8rem', color: 'var(--text-white)', lineHeight: 1.25, marginBottom: 14, fontWeight: 900 }}>
              Taste 39+ Years of Culinary Heritage.
            </h2>
            <p style={{ color: 'var(--brand-peach)', fontSize: '0.94rem', lineHeight: 1.6, marginBottom: 24 }}>
              Login to experience lightning-fast KOT ordering, repeat your favorite Dabeli combos with 1 click, and track live kitchen preparation.
            </p>

            {/* Visual Mini Showcase */}
            <div
              style={{
                backgroundColor: 'rgba(255, 255, 255, 0.07)',
                borderRadius: 'var(--radius-lg)',
                padding: '16px',
                border: '1px solid rgba(255, 216, 180, 0.15)',
                display: 'flex',
                alignItems: 'center',
                gap: 14,
              }}
            >
              <img
                src="https://images.unsplash.com/photo-1626777552726-4a6b54c97e46?auto=format&fit=crop&w=200&q=80"
                alt="Original Rajubhai Dabeli"
                style={{ width: 64, height: 64, borderRadius: 'var(--radius-md)', objectFit: 'cover' }}
              />
              <div>
                <strong style={{ color: 'var(--brand-yellow)', fontSize: '0.92rem', display: 'block' }}>
                  Original Special Dabeli
                </strong>
                <span style={{ color: 'rgba(255,255,255,0.8)', fontSize: '0.78rem' }}>
                  Pure Amul butter • 16 Secret Spices
                </span>
              </div>
            </div>
          </div>

          {/* Bottom Trust Row */}
          <div style={{ display: 'flex', gap: 16, marginTop: 32, fontSize: '0.82rem', color: 'var(--brand-peach)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
              <ShieldCheck size={16} color="var(--brand-yellow)" />
              <span>100% Pure Veg</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
              <Award size={16} color="var(--brand-yellow)" />
              <span>4.9★ Rating</span>
            </div>
          </div>
        </div>

        {/* Right Side: Clean Modern Form */}
        <div style={{ padding: 'clamp(32px, 5vw, 48px)', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
          <div style={{ marginBottom: 24 }}>
            <span style={{ fontSize: '0.78rem', fontWeight: 800, color: 'var(--brand-red)', textTransform: 'uppercase', letterSpacing: '0.8px' }}>
              Customer Portal
            </span>
            <h2 style={{ fontSize: '1.75rem', color: 'var(--brand-maroon)', marginTop: 4, marginBottom: 6, fontWeight: 900 }}>
              {isRegister ? 'Create Your Account' : 'Welcome Back!'}
            </h2>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.92rem', margin: 0 }}>
              {isRegister
                ? 'Sign up with your mobile number and a password.'
                : 'Log in with your mobile number and password.'}
            </p>
          </div>

          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
            {isRegister && (
              <Input
                label="Your Full Name *"
                placeholder="e.g. Ramesh Patel"
                icon={<User size={18} />}
                value={name}
                maxLength={120}
                autoComplete="name"
                onChange={(e) => setName(e.target.value)}
                required
              />
            )}

            <Input
              label="Mobile Number *"
              placeholder="10-digit mobile number"
              type="tel"
              maxLength={10}
              icon={<Phone size={18} />}
              value={phone}
              autoComplete="tel-national"
              onChange={(e) => setPhone(e.target.value.replace(/\D/g, ''))}
              required
            />

            <Input
              label="Password *"
              placeholder={isRegister ? 'At least 8 characters' : 'Your password'}
              type={showPassword ? 'text' : 'password'}
              icon={<Lock size={18} />}
              value={password}
              maxLength={128}
              autoComplete={isRegister ? 'new-password' : 'current-password'}
              onChange={(e) => setPassword(e.target.value)}
              rightIcon={
                <button
                  type="button"
                  onClick={() => setShowPassword((v) => !v)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  style={{ display: 'flex', color: 'inherit', cursor: 'pointer' }}
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              }
              required
            />

            {!isRegister && (
              <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                Forgot your password? Please contact the restaurant.
              </span>
            )}

            <button
              type="submit"
              disabled={submitting}
              className="btn-brand-primary"
              style={{ width: '100%', padding: '15px', fontSize: '1.02rem', marginTop: 4 }}
            >
              <span>
                {submitting
                  ? isRegister ? 'Creating account...' : 'Logging in...'
                  : isRegister ? 'Create Account' : 'Log In'}
              </span>
              <ArrowRight size={18} />
            </button>
          </form>

          <div style={{ textAlign: 'center', marginTop: 18, fontSize: '0.9rem', color: 'var(--text-muted)' }}>
            {isRegister ? 'Already have an account? ' : 'New here? '}
            <button
              type="button"
              onClick={() => switchMode(isRegister ? 'login' : 'register')}
              style={{ color: 'var(--brand-red)', fontWeight: 800, cursor: 'pointer' }}
            >
              {isRegister ? 'Log in' : 'Create an account'}
            </button>
          </div>

          {/* Guest Continue Link */}
          <div
            style={{
              borderTop: '1px solid var(--border-subtle)',
              marginTop: '28px',
              paddingTop: '20px',
              textAlign: 'center',
            }}
          >
            <button
              type="button"
              onClick={() => navigate('/menu')}
              style={{
                color: 'var(--brand-maroon)',
                fontSize: '0.92rem',
                fontWeight: 800,
                textDecoration: 'underline',
                cursor: 'pointer',
              }}
            >
              Continue as Guest without login →
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
