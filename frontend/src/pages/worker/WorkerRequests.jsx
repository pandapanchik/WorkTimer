import { useState } from 'react';
import { FileText, Plus, Clock, X } from 'lucide-react';
import { useLang } from '../../contexts/LanguageContext';
import { REQUESTS } from '../../data/mockData';
import { useAuth } from '../../contexts/AuthContext';

const STATUS_CONFIG = {
  pending:  { label:'Pending',  cls:'bg-amber-500/10 text-amber-400 border-amber-500/20' },
  approved: { label:'Approved', cls:'bg-green-500/10 text-green-400 border-green-500/20' },
  rejected: { label:'Rejected', cls:'bg-ember/10 text-ember border-ember/20' },
};

export default function WorkerRequests() {
  const { t } = useLang();
  const { user } = useAuth();
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ type:'day_off', date:'', reason:'' });
  const [myRequests, setMyRequests] = useState(
    REQUESTS.filter(r => r.worker === 'Alisher Rahimov').slice(0,3)
  );
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = e => {
    e.preventDefault();
    setMyRequests(prev => [{
      id: Date.now(),
      worker: user?.full_name,
      type: form.type,
      date: form.date,
      reason: form.reason,
      status: 'pending',
      submitted: 'Just now',
    }, ...prev]);
    setForm({ type:'day_off', date:'', reason:'' });
    setShowForm(false);
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
  };

  return (
    <div className="space-y-5 animate-fade-in">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-sora font-bold text-xl">{t('requests')}</h1>
          <p className="text-xs text-[var(--text-3)] mt-0.5">Submit and track your day-off requests</p>
        </div>
        <button onClick={() => setShowForm(v=>!v)}
          className="flex items-center gap-2 px-4 py-2 rounded-lg text-white text-sm font-medium transition-all active:scale-95"
          style={{ background:'linear-gradient(135deg,#F97316,#EA6B0C)' }}>
          <Plus size={14} /> New Request
        </button>
      </div>

      {submitted && (
        <div className="p-3 rounded-lg bg-green-500/10 border border-green-500/20 text-green-400 text-sm text-center">
          ✓ Request submitted successfully. Waiting for admin approval.
        </div>
      )}

      {/* New request form */}
      {showForm && (
        <div className="card p-5 border-flame/20">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-sora font-semibold text-sm">New Request</h3>
            <button onClick={() => setShowForm(false)} className="p-1 hover:text-ember transition-colors">
              <X size={15} />
            </button>
          </div>
          <form onSubmit={handleSubmit} className="space-y-3">
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-medium text-[var(--text-2)] mb-1.5">Type</label>
                <select value={form.type} onChange={e => setForm(f=>({...f,type:e.target.value}))}
                  className="w-full bg-raised border border-border rounded-lg px-3 py-2 text-sm outline-none focus:border-flame transition-all">
                  <option value="day_off">Day Off</option>
                  <option value="sick">Sick Leave</option>
                  <option value="early_leave">Early Leave</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-medium text-[var(--text-2)] mb-1.5">Date *</label>
                <input type="date" value={form.date} onChange={e => setForm(f=>({...f,date:e.target.value}))} required
                  className="w-full bg-raised border border-border rounded-lg px-3 py-2 text-sm outline-none focus:border-flame transition-all font-mono" />
              </div>
            </div>
            <div>
              <label className="block text-xs font-medium text-[var(--text-2)] mb-1.5">Reason *</label>
              <textarea value={form.reason} onChange={e => setForm(f=>({...f,reason:e.target.value}))} required
                rows={3} placeholder="Explain your reason..."
                className="w-full bg-raised border border-border rounded-lg px-3 py-2 text-sm outline-none focus:border-flame transition-all resize-none" />
            </div>
            <div className="flex gap-2">
              <button type="button" onClick={() => setShowForm(false)}
                className="flex-1 py-2 rounded-lg border border-border text-sm hover:bg-hover transition-all">
                Cancel
              </button>
              <button type="submit"
                className="flex-1 py-2 rounded-lg text-white text-sm font-medium"
                style={{ background:'linear-gradient(135deg,#F97316,#EA6B0C)' }}>
                {t('submit')}
              </button>
            </div>
          </form>
        </div>
      )}

      {/* My requests */}
      <div className="space-y-2">
        {myRequests.map(req => {
          const sc = STATUS_CONFIG[req.status];
          return (
            <div key={req.id} className="card p-4 flex items-start gap-3">
              <div className="w-9 h-9 rounded-xl bg-blue-500/10 flex items-center justify-center flex-shrink-0">
                <FileText size={15} className="text-blue-400" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <p className="font-medium text-sm capitalize">{req.type.replace('_',' ')}</p>
                    <p className="text-xs font-mono text-[var(--text-3)] mt-0.5">{req.date}</p>
                  </div>
                  <span className={`text-[10px] px-2 py-0.5 rounded-full border font-medium flex-shrink-0 ${sc.cls}`}>
                    {sc.label}
                  </span>
                </div>
                <p className="text-xs text-[var(--text-2)] mt-1.5">{req.reason}</p>
                <div className="flex items-center gap-1 mt-1">
                  <Clock size={10} className="text-[var(--text-3)]" />
                  <span className="text-[10px] text-[var(--text-3)]">{req.submitted}</span>
                </div>
              </div>
            </div>
          );
        })}
        {myRequests.length === 0 && (
          <p className="text-center py-10 text-[var(--text-3)] text-sm">No requests yet</p>
        )}
      </div>
    </div>
  );
}
