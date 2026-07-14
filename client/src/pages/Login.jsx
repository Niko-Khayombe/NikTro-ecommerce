import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Eye, EyeOff } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { forgotPassword } from '../services/api';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPw, setShowPw] = useState(false);
  const [error, setError] = useState('');
  const [forgotMsg, setForgotMsg] = useState('');
  const { login } = useAuth();
  const navigate = useNavigate();

  const submit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      await login(email, password);
      navigate('/');
    } catch (err) {
      setError(err.response?.data?.message || 'Login failed.');
    }
  };

  const handleForgot = async () => {
    if (!email) return setError('Enter your email above first, then tap "Forgot password?"');
    const { data } = await forgotPassword(email);
    setForgotMsg(data.message);
  };

  return (
    <div className="max-w-sm mx-auto px-4 py-14">
      <div className="glass-card rounded-[2rem] p-8 shadow-[0_28px_70px_-45px_rgba(0,0,0,0.8)]">
        <h1 className="font-bold text-3xl mb-2">Log in</h1>
        <p className="text-sm text-muted mb-6">Welcome back to NikTro.</p>
        <form onSubmit={submit} className="space-y-4">
          <div>
            <label className="text-xs text-muted uppercase">Email</label>
            <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} className="w-full mt-3 bg-base/80 border border-border rounded-2xl px-4 py-3 text-sm text-text outline-none focus:border-teal focus:ring-2 focus:ring-teal/20" />
          </div>
          <div>
            <label className="text-xs text-muted uppercase">Password</label>
            <div className="relative mt-3">
              <input type={showPw ? 'text' : 'password'} required value={password} onChange={(e) => setPassword(e.target.value)} className="w-full bg-base/80 border border-border rounded-2xl px-4 py-3 pr-11 text-sm text-text outline-none focus:border-teal focus:ring-2 focus:ring-teal/20" />
              <button type="button" onClick={() => setShowPw((s) => !s)} className="absolute right-3 top-1/2 -translate-y-1/2 text-muted">{showPw ? <EyeOff size={16} /> : <Eye size={16} />}</button>
            </div>
            <button type="button" onClick={handleForgot} className="text-[11px] text-teal mt-2">Forgot password?</button>
          </div>
          {error && <p className="text-xs text-danger">{error}</p>}
          {forgotMsg && <p className="text-xs text-accent">{forgotMsg}</p>}
          <button type="submit" className="w-full rounded-full bg-accent text-black font-semibold py-3 text-sm hover:bg-accent/90 transition">Log in</button>
        </form>
        <p className="text-xs text-muted mt-5">Don't have an account? <Link to="/register" className="text-teal">Sign up</Link></p>
      </div>
    </div>
  );
}
