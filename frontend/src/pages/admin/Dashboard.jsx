import { useState, useEffect } from 'react';
import { Users, Building2, Bell, FileText, TrendingUp, Clock, AlertTriangle, CheckCircle2 } from 'lucide-react';
import { useLang } from '../../contexts/LanguageContext';
import { DASHBOARD_STATS, BRANCH_STATUS, ALERTS, TIME_RECORDS } from '../../data/mockData';

function StatCard({ icon: Icon, label, value, sub, color, pulse }) {
  return (
    <div className="card p-5 hover:border-flame/20 transition-all duration-200 hover:-translate-y-0.5">
      <div className="flex items-start justify-between mb-3">
        <div className="p-2 rounded-lg" style={{ background: `${color}18` }}>
          <Icon size={18} style={{ color }} />
        </div>
        {pulse && <span className="w-2 h-2 rounded-full dot-live" style={{ background: color }} />}
      </div>
      <p className="text-2xl font-sora font-bold">{value}</p>
      <p className="text-xs text-[var(--text-2)] mt-0.5">{label}</p>
      {sub && <p className="text-[10px] text-[var(--text-3)] mt-1">{sub}</p>}
    </div>
  );
}

function BranchRow({ branch }) {
  const pct = Math.round((branch.working / branch.scheduled) * 100);
  const isUnderstaffed = branch.status === 'understaffed';

  return (
    <div className="flex items-center gap-4 py-2.5 border-b border-border last:border-0">
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2">
          <span className="text-sm font-medium truncate">{branch.name}</span>
          <span className="text-[10px] text-[var(--text-3)]">{branch.city}</span>
        </div>
        <div className="flex items-center gap-2 mt-1">
          <div className="flex-1 h-1.5 bg-border rounded-full overflow-hidden">
            <div className="h-full rounded-full transition-all duration-500"
              style={{
                width: `${pct}%`,
                background: isUnderstaffed ? '#EF4444' : 'linear-gradient(90deg, #F97316, #F59E0B)'
              }} />
          </div>
          <span className="text-[10px] font-mono text-[var(--text-3)]">{branch.working}/{branch.scheduled}</span>
        </div>
      </div>
      <span className={`text-xs px-2 py-0.5 rounded-full font-medium flex-shrink-0 ${
        isUnderstaffed
          ? 'bg-ember/10 text-ember border border-ember/20'
          : 'bg-green-500/10 text-green-400 border border-green-500/20'
      }`}>
        {isUnderstaffed ? '⚠ Short' : '✓ OK'}
      </span>
    </div>
  );
}

function AlertRow({ alert }) {
  const config = {
    incomplete:   { color: '#F59E0B', bg: 'bg-amber-500/10', label: 'Missing Departure' },
    suspicious:   { color: '#F97316', bg: 'bg-flame/10',     label: 'Suspicious Time' },
    no_show_swap: { color: '#EF4444', bg: 'bg-ember/10',     label: 'No-Show Swap' },
    absent:       { color: '#EF4444', bg: 'bg-ember/10',     label: 'Absent' },
    double_branch:{ color: '#EF4444', bg: 'bg-ember/10',     label: 'Double Branch' },
  }[alert.type] || { color: '#6B7280', bg: 'bg-gray-500/10', label: alert.type };

  return (
    <div className="flex items-center gap-3 py-2.5 border-b border-border last:border-0">
      <div className={`w-2 h-2 rounded-full flex-shrink-0`} style={{ background: config.color }} />
      <div className="flex-1 min-w-0">
        <p className="text-sm font-medium truncate">{alert.worker}</p>
        <p className="text-xs text-[var(--text-3)] truncate">{alert.branch} · {alert.msg}</p>
      </div>
      <span className={`text-[10px] px-2 py-0.5 rounded-full ${config.bg} flex-shrink-0`}
        style={{ color: config.color }}>
        {config.label}
      </span>
    </div>
  );
}

export default function Dashboard() {
  const { t } = useLang();
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const id = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(id);
  }, []);

  const stats = DASHBOARD_STATS;

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-sora font-bold text-xl">{t('dashboard')}</h1>
          <p className="text-xs text-[var(--text-3)] mt-0.5">Real-time overview of all branches</p>
        </div>
        <div className="text-right">
          <p className="font-mono text-xl font-bold text-gradient">
            {time.toLocaleTimeString('pl-PL', { hour:'2-digit', minute:'2-digit', second:'2-digit' })}
          </p>
          <p className="text-xs text-[var(--text-3)]">Warsaw time</p>
        </div>
      </div>

      {/* Stats grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          icon={Users}
          label={t('working_now')}
          value={stats.working_now}
          sub={`of ${stats.total_workers} total`}
          color="#F97316"
          pulse
        />
        <StatCard
          icon={Building2}
          label={t('understaffed')}
          value={stats.understaffed_branches}
          sub="of 17 branches"
          color="#EF4444"
        />
        <StatCard
          icon={Bell}
          label={t('open_alerts')}
          value={stats.open_alerts}
          sub={`${stats.pending_suspicious} suspicious`}
          color="#F59E0B"
        />
        <StatCard
          icon={FileText}
          label={t('pending_requests')}
          value={stats.pending_requests}
          sub="awaiting approval"
          color="#60A5FA"
        />
      </div>

      {/* Today summary cards */}
      <div className="grid grid-cols-2 gap-4">
        <div className="card p-5">
          <div className="flex items-center gap-2 mb-3">
            <Clock size={15} className="text-flame" />
            <h3 className="font-sora font-semibold text-sm">Today's Hours</h3>
          </div>
          <p className="text-3xl font-sora font-bold">{stats.today_hours}
            <span className="text-base font-normal text-[var(--text-3)] ml-1">hrs</span>
          </p>
          <p className="text-xs text-[var(--text-3)] mt-1">Across all 17 branches</p>
        </div>
        <div className="card p-5">
          <div className="flex items-center gap-2 mb-3">
            <TrendingUp size={15} className="text-green-400" />
            <h3 className="font-sora font-semibold text-sm">Today's Payroll</h3>
          </div>
          <p className="text-3xl font-sora font-bold">{stats.today_salary.toLocaleString()}
            <span className="text-base font-normal text-[var(--text-3)] ml-1">zł</span>
          </p>
          <p className="text-xs text-[var(--text-3)] mt-1">Estimated based on hours</p>
        </div>
      </div>

      {/* Two-column: branches + alerts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Branch overview */}
        <div className="card p-5">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-sora font-semibold text-sm">{t('branch_overview')}</h3>
            <span className="text-[10px] text-[var(--text-3)] font-mono">
              {stats.working_now} / {stats.total_workers} active
            </span>
          </div>
          <div className="max-h-64 overflow-y-auto pr-1">
            {BRANCH_STATUS.map(b => <BranchRow key={b.id} branch={b} />)}
          </div>
        </div>

        {/* Alerts */}
        <div className="card p-5">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-sora font-semibold text-sm">{t('recent_alerts')}</h3>
            <span className="text-xs px-2 py-0.5 rounded-full bg-ember/10 text-ember border border-ember/20">
              {ALERTS.length} open
            </span>
          </div>
          <div>
            {ALERTS.map(a => <AlertRow key={a.id} alert={a} />)}
          </div>
          <a href="/admin/alerts"
            className="flex items-center justify-center mt-3 py-2 rounded-lg bg-raised hover:bg-hover
              text-xs text-[var(--text-2)] hover:text-flame transition-all border border-border">
            View all alerts →
          </a>
        </div>
      </div>

      {/* Live time records */}
      <div className="card p-5">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-sora font-semibold text-sm">Today's Time Records</h3>
          <div className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-green-400 dot-live" />
            <span className="text-[10px] text-[var(--text-3)]">Live</span>
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-xs">
            <thead>
              <tr className="border-b border-border">
                {['Worker','Branch','Arrival','Departure','Hours','Salary','Status'].map(h => (
                  <th key={h} className="text-left py-2 px-3 text-[var(--text-3)] font-medium">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {TIME_RECORDS.map(r => (
                <tr key={r.id} className="border-b border-border/50 table-row transition-colors">
                  <td className="py-2 px-3 font-medium">{r.worker_name}</td>
                  <td className="py-2 px-3 text-[var(--text-2)]">{r.branch}</td>
                  <td className="py-2 px-3 font-mono">{r.arrival || '—'}</td>
                  <td className="py-2 px-3 font-mono">{r.departure || '—'}</td>
                  <td className="py-2 px-3 font-mono">{r.hours ? `${r.hours}h` : '—'}</td>
                  <td className="py-2 px-3 font-mono">{r.salary ? `${r.salary} zł` : '—'}</td>
                  <td className="py-2 px-3">
                    <StatusBadge status={r.status} suspicious={r.suspicious} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

function StatusBadge({ status, suspicious }) {
  if (suspicious === 'pending') {
    return <span className="px-2 py-0.5 rounded-full text-[10px] bg-flame/10 text-flame-light border border-flame/20">⚠ Suspicious</span>;
  }
  const map = {
    worked:     { cls: 'bg-green-500/10 text-green-400 border-green-500/20', label: '✅ Worked' },
    incomplete: { cls: 'bg-amber-500/10 text-amber-400 border-amber-500/20', label: '🟡 Incomplete' },
    absent:     { cls: 'bg-ember/10 text-ember border-ember/20',             label: '🔴 Absent' },
    wolne:      { cls: 'bg-gray-500/10 text-gray-400 border-gray-500/20',    label: '⚫ Wolne' },
    sick:       { cls: 'bg-orange-500/10 text-orange-400 border-orange-500/20',label: '🟠 Sick' },
  }[status] || { cls: 'bg-gray-500/10 text-gray-400', label: status };

  return <span className={`px-2 py-0.5 rounded-full text-[10px] border ${map.cls}`}>{map.label}</span>;
}
