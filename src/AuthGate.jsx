import React, { useState, useEffect } from 'react';
import { ShieldCheck, Mail, Lock, User, AlertCircle, CheckCircle2, X } from 'lucide-react';
import { Capacitor } from '@capacitor/core';
import { App as CapApp } from '@capacitor/app';
import { Browser } from '@capacitor/browser';

const NATIVE_REDIRECT_URL = 'com.aimockcerts.app://auth-callback';
const PENDING_EMAIL_OPTIN_KEY = 'certprep_pending_email_opt_in';

// false = public website front door (recommended for AdSense) with login required to take tests or post
// true  = lock the entire site behind a full-screen login wall
export const LOCK_ENTIRE_APP = false;

export default function AuthGate({ supabase, children }) {
  const [session, setSession] = useState(null);
  const [checkingAuth, setCheckingAuth] = useState(true);
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [pendingAction, setPendingAction] = useState(null);

  const [mode, setMode] = useState('signin'); // 'signin' | 'signup' | 'reset'
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [emailUpdatesOptIn, setEmailUpdatesOptIn] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [infoMsg, setInfoMsg] = useState('');

  useEffect(() => {
    if (!supabase) {
      setCheckingAuth(false);
      return;
    }

    const syncPendingOAuthOptIn = (activeSession) => {
      if (!activeSession?.user) return;
      try {
        const pending = localStorage.getItem(PENDING_EMAIL_OPTIN_KEY);
        if (pending === null) return;
        localStorage.removeItem(PENDING_EMAIL_OPTIN_KEY);
        // Respect any explicit preference already saved by a returning user
        if (activeSession.user.user_metadata?.email_updates_opt_in !== undefined) return;
        supabase.auth
          .updateUser({
            data: {
              email_updates_opt_in: pending === 'true',
              email_updates_updated_at: new Date().toISOString(),
            },
          })
          .catch(() => {});
      } catch {
        // Ignore storage errors
      }
    };

    supabase.auth.getSession().then(({ data }) => {
      setSession(data?.session ?? null);
      setCheckingAuth(false);
      syncPendingOAuthOptIn(data?.session);
    });

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, nextSession) => {
      setSession(nextSession);
      setCheckingAuth(false);
      if (nextSession?.user) {
        syncPendingOAuthOptIn(nextSession);
        setAuthModalOpen(false);
        setErrorMsg('');
        setInfoMsg('');
      }
    });

    return () => subscription.unsubscribe();
  }, [supabase]);

  // Complete Supabase OAuth redirects returning via custom Android URL scheme
  useEffect(() => {
    if (!supabase || !Capacitor.isNativePlatform()) return undefined;
    let cancelled = false;
    let handle = null;

    CapApp.addListener('appUrlOpen', async ({ url }) => {
      if (!url || !url.startsWith(NATIVE_REDIRECT_URL)) return;
      try {
        const parsed = new URL(url);
        const code = parsed.searchParams.get('code');
        const hashParams = new URLSearchParams((parsed.hash || '').replace(/^#/, ''));
        const accessToken = hashParams.get('access_token');
        const refreshToken = hashParams.get('refresh_token');

        if (code) {
          await supabase.auth.exchangeCodeForSession(code);
        } else if (accessToken && refreshToken) {
          await supabase.auth.setSession({
            access_token: accessToken,
            refresh_token: refreshToken,
          });
        }
      } catch (err) {
        setErrorMsg(err?.message || 'Sign-in callback failed.');
      } finally {
        await Browser.close().catch(() => {});
      }
    }).then((listener) => {
      if (cancelled) {
        listener.remove();
      } else {
        handle = listener;
      }
    });

    return () => {
      cancelled = true;
      handle?.remove();
    };
  }, [supabase]);

  // Run any queued action (like starting a quiz) immediately after login completes
  useEffect(() => {
    if (session?.user && pendingAction) {
      const fn = pendingAction;
      setPendingAction(null);
      fn();
    }
  }, [session, pendingAction]);

  // Close auth modal on Escape
  useEffect(() => {
    if (!authModalOpen) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') {
        setAuthModalOpen(false);
        setPendingAction(null);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [authModalOpen]);

  const requireAuth = (callback = null) => {
    if (session?.user) {
      if (typeof callback === 'function') callback();
      return true;
    }
    if (typeof callback === 'function') {
      setPendingAction(() => callback);
    }
    setErrorMsg('');
    setInfoMsg('');
    setAuthModalOpen(true);
    return false;
  };

  const handleOAuthProvider = async (provider) => {
    if (!supabase) return;
    setErrorMsg('');
    setInfoMsg('');

    try {
      localStorage.setItem(PENDING_EMAIL_OPTIN_KEY, emailUpdatesOptIn ? 'true' : 'false');
    } catch {
      // Ignore storage errors
    }

    if (Capacitor.isNativePlatform()) {
      const { data, error } = await supabase.auth.signInWithOAuth({
        provider,
        options: {
          redirectTo: NATIVE_REDIRECT_URL,
          skipBrowserRedirect: true,
        },
      });
      if (error) {
        setErrorMsg(error.message);
        return;
      }
      if (data?.url) {
        await Browser.open({ url: data.url });
      }
      return;
    }

    const { error } = await supabase.auth.signInWithOAuth({
      provider,
      options: { redirectTo: window.location.origin },
    });
    if (error) setErrorMsg(error.message);
  };

  const handleGoogleSSO = () => handleOAuthProvider('google');
  const handleLinkedInSSO = () => handleOAuthProvider('linkedin_oidc');

  const handleEmailAuth = async (e) => {
    e.preventDefault();
    if (!supabase) return;
    setErrorMsg('');
    setInfoMsg('');
    setSubmitting(true);

    try {
      if (mode === 'reset') {
        const { error } = await supabase.auth.resetPasswordForEmail(email.trim(), {
          redirectTo: Capacitor.isNativePlatform()
            ? 'https://aimockcerts.com'
            : window.location.origin,
        });
        if (error) throw error;
        setInfoMsg('Password reset link sent. Check your inbox.');
      } else if (mode === 'signup') {
        if (password.length < 6) {
          throw new Error('Password must be at least 6 characters.');
        }
        const displayName = fullName.trim() || email.split('@')[0];
        const { data, error } = await supabase.auth.signUp({
          email: email.trim(),
          password,
          options: {
            data: {
              full_name: displayName,
              email_updates_opt_in: Boolean(emailUpdatesOptIn),
              email_updates_updated_at: new Date().toISOString(),
            },
          },
        });
        if (error) throw error;
        if (!data.session) {
          setInfoMsg('Account created! Check your inbox to confirm, then sign in.');
          setMode('signin');
        }
      } else {
        const { error } = await supabase.auth.signInWithPassword({
          email: email.trim(),
          password,
        });
        if (error) throw error;
      }
    } catch (err) {
      setErrorMsg(err.message || 'Authentication failed.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleSignOut = async () => {
    if (supabase) await supabase.auth.signOut();
  };

  const renderAuthCard = (isModal = false) => (
    <div
      onClick={(e) => e.stopPropagation()}
      className="relative max-w-md w-full mx-auto bg-white dark:bg-[#0B1F17] border border-stone-200 dark:border-emerald-800 rounded-2xl shadow-lg p-6 space-y-5 text-stone-900 dark:text-emerald-50"
    >
      {isModal && (
        <button
          type="button"
          onClick={() => {
            setAuthModalOpen(false);
            setPendingAction(null);
          }}
          className="absolute right-4 top-4 p-1.5 rounded-lg text-stone-400 hover:text-stone-700 hover:bg-stone-100"
          aria-label="Close sign-in dialog"
        >
          <X className="w-4 h-4" />
        </button>
      )}

      <div className="text-center space-y-1.5">
        <div className="inline-flex items-center justify-center w-11 h-11 rounded-xl bg-emerald-50 text-emerald-700 border border-emerald-100 mb-1">
          <ShieldCheck className="w-6 h-6" />
        </div>
        <h2 className="text-xl font-bold text-stone-900 dark:text-white">Sign in to AI Mock Certs</h2>
        <p className="text-xs text-stone-500">
          Save your domain mastery progress, review missed questions, and participate in the forum.
        </p>
      </div>

      {/* Google SSO Button */}
      <button
        type="button"
        onClick={handleGoogleSSO}
        className="w-full flex items-center justify-center gap-2.5 bg-white hover:bg-stone-50 text-stone-800 font-semibold text-sm border border-stone-300 rounded-xl py-2.5 px-4 transition"
      >
        <svg className="w-4 h-4" viewBox="0 0 24 24">
          <path
            fill="#4285F4"
            d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17Z"
          />
          <path
            fill="#34A853"
            d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24Z"
          />
          <path
            fill="#FBBC05"
            d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14Z"
          />
          <path
            fill="#EA4335"
            d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96Z"
          />
        </svg>
                Continue with Google
      </button>

      {/* LinkedIn OIDC SSO Button */}
      <button
        type="button"
        onClick={handleLinkedInSSO}
        className="w-full flex items-center justify-center gap-2.5 bg-[#0A66C2] hover:bg-[#004182] text-white font-semibold text-sm rounded-xl py-2.5 px-4 transition"
      >
        <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M19 3A2 2 0 0 1 21 5V19A2 2 0 0 1 19 21H5A2 2 0 0 1 3 19V5A2 2 0 0 1 5 3H19M18.5 18.5V13.2A3.26 3.26 0 0 0 15.24 9.94C14.39 9.94 13.4 10.46 12.92 11.24V10.13H10.13V18.5H12.92V13.57C12.92 12.8 13.54 12.17 14.31 12.17A1.4 1.4 0 0 1 15.71 13.57V18.5H18.5M6.88 8.56A1.68 1.68 0 0 0 8.56 6.88C8.56 5.95 7.81 5.19 6.88 5.19A1.69 1.69 0 0 0 5.19 6.88C5.19 7.81 5.95 8.56 6.88 8.56M8.27 18.5V10.13H5.5V18.5H8.27Z" />
        </svg>
        Continue with LinkedIn
      </button>

      {mode !== 'reset' && (
        <label className="flex items-start gap-2.5 p-3 rounded-xl bg-stone-50 dark:bg-[#081711] border border-stone-200 dark:border-emerald-800/80 text-xs text-stone-700 dark:text-emerald-100/90 cursor-pointer">
          <input
            type="checkbox"
            checked={emailUpdatesOptIn}
            onChange={(e) => setEmailUpdatesOptIn(e.target.checked)}
            className="mt-0.5 w-4 h-4 rounded border-stone-300 text-emerald-700 focus:ring-emerald-600 cursor-pointer"
          />
          <span className="leading-snug">
            Email me occasional updates on new study cards, 1-min cheat sheets, and exam Q&amp;As (opt out anytime in Profile).
          </span>
        </label>
      )}

      <div className="relative flex items-center justify-center">
        <div className="border-t border-stone-200 w-full" />
        <span className="bg-white px-3 text-[11px] uppercase tracking-wider text-stone-400">
          or with email
        </span>
        <div className="border-t border-stone-200 w-full" />
      </div>

      {mode !== 'reset' && (
        <div className="grid grid-cols-2 bg-stone-100 p-1 rounded-xl text-xs font-semibold">
          <button
            type="button"
            onClick={() => {
              setMode('signin');
              setErrorMsg('');
              setInfoMsg('');
            }}
            className={`py-1.5 rounded-lg transition ${
              mode === 'signin' ? 'bg-white text-stone-900 shadow-xs' : 'text-stone-500'
            }`}
          >
            Sign In
          </button>
          <button
            type="button"
            onClick={() => {
              setMode('signup');
              setErrorMsg('');
              setInfoMsg('');
            }}
            className={`py-1.5 rounded-lg transition ${
              mode === 'signup' ? 'bg-white text-stone-900 shadow-xs' : 'text-stone-500'
            }`}
          >
            Create Account
          </button>
        </div>
      )}

      {errorMsg && (
        <div className="flex items-start gap-2 text-xs text-rose-700 bg-rose-50 border border-rose-200 rounded-xl p-3">
          <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
          <span>{errorMsg}</span>
        </div>
      )}

      {infoMsg && (
        <div className="flex items-start gap-2 text-xs text-emerald-800 bg-emerald-50 border border-emerald-200 rounded-xl p-3">
          <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
          <span>{infoMsg}</span>
        </div>
      )}

      <form onSubmit={handleEmailAuth} className="space-y-3">
        {mode === 'signup' && (
          <div>
            <label className="block text-xs font-medium text-stone-700 mb-1">Full Name</label>
            <div className="relative">
              <User className="w-4 h-4 text-stone-400 absolute left-3 top-2.5" />
              <input
                type="text"
                required
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="Your name"
                className="w-full pl-9 pr-3 py-2 text-sm border border-stone-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-600"
              />
            </div>
          </div>
        )}

        <div>
          <label className="block text-xs font-medium text-stone-700 mb-1">Email Address</label>
          <div className="relative">
            <Mail className="w-4 h-4 text-stone-400 absolute left-3 top-2.5" />
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className="w-full pl-9 pr-3 py-2 text-sm border border-stone-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-600"
            />
          </div>
        </div>

        {mode !== 'reset' && (
          <div>
            <div className="flex items-center justify-between mb-1">
              <label className="block text-xs font-medium text-stone-700">Password</label>
              {mode === 'signin' && (
                <button
                  type="button"
                  onClick={() => {
                    setMode('reset');
                    setErrorMsg('');
                    setInfoMsg('');
                  }}
                  className="text-[11px] text-emerald-700 hover:underline font-medium"
                >
                  Forgot password?
                </button>
              )}
            </div>
            <div className="relative">
              <Lock className="w-4 h-4 text-stone-400 absolute left-3 top-2.5" />
              <input
                type="password"
                required
                minLength={6}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="At least 6 characters"
                className="w-full pl-9 pr-3 py-2 text-sm border border-stone-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-600"
              />
            </div>
          </div>
        )}

        <button
          type="submit"
          disabled={submitting}
          className="w-full bg-emerald-700 hover:bg-emerald-800 disabled:opacity-60 text-white font-semibold text-sm py-2.5 rounded-xl transition"
        >
          {submitting
            ? 'Please wait...'
            : mode === 'signup'
            ? 'Create Free Account'
            : mode === 'reset'
            ? 'Send Reset Link'
            : 'Sign In'}
        </button>

        {mode === 'reset' && (
          <button
            type="button"
            onClick={() => setMode('signin')}
            className="w-full text-xs text-stone-500 hover:text-stone-800 pt-1"
          >
            Back to Sign In
          </button>
        )}
      </form>
    </div>
  );

  if (checkingAuth) {
    return (
      <div className="min-h-screen bg-stone-50 flex items-center justify-center text-sm text-stone-500">
        Loading AI Mock Certs...
      </div>
    );
  }

  if (LOCK_ENTIRE_APP && !session?.user) {
    return (
      <div className="min-h-screen bg-stone-50 flex flex-col justify-center px-4 py-10">
        {renderAuthCard(false)}
      </div>
    );
  }

  return (
    <>
      {typeof children === 'function'
        ? children({
            user: session?.user ?? null,
            requireAuth,
            signOut: handleSignOut,
          })
        : children}

      {authModalOpen && (
        <div
          onClick={() => {
            setAuthModalOpen(false);
            setPendingAction(null);
          }}
          className="fixed inset-0 z-50 bg-stone-900/55 backdrop-blur-xs flex items-center justify-center p-4"
        >
          {renderAuthCard(true)}
        </div>
      )}
    </>
  );
}