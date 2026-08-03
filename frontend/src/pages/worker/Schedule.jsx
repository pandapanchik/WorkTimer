import { useState } from 'react';
import { ChevronLeft, ChevronRight, MapPin, Clock } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import { useLang } from '../../contexts/LanguageContext';
import { COOK_SCHEDULE, GIRL_SCHEDULE, WEEK_DATES, BRANCHES } from '../../data/mockData';

const DAY_NAMES = ['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday','Sunday'];
const DAY_SHORT = ['Mon','Tue','Wed','Thu','Fri','Sat','Sun'];

const SHIFT_INFO = {
  '1zmiana': { label:'1.Zmiana', time:'07:00 – 17:00', cls:'cell-1z',  duration:'10h' },
  '2zmiana': { label:'2.Zmiana', time:'17:00 – 02:00', cls:'cell-2z',  duration:'9h' },
  'od_x':    { label:'Od X',     time:'Custom time',   cls:'cell-odx', duration:'~8h' },
  'wolne':   { label:'Wolne',    time:'Day off',        cls:'cell-w',   duration:'0h' },
};

export default function Schedule() {
  const { user } = useAuth();
  const { t } = useLang();
  const [weekOffset, setWeekOffset] = useState(0);

  const allSchedules = user?.role === 'girl_worker' ? GIRL_SCHEDULE : COOK_SCHEDULE;
  const schedRow = allSchedules.find(r => r.worker.worker_id === user?.worker_id);

  const dates = WEEK_DATES.map((d, i) => {
    const dt = new Date(d);
    dt.setDate(dt.getDate() + weekOffset * 7);
    return {
      date:  dt.toISOString().split('T')[0],
      label: dt.toLocaleDateString('en', { day:'numeric', month:'short' }),
      isToday: dt.toDateString() === new Date().toDateString(),
    };
  });

  const branch = BRANCHES.find(b => b.id === user?.branch_id);

  const totalHours = schedRow?.days.reduce((acc, d) => {
    const info = SHIFT_INFO[d.shift];
    return acc + (d.shift === '1zmiana' || d.shift === '2zmiana' ? 10 : d.shift === 'od_x' ? 8 : 0);
  }, 0) || 0;

  return (
    <div className="space-y-5 animate-fade-in">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-sora font-bold text-xl">{t('schedule')}</h1>
          <p className="text-xs text-[var(--text-3)] mt-0.5">Your personal work schedule</p>
        </div>
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1.5 text-xs text-[var(--text-3)]">
            <MapPin size={12} className="text-flame" />
            {branch?.name}
          </div>
        </div>
      </div>

      {/* Week nav */}
      <div className="flex items-center justify-between">
        <button onClick={() => setWeekOffset(o=>o-1)}
          className="p-2 rounded-lg hover:bg-hover border border-border text-[var(--text-2)] transition-all">
          <ChevronLeft size={16} />
        </button>
        <div className="text-center">
          <p className="font-sora font-semibold text-sm">
            {weekOffset === 0 ? 'This Week' : weekOffset < 0 ? `${Math.abs(weekOffset)} week(s) ago` : `${weekOffset} week(s) ahead`}
          </p>
          <p className="text-[10px] text-[var(--text-3)]">{dates[0].label} — {dates[6].label}</p>
        </div>
        <button onClick={() => setWeekOffset(o=>o+1)}
          className="p-2 rounded-lg hover:bg-hover border border-border text-[var(--text-2)] transition-all">
          <ChevronRight size={16} />
        </button>
      </div>

      {/* Week summary */}
      <div className="grid grid-cols-3 gap-3">
        <div className="card p-3 text-center">
          <p className="text-[10px] text-[var(--text-3)] mb-1">Work Days</p>
          <p className="font-sora font-bold text-lg text-flame">
            {schedRow?.days.filter(d=>d.shift!=='wolne').length || 0}
          </p>
        </div>
        <div className="card p-3 text-center">
          <p className="text-[10px] text-[var(--text-3)] mb-1">Total Hours</p>
          <p className="font-sora font-bold text-lg text-amber">{totalHours}h</p>
        </div>
        <div className="card p-3 text-center">
          <p className="text-[10px] text-[var(--text-3)] mb-1">Est. Salary</p>
          <p className="font-sora font-bold text-lg text-green-400">{(totalHours * 18).toFixed(0)} zł</p>
        </div>
      </div>

      {/* Day cards */}
      <div className="space-y-2">
        {dates.map((d, i) => {
          const shift = schedRow?.days[i]?.shift || 'wolne';
          const info = SHIFT_INFO[shift];
          return (
            <div key={d.date}
              className={`card p-4 flex items-center gap-4 transition-all
                ${d.isToday ? 'border-flame/30 bg-flame/5' : 'hover:border-border-light'}`}>
              {/* Day */}
              <div className={`w-12 flex-shrink-0 text-center ${d.isToday ? 'text-flame' : 'text-[var(--text-2)]'}`}>
                <p className="text-xs font-medium">{DAY_SHORT[i]}</p>
                <p className={`text-xl font-sora font-bold ${d.isToday ? 'text-flame' : ''}`}>
                  {new Date(d.date).getDate()}
                </p>
                {d.isToday && <span className="text-[8px] uppercase tracking-widest text-flame">Today</span>}
              </div>

              {/* Divider */}
              <div className="w-px h-10 bg-border flex-shrink-0" />

              {/* Shift info */}
              <div className="flex-1">
                <div className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-lg border text-xs font-medium mb-1 ${info.cls}`}>
                  {info.label}
                </div>
                <div className="flex items-center gap-1.5 mt-1">
                  <Clock size={10} className="text-[var(--text-3)]" />
                  <span className="text-[10px] text-[var(--text-3)]">{info.time}</span>
                </div>
              </div>

              {/* Duration */}
              <div className="text-right flex-shrink-0">
                <p className="font-mono font-semibold text-sm">{info.duration}</p>
                <p className="text-[10px] text-[var(--text-3)]">{branch?.name}</p>
              </div>
            </div>
          );
        })}
      </div>

      {/* Legend */}
      <div className="card p-4">
        <p className="text-[10px] text-[var(--text-3)] uppercase tracking-widest mb-3">Legend</p>
        <div className="grid grid-cols-2 gap-2">
          {Object.entries(SHIFT_INFO).map(([key, info]) => (
            <div key={key} className={`flex items-center gap-2 px-3 py-2 rounded-lg border text-xs ${info.cls}`}>
              <span className="font-medium">{info.label}</span>
              <span className="opacity-70">— {info.time}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
