import { useState } from 'react';
import { Check, X, FileText, Clock } from 'lucide-react';
import { useLang } from '../../contexts/LanguageContext';
import { REQUESTS } from '../../data/mockData';

const TYPE_CONFIG = {
  day_off: { label: 'Day Off',   color: '#60A5FA', bg: 'bg-blue-500/10',   border: 'border-blue-500/20' },
  sick:    { label: 'Sick',      color: '#F59E0B', bg: 'bg-amber-500/10',  border: 'border-amber-500/20' },
  early_leave:{ label:'Early Leave',color:'#F97316', bg:'bg-flame/10',   border:'border-flame/20' },
};

const STATUS_CONFIG = {
  pending:  { label: 'Pending',  cls: 'bg-amber-500/10 text-amber-400 border-amber-500/20' },
  approved: { label: 'Approved', cls: 'bg-green-500/10 text-green-400 border-green-500/20' },
  rejected: { label: 'Rejected', cls: 'bg-ember/10 text-ember border-ember/20' },
};

export default function Requests() {
  const { t } = useLang();
  const [requests, setRequests] = useState(REQUESTS);
  const [filter, setFilter] = useState('pending');

  const updateStatus = (id, status) =>
    setRequests(prev => prev.map(r => r.id === id ? { ...r, status } : r));

  const filtered = filter === 'all' ? requests : requests.filter(r => r.status === filter);

  const counts = {
    all:      requests.length,
    pending:  requests.filter(r=>r.status==='pending').length,
    approved: requests.filter(r=>r.status==='approved').length,
    rejected: requests.filter(r=>r.status==='rejected').length,
  };

  return (
    <div className="space-y-5 animate-fade-in">
      <div>
        <h1 className="font-sora font-bold text-xl">{t('requests')}</h1>
        <p className="text-xs text-[var(--text-3)] mt-0.5">Workers' unplanned day-off and sick leave requests</p>
      </div>

      {/* Filter tabs */}
      <div className="flex items-center gap-1 bg-raised border border-border rounded-lg p-1 w-fit">
        {['all','pending','approved','rejected'].map(s => (
          <button key={s} onClick={() => setFilter(s)}
            className={`px-3 py-1.5 rounded-md text-xs font-medium capitalize transition-all
              ${filter===s ? 'bg-flame text-white' : 'text-[var(--text-3)] hover:text-[var(--text-1)]'}`}>
            {s} {counts[s] > 0 && `(${counts[s]})`}
          </button>
        ))}
      </div>

      {/* Requests */}
      <div className="space-y-3">
        {filtered.map(req => {
          const typeCfg = TYPE_CONFIG[req.type] || TYPE_CONFIG.day_off;
          const statusCfg = STATUS_CONFIG[req.status];
          return (
            <div key={req.id} className="card p-4 flex items-start gap-4">
              <div className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 ${typeCfg.bg} border ${typeCfg.border}`}>
                <FileText size={16} style={{ color: typeCfg.color }} />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="font-semibold text-sm">{req.worker}</p>
                    <div className="flex items-center gap-2 mt-1">
                      <span className={`text-[10px] px-2 py-0.5 rounded-full border ${typeCfg.bg} ${typeCfg.border}`}
                        style={{ color:typeCfg.color }}>{typeCfg.label}</span>
                      <span className="text-[10px] text-[var(--text-3)] font-mono">{req.date}</span>
                    </div>
                  </div>
                  <span className={`text-[10px] px-2 py-0.5 rounded-full border font-medium flex-shrink-0 ${statusCfg.cls}`}>
                    {statusCfg.label}
                  </span>
                </div>
                <p className="text-xs text-[var(--text-2)] mt-2">
                  <span className="text-[var(--text-3)]">Reason: </span>{req.reason}
                </p>
                <div className="flex items-center gap-1 mt-1">
                  <Clock size={10} className="text-[var(--text-3)]" />
                  <span className="text-[10px] text-[var(--text-3)]">{req.submitted}</span>
                </div>
              </div>
              {req.status === 'pending' && (
                <div className="flex flex-col gap-1.5 flex-shrink-0">
                  <button onClick={() => updateStatus(req.id, 'approved')}
                    className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-green-500/10 border border-green-500/20 text-green-400 text-xs font-medium hover:bg-green-500/20 transition-all">
                    <Check size={12} /> {t('approve')}
                  </button>
                  <button onClick={() => updateStatus(req.id, 'rejected')}
                    className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-ember/10 border border-ember/20 text-ember text-xs font-medium hover:bg-ember/20 transition-all">
                    <X size={12} /> {t('reject')}
                  </button>
                </div>
              )}
            </div>
          );
        })}
        {filtered.length === 0 && (
          <div className="py-16 text-center text-[var(--text-3)] text-sm">{t('no_data')}</div>
        )}
      </div>
    </div>
  );
}
