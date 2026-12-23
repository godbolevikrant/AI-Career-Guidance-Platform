import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
export default function Auth({ mode }) {
  const isRegister = mode === 'register'; const { login, register } = useAuth(); const navigate = useNavigate();
  const [form,setForm] = useState({name:'',email:'',password:''}); const [error,setError] = useState(''); const [busy,setBusy] = useState(false);
  const change = e => setForm({...form,[e.target.name]:e.target.value});
  const submit = async e => { e.preventDefault(); setBusy(true); setError(''); try { isRegister ? await register(form.name,form.email,form.password) : await login(form.email,form.password); navigate('/dashboard'); } catch(err) { setError(err.response?.data?.message || 'Unable to connect. Check the backend.'); } finally { setBusy(false); } };
  return <div className="container py-5"><div className="auth-card mx-auto"><span className="eyebrow">CAREERPATH AI</span><h1 className="h2 fw-bold mt-2">{isRegister?'Create your account':'Welcome back'}</h1><p className="text-secondary">{isRegister?'Start building a career plan that fits you.':'Sign in to continue your career journey.'}</p>
    <form onSubmit={submit}>{isRegister && <div className="mb-3"><label className="form-label">Full name</label><input className="form-control" name="name" value={form.name} onChange={change} required/></div>}
    <div className="mb-3"><label className="form-label">Email</label><input className="form-control" type="email" name="email" value={form.email} onChange={change} required/></div>
    <div className="mb-3"><label className="form-label">Password</label><input className="form-control" type="password" minLength="8" name="password" value={form.password} onChange={change} required/></div>
    {error && <div className="alert alert-danger">{error}</div>}<button disabled={busy} className="btn btn-primary w-100">{busy?'Please wait…':isRegister?'Create account':'Login'}</button></form>
    <p className="small text-center mt-3 mb-0">{isRegister?'Already registered?':'New to CareerPath AI?'} <Link to={isRegister?'/login':'/register'}>{isRegister?'Login':'Create an account'}</Link></p>
  </div></div>;
}
