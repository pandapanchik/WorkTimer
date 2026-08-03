import { useState } from 'react';
import { ChevronLeft, ChevronRight, Copy, Send, Download } from 'lucide-react';
import { useLang } from '../../contexts/LanguageContext';
import { COOK_SCHEDULE, WEEK_DATES, WORKERS, BRANCHES } from '../../data/mockData';

const SHIFT_OPTIONS = [
  { value: '1zmiana', label: '1.Zm', cls: 'cell-1z' },
  { value: '2zmiana', label: '2.Zm', cls: 'cell-2z' },
  { value: 'od_x',    label: 'Od X', cls: 'cell-odx' },
  { value: 'wolne',   label: 'W',    cls: 'cell-w' },
];

const DAY_NAMES = ['Mon','Tue','Wed','Thu','Fri','Sat','Sun'];

function ShiftCell({ shift, onCycle }) {
  const opt = SHIFT_OPTIONS.find(o => o.value === shift) || SHIFT_OPTIONS[3];
  return (
    <button onClick={onCycle}
      className={`w-full h-9 rounded-md border text-[10px] font-medium transition-all hover:scale-105 ${opt.cls}`}>
      {opt.label}
    </button>
  );
}

export default function CooksSchedule() {
  const { t } = useLang();
  const [schedule, setSchedule]   = useState(COOK_SCHEDULE);
  const [weekOffset, setWeekOffset] = useState(0);
  const [published, setPublished] = useState(false);

  const dates = WEEK_DATES.map((d, i) => {
    const dt = new Date(d);
    dt.setDate(dt.getDate() + weekOffset * 7);
    return { date: dt.toISOString().split('T')[0], label: dt.toLocaleDateString('en', { day:'numeric', month:'short' }) };
  });

  const cycleShift = (workerIdx, dayIdx) => {
    setSchedule(prev => prev.map((row, wi) => {
      if (wi !== workerIdx) return row;
      return {
        ...row,
        days: row.days.map((d, di) => {
          if (di !== dayIdx) return d;
          const order = ['1zmiana','2zmiana','od_x','wolne'];
          const next = order[(order.indexOf(d.shift) + 1) % order.length];
          return { ...d, shift: next };
        }),
      };
    }));
  };

  const totalHours = (row) => {
    return row.days.reduce((acc, d) => {
      if (d.shift === '1zmiana' || d.shift === '2zmiana') return acc + 10;
      if (d.shift === 'od_x') return acc + 8;
      return acc;
    }, 0);
  };

  const branchName = id => BRANCHES.find(b=>b.id===id)?.name || '—';

  return (
    <div className="space-y-5 animate-fade-in">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-sora font-bold text-xl">{t('cooks_schedule')}</h1>
          <p className="text-xs text-[var(--text-3)] mt-0.5">Click cells to cycle: 1.Zmiana → 2.Zmiana → Od X → Wolne</p>
        </div>
        <div className="flex items-center gap-2">
          <button onClick={() => setSchedule(COOK_SCHEDULE)}
            className="flex items-center gap-1.5 px-3 py-2 rounded-lg border border-border text-xs hover:bg-hover transition-all">
            <Copy size={13} /> {t('copy_prev_week')}
          </button>
          <button
            onClick={() => setPublished(true)}
            className={`flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-medium transition-all ${
              published
                ? 'bg-green-500/15 text-green-400 border border-green-500/25'
                : 'text-white'
            }`}
            style={!published ? { background: 'linear-gradient(135deg, #F97316, #EA6B0C)' } : {}}>
            {published ? '✓ Published' : <><Send size={13} /> {t('publish_schedule')}</>}
          </button>
          <button className="flex items-center gap-1.5 px-3 py-2 rounded-lg border border-border text-xs hover:bg-hover transition-all">
            <Download size={13} /> Export
          </button>
        </div>
      </div>

      {/* Week nav */}
      <div className="flex items-center gap-3">
        <button onClick={() => setWeekOffset(o=>o-1)}
          className="p-2 rounded-lg hover:bg-hover border border-border text-[var(--text-2)] hover:text-[var(--text-1)] transition-all">
          <ChevronLeft size={16} />
        </button>
        <span className="font-sora font-semibold text-sm">
          {weekOffset === 0 ? 'Current Week' : weekOffset < 0 ? `${Math.abs(weekOffset)} week(s) ago` : `${weekOffset} week(s) ahead`}
          <span className="font-normal text-[var(--text-3)] ml-2 text-xs">
            {dates[0].label} — {dates[6].label}
          </span>
        </span>
        <button onClick={() => setWeekOffset(o=>o+1)}
          className="p-2 rounded-lg hover:bg-hover border border-border text-[var(--text-2)] hover:text-[var(--text-1)] transition-all">
          <ChevronRight size={16} />
        </button>
      </div>

      {/* Legend */}
      <div className="flex items-center gap-4 text-[10px]">
        {SHIFT_OPTIONS.map(o => (
          <div key={o.value} className={`flex items-center gap-1.5 px-2 py-1 rounded-md border ${o.cls}`}>
            <span className="font-medium">{o.label}</span>
            <span className="opacity-70">= {o.value === 'wolne' ? 'Day off' : o.value === 'od_x' ? 'Od X' : o.value === '1zmiana' ? '07:00-17:00' : '17:00-02:00'}</span>
          </div>
        ))}
      </div>

      {/* Schedule table */}
      <div className="card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-xs">
            <thead>
              <tr className="border-b border-border bg-raised">
                <th className="text-left py-3 px-4 text-[var(--text-3)] font-medium w-36">Worker</th>
                <th className="text-left py-3 px-3 text-[var(--text-3)] font-medium w-24">Branch</th>
                {dates.map((d, i) => (
                  <th key={d.date} className="py-3 px-2 text-center min-w-[64px]">
                    <p className="text-[var(--text-3)] font-medium">{DAY_NAMES[i]}</p>
                    <p className="text-[var(--text-2)] text-[10px]">{d.label}</p>
                  </th>
                ))}
                <th className="text-center py-3 px-3 text-[var(--text-3)] font-medium">Hrs</th>
              </tr>
            </thead>
            <tbody>
              {schedule.map((row, wi) => (
                <tr key={row.worker.id} className="border-b border-border/50 table-row">
                  <td className="py-2.5 px-4">
                    <div className="flex items-center gap-2">
                      <div className="w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-bold flex-shrink-0"
                        style={{ background:'linear-gradient(135deg,#F97316,#F59E0B)', color:'white' }}>
                        {row.worker.full_name.charAt(0)}
                      </div>
                      <span className="font-medium truncate max-w-[100px]">{row.worker.full_name.split(' ')[0]}</span>
                    </div>
                  </td>
                  <td className="py-2.5 px-3 text-[var(--text-3)]">{branchName(row.worker.branch_id)}</td>
                  {row.days.map((day, di) => (
                    <td key={day.date} className="py-1.5 px-1">
                      <ShiftCell shift={day.shift} onCycle={() => cycleShift(wi, di)} />
                    </td>
                  ))}
                  <td className="py-2.5 px-3 text-center font-mono font-semibold text-flame">
                    {totalHours(row)}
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
