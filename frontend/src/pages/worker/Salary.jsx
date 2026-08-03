import { useState } from 'react';
import { Banknote, TrendingUp, Clock } from 'lucide-react';
import { useLang } from '../../contexts/LanguageContext';

const MOCK_SALARY_DATA = {
  week: [
    { date:'Mon', hours:10,  salary:180 },
    { date:'Tue', hours:10,  salary:180 },
    { date:'Wed', hours:0,   salary:0 },
    { date:'Thu', hours:9.5, salary:171 },
    { date:'Fri', hours:10,  salary:180 },
    { date:'Sat', hours:12,  salary:216 },
    { date:'Sun', hours:0,   salary:0 },
  ],
  monthly: [
    { week:'Week 1', hours:47.5, salary:855 },
    { week:'Week 2', hours:50,   salary:900 },
    { week:'Week 3', hours:45,   salary:810 },
    { week:'Week 4', hours:42,   salary:756 },
  ],
};

export default function Salary() {
  const { t } = useLang();
  const [period, setPeriod] = useState('week');
  const hourlyRate = 18;

  const weekTotal   = MOCK_SALARY_DATA.week.reduce((a,d)=>a+d.salary, 0);
  const weekHours   = MOCK_SALARY_DATA.week.reduce((a,d)=>a+d.hours, 0);
  const monthTotal  = MOCK_SALARY_DATA.monthly.reduce((a,d)=>a+d.salary, 0);
  const monthHours  = MOCK_SALARY_DATA.monthly.reduce((a,d)=>a+d.hours, 0);
  const maxBar      = period === 'week'
    ? Math.max(...MOCK_SALARY_DATA.week.map(d=>d.salary), 1)
    : Math.max(...MOCK_SALARY_DATA.monthly.map(d=>d.salary), 1);

  const data = period === 'week' ? MOCK_SALARY_DATA.week : MOCK_SALARY_DATA.monthly;
  const labelKey = period === 'week' ? 'date' : 'week';

  return (
    <div className="space-y-5 animate-fade-in">
      <div>
        <h1 className="font-sora font-bold text-xl">{t('salary')}</h1>
        <p className="text-xs text-[var(--text-3)] mt-0.5">Your earnings and hours breakdown</p>
      </div>

      {/* Summary cards */}
      <div className="grid grid-cols-2 gap-4">
        <div className="card p-5">
          <div className="flex items-center gap-2 mb-3">
            <Clock size={14} className="text-flame" />
            <span className="text-[10px] text-[var(--text-3)] uppercase tracking-wide">This Week</span>
          </div>
          <p className="font-sora font-bold text-2xl">{weekHours}<span className="text-sm font-normal text-[var(--text-3)] ml-1">h</span></p>
          <p className="text-sm font-mono text-amber mt-1">{weekTotal} zł</p>
        </div>
        <div className="card p-5">
          <div className="flex items-center gap-2 mb-3">
            <Banknote size={14} className="text-green-400" />
            <span className="text-[10px] text-[var(--text-3)] uppercase tracking-wide">This Month</span>
          </div>
          <p className="font-sora font-bold text-2xl">{monthHours}<span className="text-sm font-normal text-[var(--text-3)] ml-1">h</span></p>
          <p className="text-sm font-mono text-green-400 mt-1">{monthTotal} zł</p>
        </div>
      </div>

      {/* Rate info */}
      <div className="card p-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <TrendingUp size={14} className="text-amber" />
          <span className="text-sm text-[var(--text-2)]">Hourly Rate</span>
        </div>
        <span className="font-mono font-bold text-amber">{hourlyRate} zł/h</span>
      </div>

      {/* Period selector */}
      <div className="flex items-center gap-1 bg-raised border border-border rounded-lg p-1 w-fit">
        {['week','month'].map(p => (
          <button key={p} onClick={() => setPeriod(p)}
            className={`px-4 py-1.5 rounded-md text-xs font-medium capitalize transition-all
              ${period===p ? 'bg-flame text-white' : 'text-[var(--text-3)] hover:text-[var(--text-1)]'}`}>
            {t(p)}
          </button>
        ))}
      </div>

      {/* Bar chart */}
      <div className="card p-5">
        <h3 className="font-sora font-semibold text-sm mb-4">Earnings Chart</h3>
        <div className="flex items-end gap-2 h-36">
          {data.map((d, i) => {
            const pct = (d.salary / maxBar) * 100;
            return (
              <div key={i} className="flex-1 flex flex-col items-center gap-1.5">
                <span className="text-[9px] font-mono text-amber">{d.salary > 0 ? `${d.salary}` : ''}</span>
                <div className="w-full rounded-t-md transition-all duration-500 relative overflow-hidden"
                  style={{ height:`${Math.max(pct, 3)}%`, background:'linear-gradient(180deg,#F97316,#F59E0B)' }}>
                  <div className="absolute inset-0 opacity-30"
                    style={{ background:'linear-gradient(180deg, white 0%, transparent 100%)' }} />
                </div>
                <span className="text-[9px] text-[var(--text-3)] text-center">{d[labelKey]}</span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Breakdown table */}
      <div className="card overflow-hidden">
        <table className="w-full text-xs">
          <thead>
            <tr className="border-b border-border bg-raised">
              <th className="text-left py-3 px-4 text-[var(--text-3)] font-medium">{period === 'week' ? 'Day' : 'Week'}</th>
              <th className="text-right py-3 px-4 text-[var(--text-3)] font-medium">Hours</th>
              <th className="text-right py-3 px-4 text-[var(--text-3)] font-medium">Salary</th>
            </tr>
          </thead>
          <tbody>
            {data.map((d, i) => (
              <tr key={i} className="border-b border-border/50 table-row">
                <td className="py-3 px-4 font-medium">{d[labelKey]}</td>
                <td className="py-3 px-4 text-right font-mono text-flame">{d.hours}h</td>
                <td className="py-3 px-4 text-right font-mono font-semibold text-green-400">{d.salary} zł</td>
              </tr>
            ))}
            <tr className="border-t border-border bg-raised/50">
              <td className="py-3 px-4 font-semibold text-[var(--text-2)]">Total</td>
              <td className="py-3 px-4 text-right font-mono font-bold text-flame">
                {data.reduce((a,d)=>a+d.hours,0)}h
              </td>
              <td className="py-3 px-4 text-right font-mono font-bold text-green-400">
                {data.reduce((a,d)=>a+d.salary,0)} zł
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}
