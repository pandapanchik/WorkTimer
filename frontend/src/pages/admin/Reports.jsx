import { useState } from 'react';
import { Download, BarChart3, TrendingUp, Users, Building2 } from 'lucide-react';
import { useLang } from '../../contexts/LanguageContext';
import { WORKERS, BRANCHES, TIME_RECORDS } from '../../data/mockData';

function WorkerReport({ worker, records }) {
  const workerRecords = records.filter(r => r.worker_id === worker.id);
  const totalHours = workerRecords.reduce((a, r) => a + (r.hours || 0), 0);
  const totalSalary = workerRecords.reduce((a, r) => a + (r.salary || 0), 0);
  const workedDays = workerRecords.filter(r => r.status === 'worked').length;
  const absentDays = workerRecords.filter(r => r.status === 'absent').length;

  return (
    <tr className="border-b border-border/50 table-row text-xs">
      <td className="py-3 px-4">
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-bold"
            style={{ background:'linear-gradient(135deg,#F97316,#F59E0B)', color:'white' }}>
            {worker.full_name.charAt(0)}
          </div>
          <div>
            <p className="font-medium">{worker.full_name}</p>
            <p className="text-[var(--text-3)] text-[10px]">#{worker.worker_id}</p>
          </div>
        </div>
      </td>
      <td className="py-3 px-4 text-[var(--text-2)]">
        {BRANCHES.find(b=>b.id===worker.branch_id)?.name || '—'}
      </td>
      <td className="py-3 px-4 font-mono text-center">{workedDays}</td>
      <td className="py-3 px-4 font-mono text-center text-ember">{absentDays}</td>
      <td className="py-3 px-4 font-mono text-flame font-semibold">{totalHours.toFixed(1)}h</td>
      <td className="py-3 px-4 font-mono text-[var(--text-3)] text-[10px]">{worker.hourly_rate} zł/h</td>
      <td className="py-3 px-4 font-mono font-bold text-green-400">{totalSalary.toFixed(2)} zł</td>
    </tr>
  );
}

export default function Reports() {
  const { t } = useLang();
  const [period, setPeriod] = useState('week');
  const [viewMode, setViewMode] = useState('workers');
  const [branchFilter, setBranchFilter] = useState('');

  const workers = WORKERS.filter(w => w.role !== 'super_admin');
  const filtered = branchFilter ? workers.filter(w => w.branch_id === parseInt(branchFilter)) : workers;

  const totalHours = TIME_RECORDS.reduce((a,r) => a + (r.hours || 0), 0);
  const totalSalary = TIME_RECORDS.reduce((a,r) => a + (r.salary || 0), 0);

  return (
    <div className="space-y-5 animate-fade-in">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-sora font-bold text-xl">{t('reports')}</h1>
          <p className="text-xs text-[var(--text-3)] mt-0.5">Hours and salary reports by worker and branch</p>
        </div>
        <button className="flex items-center gap-1.5 px-4 py-2 rounded-lg text-white text-sm font-medium transition-all"
          style={{ background:'linear-gradient(135deg,#F97316,#EA6B0C)' }}>
          <Download size={14} /> Export
        </button>
      </div>

      {/* Controls */}
      <div className="flex items-center gap-3 flex-wrap">
        {/* Period */}
        <div className="flex items-center gap-1 bg-raised border border-border rounded-lg p-1">
          {['day','week','month'].map(p => (
            <button key={p} onClick={() => setPeriod(p)}
              className={`px-3 py-1.5 rounded-md text-xs font-medium capitalize transition-all
                ${period===p ? 'bg-flame text-white' : 'text-[var(--text-3)] hover:text-[var(--text-1)]'}`}>
              {t(p)}
            </button>
          ))}
        </div>

        {/* View mode */}
        <div className="flex items-center gap-1 bg-raised border border-border rounded-lg p-1">
          <button onClick={() => setViewMode('workers')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium transition-all
              ${viewMode==='workers' ? 'bg-flame text-white' : 'text-[var(--text-3)] hover:text-[var(--text-1)]'}`}>
            <Users size={12} /> Workers
          </button>
          <button onClick={() => setViewMode('branches')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium transition-all
              ${viewMode==='branches' ? 'bg-flame text-white' : 'text-[var(--text-3)] hover:text-[var(--text-1)]'}`}>
            <Building2 size={12} /> Branches
          </button>
        </div>

        {/* Branch filter */}
        <select value={branchFilter} onChange={e => setBranchFilter(e.target.value)}
          className="bg-surface border border-border rounded-lg px-3 py-2 text-xs outline-none focus:border-flame transition-all">
          <option value="">All Branches</option>
          {BRANCHES.map(b => <option key={b.id} value={b.id}>{b.name} ({b.city})</option>)}
        </select>
      </div>

      {/* Summary cards */}
      <div className="grid grid-cols-3 gap-4">
        <div className="card p-4">
          <p className="text-[10px] text-[var(--text-3)] uppercase tracking-wide mb-1">Total Hours</p>
          <p className="font-sora font-bold text-2xl text-flame">{totalHours.toFixed(1)}<span className="text-sm font-normal text-[var(--text-3)] ml-1">h</span></p>
        </div>
        <div className="card p-4">
          <p className="text-[10px] text-[var(--text-3)] uppercase tracking-wide mb-1">Total Payroll</p>
          <p className="font-sora font-bold text-2xl text-green-400">{totalSalary.toFixed(0)}<span className="text-sm font-normal text-[var(--text-3)] ml-1">zł</span></p>
        </div>
        <div className="card p-4">
          <p className="text-[10px] text-[var(--text-3)] uppercase tracking-wide mb-1">Avg per Worker</p>
          <p className="font-sora font-bold text-2xl">{(totalSalary / Math.max(workers.length,1)).toFixed(0)}<span className="text-sm font-normal text-[var(--text-3)] ml-1">zł</span></p>
        </div>
      </div>

      {viewMode === 'workers' && (
        <div className="card overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border bg-raised text-xs">
                  {['Worker','Branch','Days Worked','Days Absent','Total Hours','Rate','Total Salary'].map(h => (
                    <th key={h} className="text-left py-3 px-4 text-[var(--text-3)] font-medium whitespace-nowrap">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {filtered.map(w => <WorkerReport key={w.id} worker={w} records={TIME_RECORDS} />)}
              </tbody>
              <tfoot>
                <tr className="border-t border-border bg-raised/50 text-xs">
                  <td colSpan={4} className="py-3 px-4 font-semibold text-[var(--text-2)]">Totals</td>
                  <td className="py-3 px-4 font-mono font-bold text-flame">{totalHours.toFixed(1)}h</td>
                  <td className="py-3 px-4" />
                  <td className="py-3 px-4 font-mono font-bold text-green-400">{totalSalary.toFixed(2)} zł</td>
                </tr>
              </tfoot>
            </table>
          </div>
        </div>
      )}

      {viewMode === 'branches' && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {BRANCHES.slice(0, 6).map(b => {
            const branchWorkers = workers.filter(w => w.branch_id === b.id);
            const branchRecords = TIME_RECORDS.filter(r => r.branch_id === b.id);
            const bHours  = branchRecords.reduce((a,r) => a+(r.hours||0), 0);
            const bSalary = branchRecords.reduce((a,r) => a+(r.salary||0), 0);
            return (
              <div key={b.id} className="card p-4">
                <h4 className="font-sora font-semibold text-sm mb-1">{b.name}</h4>
                <p className="text-xs text-[var(--text-3)] mb-3">{b.city} · {branchWorkers.length} workers</p>
                <div className="space-y-2 text-xs">
                  <div className="flex justify-between">
                    <span className="text-[var(--text-3)]">Hours</span>
                    <span className="font-mono text-flame">{bHours.toFixed(1)}h</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[var(--text-3)]">Payroll</span>
                    <span className="font-mono text-green-400">{bSalary.toFixed(2)} zł</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
