import React, { useEffect, useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { ArrowLeft, Eye, EyeOff, Info, Moon, Sun } from 'lucide-react';
import { Button, Card, Input, StudyPalLogo } from '../components/ui/index.js';
import { useAuth } from '../context/AuthContext.jsx';
import { useTheme } from '../context/ThemeContext.jsx';
import { useToast } from '../context/ToastContext.jsx';

export function AuthPage({ defaultMode = 'login' }) {
  const [searchParams] = useSearchParams();
  const initialMode = searchParams.get('mode') || defaultMode;
  const [mode, setMode] = useState(initialMode);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [localResetEmail, setLocalResetEmail] = useState(null);
  const [errors, setErrors] = useState({});
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const { user, isLocalMode, passwordRecovery, signIn, signUp, requestPasswordReset, updatePassword } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const { pushToast } = useToast();
  const navigate = useNavigate();

  useEffect(() => {
    if (passwordRecovery) setMode('reset');
  }, [passwordRecovery]);

  useEffect(() => {
    const paramMode = searchParams.get('mode');
    if (paramMode && ['login', 'register', 'forgot', 'reset'].includes(paramMode)) {
      setMode(paramMode);
      setErrors({});
      setMessage('');
    }
  }, [searchParams]);

  useEffect(() => {
    if (user && mode !== 'reset' && !passwordRecovery) {
      navigate('/app', { replace: true });
    }
  }, [user, mode, passwordRecovery, navigate]);

  const validate = () => {
    const next = {};
    if (mode === 'register' && !name.trim()) next.name = 'Enter your name.';
    if (mode !== 'reset') {
      if (!email.trim() || !/\S+@\S+\.\S+/.test(email)) next.email = 'Enter a valid email address.';
    }
    if (mode === 'login' || mode === 'register' || mode === 'reset') {
      if (!password || password.length < 6) {
        next.password = 'Password must be at least 6 characters.';
      }
    }
    if (mode === 'register' || mode === 'reset') {
      if (confirmPassword !== password) next.confirmPassword = 'Passwords do not match.';
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage('');
    if (!validate()) return;
    setSubmitting(true);

    if (mode === 'login') {
      const res = await signIn({ email, password });
      setSubmitting(false);
      if (res.error) return setErrors({ form: res.error });
      pushToast({ title: 'Welcome back', tone: 'success' });
      navigate('/app');
    } else if (mode === 'register') {
      const res = await signUp({ email, password, name });
      setSubmitting(false);
      if (res.error) return setErrors({ form: res.error });
      if (res.needsEmailConfirm) {
        setMessage('Check your email to confirm your account, then log in.');
        setMode('login');
        return;
      }
      pushToast({ title: 'Account created', description: 'Let’s set up your subjects.', tone: 'success' });
      navigate('/onboarding');
    } else if (mode === 'forgot') {
      const res = await requestPasswordReset(email);
      setSubmitting(false);
      if (res.error) return setErrors({ form: res.error });
      if (res.localResetEmail) {
        setLocalResetEmail(res.localResetEmail);
        setPassword('');
        setConfirmPassword('');
        setMode('reset');
        setMessage('Local account verified. Set a new password below.');
        return;
      }
      setMessage('If an account exists for that email, a password reset link has been sent.');
    } else if (mode === 'reset') {
      const res = await updatePassword(password, localResetEmail);
      setSubmitting(false);
      if (res.error) return setErrors({ form: res.error });
      pushToast({ title: 'Password updated', description: 'You can log in with your new password.', tone: 'success' });
      setMode('login');
      setPassword('');
      setConfirmPassword('');
      if (user) navigate('/app');
    }
  };

  const titles = {
    login: { heading: 'Log in to StudyPal', sub: 'Pick up right where your daily plan left off.' },
    register: { heading: 'Create your account', sub: 'Start turning deadlines into a calm daily plan.' },
    forgot: { heading: 'Reset your password', sub: 'Enter your email address to reset your password.' },
    reset: { heading: 'Set a new password', sub: 'Choose a password with at least 6 characters.' },
  };

  return (
    <div className="flex min-h-dvh flex-col bg-bg text-ink">
      <header className="flex h-16 items-center justify-between px-4 sm:px-6">
        <Link to="/" className="inline-flex items-center gap-2 text-sm font-medium text-ink-secondary hover:text-ink transition-colors">
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Back to home
        </Link>
        <button
          type="button"
          onClick={toggleTheme}
          aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
          className="inline-flex h-11 w-11 items-center justify-center rounded-[var(--radius-md)] text-ink-secondary hover:bg-surface-subtle hover:text-ink transition-colors cursor-pointer"
        >
          {theme === 'dark' ? <Sun className="h-5 w-5" aria-hidden="true" /> : <Moon className="h-5 w-5" aria-hidden="true" />}
        </button>
      </header>

      <main className="flex flex-1 items-center justify-center px-4 py-8">
        <div className="w-full max-w-md space-y-6">
          <div className="flex flex-col items-center text-center">
            <StudyPalLogo size={38} />
            <h1 className="mt-5 text-2xl font-bold tracking-tight text-ink">
              {titles[mode].heading}
            </h1>
            <p className="mt-1.5 text-sm text-ink-secondary">{titles[mode].sub}</p>
          </div>

          {isLocalMode ? (
            <div className="flex items-start gap-2.5 rounded-2xl border border-primary-border bg-primary-soft/60 p-3.5 text-xs text-ink-secondary">
              <Info className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
              <p>
                Running in <strong className="text-ink">local browser mode</strong> because Supabase keys are not set in{' '}
                <code className="rounded bg-surface px-1 py-0.5 font-mono text-[11px]">.env.local</code> yet. Each account&apos;s data is isolated in this browser.
              </p>
            </div>
          ) : null}

          <Card padding="p-6 sm:p-7">
            <form onSubmit={handleSubmit} className="space-y-4" noValidate>
              {errors.form ? (
                <div role="alert" className="rounded-xl border border-danger-border bg-danger-soft px-3.5 py-2.5 text-sm text-danger-text">
                  {errors.form}
                </div>
              ) : null}

              {message ? (
                <div role="status" className="rounded-xl border border-accent-border bg-accent-soft px-3.5 py-2.5 text-sm text-accent-text">
                  {message}
                </div>
              ) : null}

              {mode === 'register' ? (
                <Input
                  label="First name"
                  required
                  autoComplete="given-name"
                  placeholder="e.g., Maya"
                  value={name}
                  onChange={(e) => {
                    setName(e.target.value);
                    if (errors.name) setErrors((p) => ({ ...p, name: undefined }));
                  }}
                  error={errors.name}
                />
              ) : null}

              {mode !== 'reset' ? (
                <Input
                  label="Email address"
                  type="email"
                  required
                  autoComplete="email"
                  placeholder="you@university.edu"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (errors.email) setErrors((p) => ({ ...p, email: undefined }));
                  }}
                  error={errors.email}
                />
              ) : null}

              {mode !== 'forgot' ? (
                <Input
                  label={mode === 'reset' ? 'New password' : 'Password'}
                  type={showPassword ? 'text' : 'password'}
                  required
                  autoComplete={mode === 'login' ? 'current-password' : 'new-password'}
                  placeholder="At least 6 characters"
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value);
                    if (errors.password) setErrors((p) => ({ ...p, password: undefined }));
                  }}
                  error={errors.password}
                  rightElement={
                    <button
                      type="button"
                      onClick={() => setShowPassword((s) => !s)}
                      aria-label={showPassword ? 'Hide password' : 'Show password'}
                      className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-ink-muted hover:text-ink cursor-pointer"
                    >
                      {showPassword ? <EyeOff className="h-4 w-4" aria-hidden="true" /> : <Eye className="h-4 w-4" aria-hidden="true" />}
                    </button>
                  }
                />
              ) : null}

              {mode === 'register' || mode === 'reset' ? (
                <Input
                  label="Confirm password"
                  type={showPassword ? 'text' : 'password'}
                  required
                  autoComplete="new-password"
                  placeholder="Re-enter your password"
                  value={confirmPassword}
                  onChange={(e) => {
                    setConfirmPassword(e.target.value);
                    if (errors.confirmPassword) setErrors((p) => ({ ...p, confirmPassword: undefined }));
                  }}
                  error={errors.confirmPassword}
                />
              ) : null}

              {mode === 'login' ? (
                <div className="flex justify-end">
                  <button
                    type="button"
                    onClick={() => {
                      setMode('forgot');
                      setErrors({});
                      setMessage('');
                    }}
                    className="text-xs font-medium text-primary hover:underline cursor-pointer"
                  >
                    Forgot password?
                  </button>
                </div>
              ) : null}

              <Button type="submit" size="lg" className="w-full" loading={submitting}>
                {mode === 'login'
                  ? 'Log in'
                  : mode === 'register'
                  ? 'Create account'
                  : mode === 'forgot'
                  ? 'Continue'
                  : 'Update password'}
              </Button>
            </form>

            <div className="mt-5 border-t border-border pt-4 text-center text-sm text-ink-secondary">
              {mode === 'login' ? (
                <>
                  New to StudyPal?{' '}
                  <button
                    type="button"
                    onClick={() => {
                      setMode('register');
                      setErrors({});
                      setMessage('');
                    }}
                    className="font-semibold text-primary hover:underline cursor-pointer"
                  >
                    Create an account
                  </button>
                </>
              ) : (
                <>
                  Already have an account?{' '}
                  <button
                    type="button"
                    onClick={() => {
                      setMode('login');
                      setErrors({});
                      setMessage('');
                    }}
                    className="font-semibold text-primary hover:underline cursor-pointer"
                  >
                    Log in
                  </button>
                </>
              )}
            </div>
          </Card>
        </div>
      </main>
    </div>
  );
}
