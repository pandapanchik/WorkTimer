import { useState } from 'react';
import { FolderOpen, ChevronDown } from 'lucide-react';
import { useLang } from '../../contexts/LanguageContext';

const HISTORY = [
  { week:'Week 20 (May 13–19)', branch:'Centrum', days:[
    { date:'Mon May 13', shift:'1.Zmiana', arr:'07:02', dep:'17:05', hours:10,   salary:180, status:'worked' },
    { date:'Tue May 14', shift:'2.Zmiana', arr:'17:03', dep:'02:08', hours:9.1,  salary:163.8, status:'worked' },
    { date:'Wed May 15', shift:'Wolne',    arr:'—',     dep:'—',     hours:0,    salary:0,   status:'wolne' },
    { date:'Thu May 16', shift:'1.Zmiana', arr:'07:18', dep:'17:00', hours:9.7,  salary:174.6, status:'worked' },
    { date:'Fri May 17', shift:'2.Zmiana', arr:'17:00', dep:'05:00', hours:12,   salary:216, status:'worked' },
    { date:'Sat May 18', shift:'1.Zmiana', arr:'07:00', dep:'17:00', hours:10,   salary:180, status:'worked' },
    { date:'Sun May 19', shift:'Wolne',    arr:'—',     dep:'—',     hours:0,    salary:0,   status:'wolne' },
  ]},
  { week:'Week 19 (May 6–12)', branch:'Centrum', days:[
    { date:'Mon May 6',  shift:'1.Zmiana', arr:'07:05', dep:'17:00', hours:9.9,  salary:178.2, status:'worked' },
    { date:'Tue May 7',  shift:'2.Zmiana', arr:'17:00', dep:'02:00', hours:9,    salary:162, status:'worked' },
    { date:'Wed May 8',  shift:'1.Zmiana', arr:'07:30', dep:'17:00', hours:9.5,  salary:171, status:'worked' },
    { date:'Thu May 9',  shift:'Wolne',    arr:'—',     dep:'—',     hours:0,    salary:0,   status:'wolne' },
    { date:'Fri May 10', shift:'2.Zmiana', arr:'—',     dep:'—',     hours:0,    salary:0,   status:'absent' },
    { date:'Sat May 11', shift:'1.Zmiana', arr:'07:00', dep:'17:00', hours:10,   salary:180, status:'worked' },
    { date:'Sun May 12', shift:'Wolne',    arr:'—',     dep:'—',     hours:0,    salary:0,   status:'wolne' },
  ]},
];

const STATUS_CONFIG = {
  worked: { label:'✅ Worked',   cls:'bg-green-500/10 text-green-400 border-green-500/20' },
  absent: { label:'🔴 Absent',   cls:'bg-ember/10 text-ember border-ember/20' },
  wolne:  { label:'⚫ Wolne',    cls:'bg-gray-500/10 text-gray-400 border-gray-500/20' },
  sick:   { label:'🟠 Sick',     cls:'bg-orange-500/10 text-orange-400 border-orange-500/20' },
};

export default function History() {
  const { t } = useLang();
  const [expanded, setExpanded] = useState(0);

  return (
    <div className="space-y-5 animate-fade-in">
      <div>
        <h1 className="font-sora font-bold text-xl">{t('history')}</h1>
        <p className="text-xs text-[var(--text-3)] mt-0.5">Your previous work records by week</p>
      </div>

      <div className="space-y-3">
        {HISTORY.map((week, wi) => {
          const totalHours  = week.days.reduce((a,d)=>a+d.hours, 0);
          const totalSalary = week.days.reduce((a,d)=>a+d.salary, 0);
          const isOpen = expanded === wi;
          return (
            <div key={wi} className="card overflow-hidden">
              {/* Week header */}
              <button
                onClick={() => setExpanded(isOpen ? -1 : wi)}
                className="w-full flex items-center justify-between p-4 hover:bg-hover transition-all">
                <div className="flex items-center gap-3">
                  <FolderOpen size={15} className="text-flame" />
                  <div className="text-left">
                    <p className="font-sora font-semibold text-sm">{week.week}</p>
                    <p className="text-[10px] text-[var(--text-3)]">{week.branch} branch</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="text-right">
                    <p className="font-mono text-sm font-semibold text-flame">{totalHours.toFixed(1)}h</p>
                    <p className="font-mono text-xs text-green-400">{totalSalary.toFixed(2)} zł</p>
                  </div>
                  <ChevronDown size={16} className={`text-[var(--text-3)] transition-transform ${isOpen ? 'rotate-180' : ''}`} />
                </div>
              </button>

              {/* Expanded rows */}
              {isOpen && (
                <div className="border-t border-border">
                  <table className="w-full text-xs">
                    <thead>
                      <tr className="bg-raised border-b border-border">
                        {['Date','Shift','Arrival','Departure','Hours','Salary','Status'].map(h => (
                          <th key={h} className="text-left py-2 px-4 text-[var(--text-3)] font-medium">{h}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {week.days.map((d, di) => {
                        const sc = STATUS_CONFIG[d.status] || STATUS_CONFIG.worked;
                        return (
                          <tr key={di} className="border-b border-border/40 table-row">
                            <td className="py-2.5 px-4 font-medium">{d.date}</td>
                            <td className="py-2.5 px-4 text-[var(--text-2)]">{d.shift}</td>
                            <td className="py-2.5 px-4 font-mono">{d.arr}</td>
                            <td className="py-2.5 px-4 font-mono">{d.dep}</td>
                            <td className="py-2.5 px-4 font-mono text-flame">{d.hours > 0 ? `${d.hours}h` : '—'}</td>
                            <td className="py-2.5 px-4 font-mono text-green-400">{d.salary > 0 ? `${d.salary} zł` : '—'}</td>
                            <td className="py-2.5 px-4">
                              <span className={`px-2 py-0.5 rounded-full text-[10px] border ${sc.cls}`}>{sc.label}</span>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
