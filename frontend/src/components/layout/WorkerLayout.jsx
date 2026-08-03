import { Outlet, NavLink, useNavigate } from 'react-router-dom';
import {
  LayoutDashboard, CalendarDays, Timer, Banknote, FolderOpen,
  ArrowLeftRight, FileText, Bell, User, LogOut, Flame, Globe
} from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import { useLang } from '../../contexts/LanguageContext';
import { NOTIFICATIONS } from '../../data/mockData';

const NAV_ITEMS = [
  { to: '/worker',             icon: LayoutDashboard, key: 'dashboard',     exact: true },
  { to: '/worker/schedule',    icon: CalendarDays,    key: 'schedule' },
  { to: '/worker/time',        icon: Timer,           key: 'work_time' },
  { to: '/worker/salary',      icon: Banknote,        key: 'salary' },
  { to: '/worker/history',     icon: FolderOpen,      key: 'history' },
  { to: '/worker/swap',        icon: ArrowLeftRight,  key: 'shift_swap' },
  { to: '/worker/requests',    icon: FileText,        key: 'requests' },
  { to: '/worker/notifications',icon: Bell,           key: 'notifications', badge: NOTIFICATIONS.filter(n=>!n.read).length },
  { to: '/worker/profile',     icon: User,            key: 'profile' },
];

export default function WorkerLayout() {
  const { user, logout } = useAuth();
  const { t, lang, changeLang } = useLang();
  const navigate = useNavigate();

  return (
    <div className="flex h-screen overflow-hidden bg-base">
      {/* Sidebar */}
      <aside className="flex flex-col w-56 flex-shrink-0 border-r border-border"
        style={{ background: 'var(--bg-surface)' }}>
        {/* Logo */}
        <div className="flex items-center gap-2 px-4 h-16 border-b border-border flex-shrink-0">
          <div className="w-8 h-8 rounded-lg flex items-center justify-center"
            style={{ background: 'linear-gradient(135deg, #F97316, #F59E0B)' }}>
            <Flame size={16} className="text-white" />
          </div>
          <span className="font-sora font-bold text-sm text-gradient">Kebab WMS</span>
        </div>

        {/* Nav */}
        <nav className="flex-1 overflow-y-auto py-3 px-2 space-y-0.5">
          {NAV_ITEMS.map(item => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.exact}
              className={({ isActive }) =>
                `flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-all relative
                ${isActive
                  ? 'bg-flame/10 text-flame-light font-medium'
                  : 'text-[var(--text-2)] hover:bg-hover hover:text-[var(--text-1)]'
                }`
              }
            >
              <item.icon size={16} className="flex-shrink-0" />
              <span className="truncate">{t(item.key)}</span>
              {item.badge > 0 && (
                <span className="ml-auto text-xs bg-ember text-white rounded-full min-w-[18px] h-[18px] flex items-center justify-center px-1 font-mono">
                  {item.badge}
                </span>
              )}
            </NavLink>
          ))}
        </nav>

        {/* User footer */}
        <div className="border-t border-border p-3 flex-shrink-0">
          <div className="flex items-center gap-2 mb-2">
            <div className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0"
              style={{ background: 'linear-gradient(135deg, #F97316, #F59E0B)', color:'white' }}>
              {user?.full_name?.charAt(0)}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-xs font-medium truncate">{user?.full_name}</p>
              <p className="text-[10px] text-[var(--text-3)]">ID: {user?.worker_id}</p>
            </div>
          </div>
          <div className="flex items-center gap-1 mb-2">
            {['en','pl','uz'].map(l => (
              <button key={l} onClick={() => changeLang(l)}
                className={`flex-1 py-1 rounded text-[10px] font-medium uppercase transition-all
                  ${lang===l ? 'bg-flame text-white' : 'text-[var(--text-3)] hover:text-[var(--text-1)]'}`}>
                {l}
              </button>
            ))}
          </div>
          <button onClick={() => { logout(); navigate('/login'); }}
            className="flex items-center gap-2 w-full px-3 py-1.5 rounded-lg text-xs text-[var(--text-2)] hover:bg-hover hover:text-ember transition-all">
            <LogOut size={13} />
            Logout
          </button>
        </div>
      </aside>

      {/* Main */}
      <div className="flex-1 flex flex-col overflow-hidden">
        <header className="h-16 border-b border-border flex items-center justify-between px-6 flex-shrink-0"
          style={{ background: 'var(--bg-surface)' }}>
          <div>
            <p className="font-sora font-semibold text-sm">{user?.branch_name} Branch</p>
            <p className="text-xs text-[var(--text-3)]">
              {new Date().toLocaleDateString('en-PL', { weekday:'long', day:'numeric', month:'long' })}
            </p>
          </div>
          <NavLink to="/worker/notifications" className="relative p-2 rounded-lg hover:bg-hover transition-all">
            <Bell size={16} className="text-[var(--text-2)]" />
            {NOTIFICATIONS.filter(n=>!n.read).length > 0 && (
              <span className="absolute -top-0.5 -right-0.5 w-4 h-4 rounded-full bg-ember text-white text-[9px] flex items-center justify-center font-mono dot-live">
                {NOTIFICATIONS.filter(n=>!n.read).length}
              </span>
            )}
          </NavLink>
        </header>
        <main className="flex-1 overflow-y-auto p-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
