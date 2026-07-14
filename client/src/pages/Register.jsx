import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Register() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const { register } = useAuth();
  const navigate = useNavigate();

  const submit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      await register(name, email, password);
      navigate('/');
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed.');
    }
  };

  return (
    <div className="max-w-sm mx-auto px-4 py-14">
      <div className="glass-card rounded-[2rem] p-8 shadow-[0_28px_70px_-45px_rgba(0,0,0,0.8)]">
        <h1 className="font-bold text-3xl mb-2">Create your account</h1>
        <p className="text-sm text-muted mb-6">Join NikTro to track orders and save favorites.</p>
        <form onSubmit={submit} className="space-y-4">
          <div>
            <label className="text-xs text-muted uppercase">Full name</label>
            <input required value={name} onChange={(e) => setName(e.target.value)} className="w-full mt-3 bg-base/80 border border-border rounded-2xl px-4 py-3 text-sm text-text outline-none focus:border-teal focus:ring-2 focus:ring-teal/20" />
          </div>
          <div>
            <label className="text-xs text-muted uppercase">Email</label>
            <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} className="w-full mt-3 bg-base/80 border border-border rounded-2xl px-4 py-3 text-sm text-text outline-none focus:border-teal focus:ring-2 focus:ring-teal/20" />
          </div>
          <div>
            <label className="text-xs text-muted uppercase">Password</label>
            <input type="password" required minLength={6} value={password} onChange={(e) => setPassword(e.target.value)} className="w-full mt-3 bg-base/80 border border-border rounded-2xl px-4 py-3 text-sm text-text outline-none focus:border-teal focus:ring-2 focus:ring-teal/20" />
          </div>
          {error && <p className="text-xs text-danger">{error}</p>}
          <button type="submit" className="w-full rounded-full bg-accent text-black font-semibold py-3 text-sm hover:bg-accent/90 transition">Create account</button>
        </form>
        <p className="text-xs text-muted mt-5">Already have an account? <Link to="/login" className="text-teal">Log in</Link></p>
      </div>
    </div>
  );
}
