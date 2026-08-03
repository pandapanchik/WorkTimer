import { useState } from 'react';
import { Outlet, NavLink, useNavigate } from 'react-router-dom';
import {
  LayoutDashboard, Users, Building2, CalendarDays, ClipboardList,
  BarChart3, Archive, Bell, FileText, MessageSquare, Activity,
  Settings, LogOut, Flame, ChevronLeft, ChevronRight, Globe
} from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import { useLang } from '../../contexts/LanguageContext';
import { ALERTS, REQUESTS } from '../../data/mockData';

const NAV_ITEMS = [
  { to: '/admin',               icon: LayoutDashboard, key: 'dashboard',       exact: true },
  { to: '/admin/workers',       icon: Users,           key: 'workers' },
  { to: '/admin/branches',      icon: Building2,       key: 'branches' },
  { to: '/admin/cooks-schedule',icon: CalendarDays,    key: 'cooks_schedule' },
  { to: '/admin/girls-schedule',icon: CalendarDays,    key: 'girls_schedule' },
  { to: '/admin/reports',       icon: BarChart3,       key: 'reports' },
  { to: '/admin/archive',       icon: Archive,         key: 'archive' },
  { divider: true },
  { to: '/admin/alerts',        icon: Bell,            key: 'alerts',    badge: ALERTS.length },
  { to: '/admin/requests',      icon: FileText,        key: 'requests',  badge: REQUESTS.filter(r=>r.status==='pending').length },
  { to: '/admin/messages',      icon: MessageSquare,   key: 'messages' },
  { to: '/admin/activity',      icon: Activity,        key: 'activity_log' },
  { divider: true },
  { to: '/admin/settings',      icon: Settings,        key: 'settings' },
];

export default function AdminLayout() {
  const [collapsed, setCollapsed] = useState(false);
  const { user, logout } = useAuth();
  const { t, lang, changeLang } = useLang();
  const navigate = useNavigate();

  const handleLogout = () => { logout(); navigate('/login'); };

  return (
    <div className="flex h-screen overflow-hidden bg-base">
      {/* Sidebar */}
      <aside className={`flex flex-col flex-shrink-0 transition-all duration-300 border-r border-border
        ${collapsed ? 'w-16' : 'w-60'}`}
        style={{ background: 'var(--bg-surface)' }}>

        {/* Logo */}
        <div className="flex items-center justify-between px-4 h-16 border-b border-border flex-shrink-0">
          {!collapsed && (
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg flex items-center justify-center"
                style={{ background: 'linear-gradient(135deg, #F97316, #F59E0B)' }}>
                <Flame size={16} className="text-white" />
              </div>
              <span className="font-sora font-bold text-sm text-gradient">Kebab WMS</span>
            </div>
          )}
          {collapsed && (
            <div className="w-8 h-8 rounded-lg flex items-center justify-center mx-auto"
              style={{ background: 'linear-gradient(135deg, #F97316, #F59E0B)' }}>
              <Flame size={16} className="text-white" />
            </div>
          )}
          {!collapsed && (
            <button onClick={() => setCollapsed(true)} className="text-text-2 hover:text-flame transition-colors">
              <ChevronLeft size={16} />
            </button>
          )}
        </div>

        {/* Nav */}
        <nav className="flex-1 overflow-y-auto py-3 px-2 space-y-0.5">
          {NAV_ITEMS.map((item, idx) => {
            if (item.divider) return <div key={idx} className="my-2 border-t border-border" />;
            return (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.exact}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-all duration-150 relative group
                  ${isActive
                    ? 'bg-flame/10 text-flame-light font-medium'
                    : 'text-[var(--text-2)] hover:bg-hover hover:text-[var(--text-1)]'
                  }`
                }
              >
                <item.icon size={16} className="flex-shrink-0" />
                {!collapsed && <span className="truncate">{t(item.key)}</span>}
                {!collapsed && item.badge > 0 && (
                  <span className="ml-auto text-xs bg-ember text-white rounded-full min-w-[18px] h-[18px] flex items-center justify-center px-1 font-mono">
                    {item.badge}
                  </span>
                )}
                {collapsed && item.badge > 0 && (
                  <span className="absolute -top-0.5 -right-0.5 w-2 h-2 rounded-full bg-ember" />
                )}
                {collapsed && (
                  <div className="absolute left-full ml-2 px-2 py-1 bg-raised border border-border rounded-md text-xs
                    whitespace-nowrap opacity-0 group-hover:opacity-100 pointer-events-none z-50 shadow-xl transition-opacity">
                    {t(item.key)}
                  </div>
                )}
              </NavLink>
            );
          })}
        </nav>

        {/* User + collapse */}
        <div className="border-t border-border p-2 flex-shrink-0">
          {!collapsed && (
            <div className="flex items-center gap-2 px-3 py-2 mb-1">
              <div className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0"
                style={{ background: 'linear-gradient(135deg, #F97316, #F59E0B)', color: 'white' }}>
                {user?.full_name?.charAt(0)}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-xs font-medium truncate">{user?.full_name}</p>
                <p className="text-[10px] text-[var(--text-3)] truncate capitalize">{user?.role?.replace('_',' ')}</p>
              </div>
            </div>
          )}
          <div className={`flex items-center ${collapsed ? 'flex-col gap-1' : 'gap-1'}`}>
            <button onClick={handleLogout}
              className="flex items-center gap-2 px-3 py-2 rounded-lg text-xs text-[var(--text-2)] hover:bg-hover hover:text-ember transition-all w-full">
              <LogOut size={14} />
              {!collapsed && 'Logout'}
            </button>
            {!collapsed && (
              <button onClick={() => setCollapsed(true)}
                className="p-2 rounded-lg text-[var(--text-3)] hover:bg-hover hover:text-flame transition-all">
                <ChevronLeft size={14} />
              </button>
            )}
          </div>
          {collapsed && (
            <button onClick={() => setCollapsed(false)}
              className="w-full flex justify-center p-2 rounded-lg text-[var(--text-3)] hover:bg-hover hover:text-flame transition-all">
              <ChevronRight size={14} />
            </button>
          )}
        </div>
      </aside>

      {/* Main content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Top bar */}
        <header className="h-16 border-b border-border flex items-center justify-between px-6 flex-shrink-0"
          style={{ background: 'var(--bg-surface)' }}>
          <div>
            <h1 className="font-sora font-semibold text-sm">{user?.branch_name || 'All Branches'}</h1>
            <p className="text-xs text-[var(--text-3)]">
              {new Date().toLocaleDateString('en-PL', { weekday:'long', day:'numeric', month:'long', year:'numeric' })}
            </p>
          </div>
          <div className="flex items-center gap-3">
            {/* Language switcher */}
            <div className="flex items-center gap-1 bg-raised border border-border rounded-lg p-1">
              {['en','pl','uz'].map(l => (
                <button key={l} onClick={() => changeLang(l)}
                  className={`px-2 py-1 rounded-md text-xs font-medium transition-all uppercase
                    ${lang === l ? 'bg-flame text-white' : 'text-[var(--text-3)] hover:text-[var(--text-1)]'}`}>
                  {l}
                </button>
              ))}
            </div>
            {/* Alerts */}
            <NavLink to="/admin/alerts" className="relative p-2 rounded-lg hover:bg-hover transition-all">
              <Bell size={16} className="text-[var(--text-2)]" />
              {ALERTS.length > 0 && (
                <span className="absolute -top-0.5 -right-0.5 w-4 h-4 rounded-full bg-ember text-white text-[9px] flex items-center justify-center font-mono">
                  {ALERTS.length}
                </span>
              )}
            </NavLink>
          </div>
        </header>

        {/* Page content */}
        <main className="flex-1 overflow-y-auto p-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
