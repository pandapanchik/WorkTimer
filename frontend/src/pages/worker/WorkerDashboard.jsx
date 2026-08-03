import { useState, useEffect } from 'react';
import { Clock, Banknote, CalendarDays, ArrowLeftRight, Bell } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import { useLang } from '../../contexts/LanguageContext';
import { COOK_SCHEDULE, WEEK_DATES, BRANCHES, NOTIFICATIONS } from '../../data/mockData';
import { Link } from 'react-router-dom';

export default function WorkerDashboard() {
  const { user } = useAuth();
  const { t } = useLang();
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const id = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(id);
  }, []);

  const schedRow = COOK_SCHEDULE.find(r => r.worker.worker_id === user?.worker_id);
  const todayShift = schedRow?.days[0];
  const branch = BRANCHES.find(b => b.id === user?.branch_id);

  const weeklyHours = 47.5;
  const weeklyEarned = 855;
  const monthlyHours = 168;
  const monthlyEarned = 3024;

  const shiftConfig = {
    '1zmiana': { label:'1.Zmiana', time:'07:00 – 17:00', color:'text-green-400', bg:'bg-green-500/10 border-green-500/20' },
    '2zmiana': { label:'2.Zmiana', time:'17:00 – 02:00', color:'text-blue-400',  bg:'bg-blue-500/10 border-blue-500/20' },
    'od_x':    { label:'Od X',     time:'Custom',         color:'text-flame',     bg:'bg-flame/10 border-flame/20' },
    'wolne':   { label:'Wolne',    time:'Day Off',        color:'text-gray-400',  bg:'bg-gray-500/10 border-gray-500/20' },
  };
  const shiftInfo = shiftConfig[todayShift?.shift] || shiftConfig.wolne;
  const unreadNotifs = NOTIFICATIONS.filter(n=>!n.read).length;

  return (
    <div className="space-y-5 animate-fade-in">
      {/* Greeting */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-sora font-bold text-xl">
            {time.getHours() < 12 ? 'Good morning' : time.getHours() < 18 ? 'Good afternoon' : 'Good evening'},
            <span className="text-gradient ml-1">{user?.full_name?.split(' ')[0]}</span>
          </h1>
          <p className="text-xs text-[var(--text-3)] mt-0.5">
            {time.toLocaleDateString('en', { weekday:'long', day:'numeric', month:'long' })}
          </p>
        </div>
        <div className="text-right">
          <p className="font-mono text-xl font-bold text-gradient">
            {time.toLocaleTimeString('pl', { hour:'2-digit', minute:'2-digit', second:'2-digit' })}
          </p>
          <p className="text-xs text-[var(--text-3)]">{branch?.city || 'Warsaw'} time</p>
        </div>
      </div>

      {/* Today's shift + work time CTA */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Today's shift */}
        <div className={`card p-5 border ${shiftInfo.bg}`}>
          <p className="text-[10px] text-[var(--text-3)] uppercase tracking-widest mb-2">Today's Shift</p>
          <p className={`font-sora font-bold text-lg ${shiftInfo.color}`}>{shiftInfo.label}</p>
          <p className="text-xs text-[var(--text-2)] mt-1">{shiftInfo.time}</p>
          <p className="text-xs text-[var(--text-3)] mt-1">{branch?.name} branch</p>
        </div>

        {/* Work time button */}
        <Link to="/worker/time"
          className="card p-5 flex flex-col items-center justify-center gap-3 border-flame/20 hover:border-flame/40 hover:bg-flame/5 transition-all group cursor-pointer">
          <div className="w-12 h-12 rounded-full flex items-center justify-center transition-all group-hover:scale-110"
            style={{ background:'linear-gradient(135deg,#F97316,#F59E0B)' }}>
            <Clock size={22} className="text-white" />
          </div>
          <div className="text-center">
            <p className="font-sora font-semibold text-sm">Start / Stop Work</p>
            <p className="text-xs text-[var(--text-3)] mt-0.5">Track your time</p>
          </div>
        </Link>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 gap-3">
        <div className="card p-4">
          <div className="flex items-center gap-1.5 mb-2">
            <Clock size={13} className="text-flame" />
            <span className="text-[10px] text-[var(--text-3)] uppercase tracking-wide">This Week</span>
          </div>
          <p className="font-sora font-bold text-xl">{weeklyHours}<span className="text-sm font-normal text-[var(--text-3)] ml-1">h</span></p>
          <p className="text-xs text-amber mt-1 font-mono">{weeklyEarned} zł</p>
        </div>
        <div className="card p-4">
          <div className="flex items-center gap-1.5 mb-2">
            <Banknote size={13} className="text-green-400" />
            <span className="text-[10px] text-[var(--text-3)] uppercase tracking-wide">This Month</span>
          </div>
          <p className="font-sora font-bold text-xl">{monthlyHours}<span className="text-sm font-normal text-[var(--text-3)] ml-1">h</span></p>
          <p className="text-xs text-green-400 mt-1 font-mono">{monthlyEarned} zł</p>
        </div>
      </div>

      {/* Quick links */}
      <div className="grid grid-cols-3 gap-3">
        {[
          { to:'/worker/schedule',     icon:CalendarDays,   label:'Schedule',      color:'#60A5FA' },
          { to:'/worker/swap',         icon:ArrowLeftRight, label:'Shift Swap',    color:'#F97316' },
          { to:'/worker/notifications',icon:Bell,           label:`Notifications${unreadNotifs?` (${unreadNotifs})`:''}`, color:'#F59E0B' },
        ].map(item => (
          <Link key={item.to} to={item.to}
            className="card p-4 flex flex-col items-center gap-2 hover:border-opacity-40 transition-all hover:-translate-y-0.5 cursor-pointer text-center"
            style={{ borderColor: `${item.color}25` }}>
            <div className="w-9 h-9 rounded-xl flex items-center justify-center" style={{ background:`${item.color}18` }}>
              <item.icon size={16} style={{ color:item.color }} />
            </div>
            <span className="text-xs font-medium text-[var(--text-2)]">{item.label}</span>
          </Link>
        ))}
      </div>

      {/* This week's schedule preview */}
      <div className="card p-5">
        <div className="flex items-center justify-between mb-3">
          <h3 className="font-sora font-semibold text-sm">This Week's Schedule</h3>
          <Link to="/worker/schedule" className="text-xs text-flame hover:text-flame-light transition-colors">View all →</Link>
        </div>
        <div className="grid grid-cols-7 gap-1.5">
          {['Mon','Tue','Wed','Thu','Fri','Sat','Sun'].map((day, i) => {
            const shift = schedRow?.days[i]?.shift;
            const cfg = {
              '1zmiana': { label:'1.Z', cls:'cell-1z' },
              '2zmiana': { label:'2.Z', cls:'cell-2z' },
              'od_x':    { label:'OdX', cls:'cell-odx' },
              'wolne':   { label:'W',   cls:'cell-w' },
            }[shift] || { label:'?', cls:'cell-w' };
            return (
              <div key={day} className="text-center">
                <p className="text-[10px] text-[var(--text-3)] mb-1">{day}</p>
                <div className={`rounded-lg py-2 border text-[10px] font-medium ${cfg.cls} ${i===0?'ring-1 ring-flame/40':''}`}>
                  {cfg.label}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Notifications preview */}
      {unreadNotifs > 0 && (
        <div className="card p-4">
          <div className="flex items-center justify-between mb-3">
            <h3 className="font-sora font-semibold text-sm">Unread Notifications</h3>
            <Link to="/worker/notifications" className="text-xs text-flame hover:text-flame-light transition-colors">View all →</Link>
          </div>
          {NOTIFICATIONS.filter(n=>!n.read).map(n => (
            <div key={n.id} className="flex items-start gap-3 py-2 border-b border-border/50 last:border-0">
              <span className="w-2 h-2 rounded-full bg-flame mt-1.5 flex-shrink-0 dot-live" />
              <div>
                <p className="text-xs font-medium">{n.title}</p>
                <p className="text-[10px] text-[var(--text-3)] mt-0.5">{n.body}</p>
              </div>
              <span className="text-[10px] text-[var(--text-3)] ml-auto flex-shrink-0">{n.time}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
