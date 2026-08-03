import { useState } from 'react';
import { ChevronLeft, ChevronRight, Copy, Send, Download } from 'lucide-react';
import { useLang } from '../../contexts/LanguageContext';
import { GIRL_SCHEDULE, WEEK_DATES, BRANCHES } from '../../data/mockData';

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

export default function GirlsSchedule() {
  const { t } = useLang();
  const [schedule, setSchedule] = useState(GIRL_SCHEDULE);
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

  const totalHours = (row) =>
    row.days.reduce((acc, d) => {
      if (d.shift === '1zmiana' || d.shift === '2zmiana') return acc + 10;
      if (d.shift === 'od_x') return acc + 8;
      return acc;
    }, 0);

  const branchName = id => BRANCHES.find(b=>b.id===id)?.name || '—';

  return (
    <div className="space-y-5 animate-fade-in">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-sora font-bold text-xl">{t('girls_schedule')}</h1>
          <p className="text-xs text-[var(--text-3)] mt-0.5">
            Separate from cooks' schedule — girl workers cannot see cooks' schedule and vice versa
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button className="flex items-center gap-1.5 px-3 py-2 rounded-lg border border-border text-xs hover:bg-hover transition-all">
            <Copy size={13} /> {t('copy_prev_week')}
          </button>
          <button onClick={() => setPublished(true)}
            className={`flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-medium transition-all ${
              published ? 'bg-green-500/15 text-green-400 border border-green-500/25' : 'text-white'
            }`}
            style={!published ? { background:'linear-gradient(135deg,#F97316,#EA6B0C)' } : {}}>
            {published ? '✓ Published' : <><Send size={13} /> {t('publish_schedule')}</>}
          </button>
          <button className="flex items-center gap-1.5 px-3 py-2 rounded-lg border border-border text-xs hover:bg-hover transition-all">
            <Download size={13} /> Export
          </button>
        </div>
      </div>

      <div className="flex items-center gap-3">
        <button onClick={() => setWeekOffset(o=>o-1)}
          className="p-2 rounded-lg hover:bg-hover border border-border text-[var(--text-2)] transition-all">
          <ChevronLeft size={16} />
        </button>
        <span className="font-sora font-semibold text-sm">
          {weekOffset === 0 ? 'Current Week' : weekOffset < 0 ? `${Math.abs(weekOffset)} week(s) ago` : `${weekOffset} week(s) ahead`}
          <span className="font-normal text-[var(--text-3)] ml-2 text-xs">
            {dates[0].label} — {dates[6].label}
          </span>
        </span>
        <button onClick={() => setWeekOffset(o=>o+1)}
          className="p-2 rounded-lg hover:bg-hover border border-border text-[var(--text-2)] transition-all">
          <ChevronRight size={16} />
        </button>
      </div>

      <div className="flex items-center gap-2 p-3 rounded-lg border border-purple-500/20 bg-purple-500/5 text-xs text-purple-300">
        <span className="text-purple-400">👩</span>
        This schedule is only visible to girl workers and admin. Cooks and drivers cannot see this schedule.
      </div>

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
                        style={{ background:'linear-gradient(135deg,#a855f7,#ec4899)', color:'white' }}>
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
                  <td className="py-2.5 px-3 text-center font-mono font-semibold text-purple-400">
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
