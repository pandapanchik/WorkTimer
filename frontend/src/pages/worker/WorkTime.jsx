import { useState, useEffect } from 'react';
import { Play, Square, Clock, MapPin, AlertTriangle } from 'lucide-react';
import { useLang } from '../../contexts/LanguageContext';
import { useAuth } from '../../contexts/AuthContext';
import { BRANCHES, COOK_SCHEDULE, WEEK_DATES } from '../../data/mockData';

function ClockDisplay({ seconds }) {
  const h = String(Math.floor(seconds / 3600)).padStart(2, '0');
  const m = String(Math.floor((seconds % 3600) / 60)).padStart(2, '0');
  const s = String(seconds % 60).padStart(2, '0');
  const progress = Math.min(seconds / 36000, 1); // 10h = full ring

  return (
    <div className="relative flex items-center justify-center w-52 h-52">
      <svg className="absolute inset-0 w-full h-full -rotate-90" viewBox="0 0 100 100">
        <circle cx="50" cy="50" r="45" fill="none" stroke="var(--border)" strokeWidth="3" />
        <circle cx="50" cy="50" r="45" fill="none"
          stroke="url(#flameGrad)" strokeWidth="3"
          strokeDasharray="282.7"
          strokeDashoffset={282.7 * (1 - progress)}
          strokeLinecap="round"
          style={{ transition: 'stroke-dashoffset 1s linear' }} />
        <defs>
          <linearGradient id="flameGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#F97316" />
            <stop offset="100%" stopColor="#F59E0B" />
          </linearGradient>
        </defs>
      </svg>
      <div className="text-center">
        <p className="font-mono text-3xl font-bold text-gradient">{h}:{m}</p>
        <p className="font-mono text-lg text-[var(--text-2)]">{s}</p>
        <p className="text-[10px] text-[var(--text-3)] mt-1">hrs worked</p>
      </div>
    </div>
  );
}

export default function WorkTime() {
  const { t } = useLang();
  const { user } = useAuth();
  const [status, setStatus] = useState('not_started'); // not_started | working | completed
  const [elapsed, setElapsed] = useState(0);
  const [startTime, setStartTime] = useState(null);
  const [endTime, setEndTime] = useState(null);

  const today = WEEK_DATES[0];
  const schedRow = COOK_SCHEDULE.find(r => r.worker.worker_id === user?.worker_id);
  const todayShift = schedRow?.days[0];
  const branch = BRANCHES.find(b => b.id === user?.branch_id);

  useEffect(() => {
    let interval;
    if (status === 'working') {
      interval = setInterval(() => setElapsed(e => e + 1), 1000);
    }
    return () => clearInterval(interval);
  }, [status]);

  const handleStart = () => {
    setStartTime(new Date());
    setStatus('working');
    setElapsed(0);
  };

  const handleStop = () => {
    setEndTime(new Date());
    setStatus('completed');
  };

  const shiftLabel = {
    '1zmiana': '1.Zmiana (07:00 – 17:00)',
    '2zmiana': '2.Zmiana (17:00 – 02:00)',
    'od_x':    'Od X (custom arrival)',
    'wolne':   'Day Off',
  }[todayShift?.shift] || '—';

  const earnedSalary = ((elapsed / 3600) * 18).toFixed(2);

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h1 className="font-sora font-bold text-xl">{t('work_time')}</h1>
        <p className="text-xs text-[var(--text-3)] mt-0.5">
          {new Date().toLocaleDateString('en', { weekday:'long', day:'numeric', month:'long' })}
        </p>
      </div>

      {/* Today's schedule info */}
      <div className="card p-4 flex items-center gap-4">
        <div className="p-2 rounded-lg bg-flame/10">
          <Clock size={16} className="text-flame" />
        </div>
        <div className="flex-1">
          <p className="text-xs text-[var(--text-3)]">Today's shift</p>
          <p className="font-semibold text-sm">{shiftLabel}</p>
        </div>
        <div className="flex items-center gap-1.5">
          <MapPin size={12} className="text-[var(--text-3)]" />
          <span className="text-xs text-[var(--text-2)]">{branch?.name || user?.branch_name}</span>
        </div>
      </div>

      {/* Main clock area */}
      <div className="card p-8 flex flex-col items-center gap-6">
        <ClockDisplay seconds={elapsed} />

        {/* Status */}
        <div className={`flex items-center gap-2 px-4 py-2 rounded-full border text-sm font-medium ${
          status === 'not_started' ? 'border-border text-[var(--text-3)]' :
          status === 'working'     ? 'border-green-500/30 bg-green-500/10 text-green-400' :
                                     'border-blue-500/30 bg-blue-500/10 text-blue-400'
        }`}>
          {status === 'working' && <span className="w-2 h-2 rounded-full bg-green-400 dot-live" />}
          {status === 'not_started' ? t('not_started') :
           status === 'working'     ? t('in_progress') :
                                      t('completed')}
        </div>

        {/* Times */}
        {startTime && (
          <div className="flex items-center gap-8 text-xs">
            <div className="text-center">
              <p className="text-[var(--text-3)] mb-1">Started</p>
              <p className="font-mono font-semibold text-green-400">
                {startTime.toLocaleTimeString('pl', { hour:'2-digit', minute:'2-digit' })}
              </p>
            </div>
            {endTime && (
              <div className="text-center">
                <p className="text-[var(--text-3)] mb-1">Ended</p>
                <p className="font-mono font-semibold text-blue-400">
                  {endTime.toLocaleTimeString('pl', { hour:'2-digit', minute:'2-digit' })}
                </p>
              </div>
            )}
            <div className="text-center">
              <p className="text-[var(--text-3)] mb-1">Earned</p>
              <p className="font-mono font-semibold text-amber">{earnedSalary} zł</p>
            </div>
          </div>
        )}

        {/* Action buttons */}
        {status === 'not_started' && todayShift?.shift !== 'wolne' && (
          <button onClick={handleStart}
            className="flex items-center gap-3 px-8 py-4 rounded-2xl text-white font-semibold text-base transition-all active:scale-95 glow-flame"
            style={{ background: 'linear-gradient(135deg, #F97316, #EA6B0C)' }}>
            <Play size={20} fill="white" />
            {t('start_work')}
          </button>
        )}

        {status === 'working' && (
          <button onClick={handleStop}
            className="flex items-center gap-3 px-8 py-4 rounded-2xl font-semibold text-base transition-all active:scale-95
              bg-ember/15 border-2 border-ember/40 text-ember hover:bg-ember/25">
            <Square size={20} fill="currentColor" />
            {t('stop_work')}
          </button>
        )}

        {status === 'completed' && (
          <div className="flex flex-col items-center gap-2">
            <div className="flex items-center gap-2 px-6 py-3 rounded-xl bg-green-500/10 border border-green-500/25 text-green-400">
              <span className="text-xl">✅</span>
              <span className="font-semibold">Shift completed!</span>
            </div>
            <p className="text-xs text-[var(--text-3)]">Total: {(elapsed/3600).toFixed(2)}h · {earnedSalary} zł</p>
          </div>
        )}

        {todayShift?.shift === 'wolne' && (
          <div className="flex items-center gap-2 px-6 py-3 rounded-xl bg-gray-500/10 border border-gray-500/20 text-gray-400">
            <span className="text-xl">⚫</span>
            <span className="font-medium">Today is your scheduled day off</span>
          </div>
        )}
      </div>

      {/* Rules reminder */}
      <div className="card p-4">
        <div className="flex items-start gap-2">
          <AlertTriangle size={14} className="text-amber mt-0.5 flex-shrink-0" />
          <div className="text-xs text-[var(--text-2)] space-y-1">
            <p><strong className="text-[var(--text-1)]">Arrival rules:</strong> Arriving early is counted from shift start (unless admin grants special permission). Late arrival is counted from actual time.</p>
            <p><strong className="text-[var(--text-1)]">Tolerance:</strong> Within {branch?.tolerance || 15} minutes of shift start/end → counted as on-time.</p>
            <p><strong className="text-[var(--text-1)]">Suspicious:</strong> Stopping work too long after shift end will be flagged for manager review.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
