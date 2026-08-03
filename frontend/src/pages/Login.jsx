import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Flame, Eye, EyeOff, AlertCircle } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { useLang } from '../contexts/LanguageContext';
import { DEMO_USERS } from '../data/mockData';

export default function Login() {
  const [workerId, setWorkerId] = useState('');
  const [password, setPassword]   = useState('');
  const [showPwd, setShowPwd]     = useState(false);
  const [loading, setLoading]     = useState(false);
  const [error, setError]         = useState('');
  const { login } = useAuth();
  const { t, lang, changeLang } = useLang();
  const navigate = useNavigate();

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const user = await login(workerId.trim(), password.trim());
      if (user.role === 'super_admin' || user.role === 'local_manager') {
        navigate('/admin');
      } else {
        navigate('/worker');
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  function fillDemo(u) {
    setWorkerId(u.worker_id);
    setPassword(u.password);
    setError('');
  }

  return (
    <div className="min-h-screen bg-base flex items-center justify-center p-4 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-96 h-96 rounded-full opacity-5"
          style={{ background: 'radial-gradient(circle, #F97316, transparent)' }} />
        <div className="absolute -bottom-40 -left-40 w-96 h-96 rounded-full opacity-5"
          style={{ background: 'radial-gradient(circle, #F59E0B, transparent)' }} />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] opacity-[0.02]"
          style={{ background: 'radial-gradient(circle, #F97316, transparent)' }} />
      </div>

      <div className="w-full max-w-sm relative z-10 animate-slide-in">
        {/* Logo */}
        <div className="flex flex-col items-center mb-8">
          <div className="w-16 h-16 rounded-2xl flex items-center justify-center mb-4 shadow-lg"
            style={{ background: 'linear-gradient(135deg, #F97316, #F59E0B)' }}>
            <Flame size={32} className="text-white" />
          </div>
          <h1 className="font-sora font-bold text-2xl text-gradient">Kebab WMS</h1>
          <p className="text-xs text-[var(--text-3)] mt-1">Work Management System</p>
        </div>

        {/* Card */}
        <div className="card p-6 shadow-2xl">
          <h2 className="font-sora font-semibold text-lg mb-1">{t('welcome_back')}</h2>
          <p className="text-xs text-[var(--text-3)] mb-6">{t('enter_credentials')}</p>

          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Worker ID */}
            <div>
              <label className="block text-xs font-medium text-[var(--text-2)] mb-1.5">{t('worker_id')}</label>
              <input
                type="text"
                value={workerId}
                onChange={e => setWorkerId(e.target.value)}
                placeholder="e.g. 1001"
                required
                className="w-full bg-raised border border-border rounded-lg px-3 py-2.5 text-sm
                  placeholder-[var(--text-3)] outline-none focus:border-flame focus:ring-1 focus:ring-flame/30
                  transition-all font-mono"
              />
            </div>

            {/* Password */}
            <div>
              <label className="block text-xs font-medium text-[var(--text-2)] mb-1.5">{t('password')}</label>
              <div className="relative">
                <input
                  type={showPwd ? 'text' : 'password'}
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                  placeholder="KB-1001"
                  required
                  className="w-full bg-raised border border-border rounded-lg px-3 py-2.5 text-sm pr-10
                    placeholder-[var(--text-3)] outline-none focus:border-flame focus:ring-1 focus:ring-flame/30
                    transition-all font-mono"
                />
                <button type="button" onClick={() => setShowPwd(v => !v)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[var(--text-3)] hover:text-[var(--text-2)] transition-colors">
                  {showPwd ? <EyeOff size={15} /> : <Eye size={15} />}
                </button>
              </div>
            </div>

            {/* Error */}
            {error && (
              <div className="flex items-center gap-2 p-3 rounded-lg bg-ember/10 border border-ember/20 text-ember text-xs">
                <AlertCircle size={13} />
                {error}
              </div>
            )}

            {/* Submit */}
            <button type="submit" disabled={loading}
              className="w-full py-2.5 rounded-lg font-semibold text-sm text-white transition-all duration-200
                disabled:opacity-60 disabled:cursor-not-allowed active:scale-[0.98]"
              style={{ background: loading ? 'var(--bg-hover)' : 'linear-gradient(135deg, #F97316, #EA6B0C)' }}>
              {loading ? t('logging_in') : t('sign_in')}
            </button>
          </form>
        </div>

        {/* Demo quick-login */}
        <div className="mt-4 card p-4">
          <p className="text-[10px] text-[var(--text-3)] uppercase tracking-widest mb-3 font-medium">Demo accounts</p>
          <div className="space-y-1.5">
            {DEMO_USERS.map(u => (
              <button key={u.worker_id} onClick={() => fillDemo(u)}
                className="w-full flex items-center justify-between px-3 py-2 rounded-lg bg-raised
                  hover:bg-hover border border-border hover:border-flame/30 transition-all text-xs group">
                <div className="flex items-center gap-2">
                  <div className="w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-bold"
                    style={{ background: 'linear-gradient(135deg, #F97316, #F59E0B)', color:'white' }}>
                    {u.name.charAt(0)}
                  </div>
                  <span className="font-medium text-[var(--text-1)]">{u.name}</span>
                </div>
                <span className="font-mono text-[var(--text-3)] text-[10px] group-hover:text-flame transition-colors">
                  {u.worker_id}
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* Lang */}
        <div className="flex justify-center gap-2 mt-4">
          {['en','pl','uz'].map(l => (
            <button key={l} onClick={() => changeLang(l)}
              className={`px-3 py-1 rounded-full text-xs font-medium uppercase transition-all
                ${lang===l ? 'bg-flame text-white' : 'text-[var(--text-3)] hover:text-[var(--text-1)]'}`}>
              {l}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
