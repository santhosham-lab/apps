import { useState } from 'react';
import type { FormEvent } from 'react';
import { ArrowLeft, CheckCircle2, LoaderCircle, LockKeyhole, Mail, UserRound, X } from 'lucide-react';
import { isSupabaseConfigured, supabase } from '../lib/supabase';
import type { Session } from '@supabase/supabase-js';

type Props = { session: Session | null; onClose: () => void };

export default function AuthPanel({ session, onClose }: Props) {
  const [mode, setMode] = useState<'signin' | 'signup'>('signin');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!supabase) return;
    setBusy(true);
    setError('');
    setNotice('');
    try {
      if (mode === 'signup') {
        const { data, error: authError } = await supabase.auth.signUp({
          email: email.trim(),
          password,
          options: { data: { display_name: name.trim() } },
        });
        if (authError) throw authError;
        if (!data.session) {
          setNotice('Account created. Check your email to confirm your address, then sign in.');
        } else {
          setNotice('Your account is ready.');
        }
      } else {
        const { error: authError } = await supabase.auth.signInWithPassword({
          email: email.trim(),
          password,
        });
        if (authError) throw authError;
      }
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : 'Unable to complete the request. Try again.');
    } finally {
      setBusy(false);
    }
  };

  const signOut = async () => {
    if (!supabase) return;
    setBusy(true);
    setError('');
    try {
      const { error: authError } = await supabase.auth.signOut();
      if (authError) throw authError;
      onClose();
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : 'Unable to sign out. Try again.');
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="auth-backdrop" role="presentation" onMouseDown={event => { if (event.target === event.currentTarget) onClose(); }}>
      <section className="auth-panel" role="dialog" aria-modal="true" aria-labelledby="auth-title">
        <div className="auth-panel-top">
          <button className="icon-button" onClick={onClose} aria-label="Close account panel"><X size={18}/></button>
          <span className="auth-brand">bhasha<span>.</span></span>
        </div>
        {!isSupabaseConfigured ? (
          <div className="auth-body">
            <div className="auth-symbol"><LockKeyhole size={24}/></div>
            <p className="eyebrow">ACCOUNT SETUP</p>
            <h2 id="auth-title">Cloud accounts are not connected yet.</h2>
            <p className="muted">The sign-in flow is ready, but this app needs its own Supabase project URL and public anon key before accounts and cloud sync can be enabled.</p>
            <div className="auth-setup-note">Your current lesson progress remains saved locally on this device.</div>
            <button className="primary-button full" onClick={onClose}>Back to learning</button>
          </div>
        ) : session ? (
          <div className="auth-body">
            <div className="auth-symbol success"><CheckCircle2 size={24}/></div>
            <p className="eyebrow">ACCOUNT CONNECTED</p>
            <h2 id="auth-title">You’re signed in.</h2>
            <p className="muted">{session.user.email}</p>
            {error && <p className="auth-error" role="alert">{error}</p>}
            <button className="primary-button full" disabled={busy} onClick={signOut}>{busy ? <LoaderCircle className="spin" size={16}/> : null} Sign out</button>
          </div>
        ) : (
          <div className="auth-body">
            <p className="eyebrow">YOUR LEARNING ACCOUNT</p>
            <h2 id="auth-title">{mode === 'signin' ? 'Welcome back.' : 'Create your account.'}</h2>
            <p className="muted">{mode === 'signin' ? 'Sign in to continue your learning journey.' : 'Save your learning journey and prepare for progress sync.'}</p>
            <div className="auth-tabs">
              <button className={mode === 'signin' ? 'auth-tab active' : 'auth-tab'} onClick={() => { setMode('signin'); setError(''); setNotice(''); }}>Sign in</button>
              <button className={mode === 'signup' ? 'auth-tab active' : 'auth-tab'} onClick={() => { setMode('signup'); setError(''); setNotice(''); }}>Create account</button>
            </div>
            <form className="auth-form" onSubmit={submit}>
              {mode === 'signup' && <label><span>Your name</span><div className="auth-input"><UserRound size={16}/><input autoComplete="name" value={name} onChange={event=>setName(event.target.value)} placeholder="Name" required/></div></label>}
              <label><span>Email address</span><div className="auth-input"><Mail size={16}/><input type="email" autoComplete="email" value={email} onChange={event=>setEmail(event.target.value)} placeholder="you@example.com" required/></div></label>
              <label><span>Password</span><div className="auth-input"><LockKeyhole size={16}/><input type="password" autoComplete={mode==='signin'?'current-password':'new-password'} minLength={8} value={password} onChange={event=>setPassword(event.target.value)} placeholder="At least 8 characters" required/></div></label>
              {error && <p className="auth-error" role="alert">{error}</p>}
              {notice && <p className="auth-notice" role="status">{notice}</p>}
              <button className="primary-button full" type="submit" disabled={busy}>{busy ? <LoaderCircle className="spin" size={16}/> : null}{mode === 'signin' ? 'Sign in' : 'Create account'}</button>
            </form>
            <p className="auth-footnote">Your password is handled by Supabase Auth. Bhasha does not store or log your password.</p>
          </div>
        )}
      </section>
    </div>
  );
}
