import { useState } from 'react';
import { AlertTriangle, Clock, ArrowLeftRight, Building2, X, Check, Eye } from 'lucide-react';
import { useLang } from '../../contexts/LanguageContext';
import { ALERTS } from '../../data/mockData';

const ALERT_CONFIG = {
  incomplete:    { icon: Clock,          color: '#F59E0B', bg: 'bg-amber-500/10',  border: 'border-amber-500/20', label: 'Missing Departure' },
  suspicious:    { icon: Eye,            color: '#F97316', bg: 'bg-flame/10',      border: 'border-flame/20',     label: 'Suspicious Time' },
  no_show_swap:  { icon: ArrowLeftRight, color: '#EF4444', bg: 'bg-ember/10',      border: 'border-ember/20',     label: 'No-Show (Swap)' },
  absent:        { icon: AlertTriangle,  color: '#EF4444', bg: 'bg-ember/10',      border: 'border-ember/20',     label: 'Absent' },
  double_branch: { icon: Building2,      color: '#EF4444', bg: 'bg-ember/10',      border: 'border-ember/20',     label: 'Double Branch' },
};

export default function Alerts() {
  const { t } = useLang();
  const [alerts, setAlerts] = useState(ALERTS);
  const [filter, setFilter] = useState('');
  const [suspiciousModal, setSuspiciousModal] = useState(null);

  const filtered = filter ? alerts.filter(a => a.type === filter) : alerts;

  const dismiss = (id) => setAlerts(prev => prev.filter(a => a.id !== id));

  const approveSuspicious = (id, approved) => {
    setAlerts(prev => prev.filter(a => a.id !== id));
    setSuspiciousModal(null);
  };

  return (
    <div className="space-y-5 animate-fade-in">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-sora font-bold text-xl">{t('alerts')}</h1>
          <p className="text-xs text-[var(--text-3)] mt-0.5">{alerts.length} active alerts require attention</p>
        </div>
      </div>

      {/* Filter chips */}
      <div className="flex items-center gap-2 flex-wrap">
        <button onClick={() => setFilter('')}
          className={`px-3 py-1.5 rounded-full text-xs font-medium transition-all border
            ${!filter ? 'bg-flame text-white border-flame' : 'border-border text-[var(--text-2)] hover:border-flame/40'}`}>
          All ({alerts.length})
        </button>
        {Object.entries(ALERT_CONFIG).map(([type, cfg]) => {
          const count = alerts.filter(a=>a.type===type).length;
          if (!count) return null;
          return (
            <button key={type} onClick={() => setFilter(type)}
              className={`px-3 py-1.5 rounded-full text-xs font-medium transition-all border
                ${filter===type ? 'text-white border-transparent' : 'border-border text-[var(--text-2)] hover:border-opacity-40'}`}
              style={filter===type ? { background:cfg.color } : {}}>
              {cfg.label} ({count})
            </button>
          );
        })}
      </div>

      {/* Alerts list */}
      <div className="space-y-3">
        {filtered.map(alert => {
          const cfg = ALERT_CONFIG[alert.type] || ALERT_CONFIG.absent;
          const Icon = cfg.icon;
          return (
            <div key={alert.id}
              className={`card p-4 border ${cfg.border} flex items-start gap-4 transition-all hover:border-opacity-50`}>
              <div className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 ${cfg.bg}`}>
                <Icon size={18} style={{ color: cfg.color }} />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <p className="font-semibold text-sm">{alert.worker}</p>
                    <p className="text-xs text-[var(--text-3)] mt-0.5">{alert.branch}</p>
                  </div>
                  <span className={`text-xs px-2 py-0.5 rounded-full flex-shrink-0 font-medium ${cfg.bg} border ${cfg.border}`}
                    style={{ color: cfg.color }}>
                    {cfg.label}
                  </span>
                </div>
                <p className="text-xs text-[var(--text-2)] mt-2">{alert.msg}</p>
                {alert.time !== '—' && (
                  <p className="text-[10px] text-[var(--text-3)] mt-1 font-mono">Time: {alert.time}</p>
                )}
              </div>
              <div className="flex flex-col gap-1.5 flex-shrink-0">
                {alert.type === 'suspicious' && (
                  <button onClick={() => setSuspiciousModal(alert)}
                    className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-all"
                    style={{ background:'linear-gradient(135deg,#F97316,#EA6B0C)', color:'white' }}>
                    Review
                  </button>
                )}
                {(alert.type === 'incomplete') && (
                  <button
                    className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-raised border border-border text-xs hover:bg-hover transition-all">
                    Enter time
                  </button>
                )}
                <button onClick={() => dismiss(alert.id)}
                  className="p-1.5 rounded-lg hover:bg-hover text-[var(--text-3)] hover:text-[var(--text-1)] transition-all">
                  <X size={14} />
                </button>
              </div>
            </div>
          );
        })}
        {filtered.length === 0 && (
          <div className="py-16 text-center">
            <div className="w-12 h-12 rounded-full bg-green-500/10 flex items-center justify-center mx-auto mb-3">
              <Check size={20} className="text-green-400" />
            </div>
            <p className="font-sora font-semibold text-sm text-green-400">All clear!</p>
            <p className="text-xs text-[var(--text-3)] mt-1">No alerts at the moment</p>
          </div>
        )}
      </div>

      {/* Suspicious time review modal */}
      {suspiciousModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setSuspiciousModal(null)} />
          <div className="relative card p-6 w-full max-w-md shadow-2xl animate-slide-in">
            <h3 className="font-sora font-semibold text-base mb-1">Review Suspicious Time</h3>
            <p className="text-xs text-[var(--text-3)] mb-5">Worker: <strong className="text-[var(--text-1)]">{suspiciousModal.worker}</strong></p>

            <div className="space-y-3 mb-5">
              <div className="flex justify-between text-sm">
                <span className="text-[var(--text-3)]">Shift end</span>
                <span className="font-mono">17:00</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-[var(--text-3)]">Stop Work pressed</span>
                <span className="font-mono text-flame">{suspiciousModal.time}</span>
              </div>
              <div className="flex justify-between text-sm border-t border-border pt-3">
                <span className="text-[var(--text-3)]">Reason</span>
                <span className="text-amber">{suspiciousModal.msg}</span>
              </div>
            </div>

            <div className="flex gap-3">
              <button onClick={() => approveSuspicious(suspiciousModal.id, false)}
                className="flex-1 py-2.5 rounded-lg border border-ember/30 bg-ember/10 text-ember text-sm font-medium hover:bg-ember/20 transition-all">
                Reject — use shift end time
              </button>
              <button onClick={() => approveSuspicious(suspiciousModal.id, true)}
                className="flex-1 py-2.5 rounded-lg border border-green-500/30 bg-green-500/10 text-green-400 text-sm font-medium hover:bg-green-500/20 transition-all">
                Approve — use actual time
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
