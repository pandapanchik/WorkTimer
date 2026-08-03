import { useState } from 'react';
import { Bell, CheckCheck, ArrowLeftRight, CalendarDays, FileText, MessageSquare } from 'lucide-react';
import { useLang } from '../../contexts/LanguageContext';
import { NOTIFICATIONS } from '../../data/mockData';

const TYPE_CONFIG = {
  schedule_published: { icon: CalendarDays,   color: '#60A5FA' },
  swap_request:       { icon: ArrowLeftRight,  color: '#F97316' },
  swap_accepted:      { icon: ArrowLeftRight,  color: '#22C55E' },
  swap_rejected:      { icon: ArrowLeftRight,  color: '#EF4444' },
  request_approved:   { icon: FileText,        color: '#22C55E' },
  request_rejected:   { icon: FileText,        color: '#EF4444' },
  general:            { icon: MessageSquare,   color: '#9CA3AF' },
};

export default function Notifications() {
  const { t } = useLang();
  const [notifs, setNotifs] = useState(NOTIFICATIONS);

  const markAllRead = () => setNotifs(prev => prev.map(n => ({ ...n, read: true })));
  const markRead = id => setNotifs(prev => prev.map(n => n.id === id ? { ...n, read: true } : n));

  const unread = notifs.filter(n=>!n.read).length;

  return (
    <div className="space-y-5 animate-fade-in">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-sora font-bold text-xl">{t('notifications')}</h1>
          {unread > 0 && (
            <p className="text-xs text-flame mt-0.5">{unread} unread</p>
          )}
        </div>
        {unread > 0 && (
          <button onClick={markAllRead}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-border text-xs hover:bg-hover transition-all">
            <CheckCheck size={13} /> Mark all read
          </button>
        )}
      </div>

      <div className="space-y-2">
        {notifs.map(n => {
          const cfg = TYPE_CONFIG[n.type] || TYPE_CONFIG.general;
          const Icon = cfg.icon;
          return (
            <div key={n.id}
              onClick={() => markRead(n.id)}
              className={`card p-4 flex items-start gap-3 cursor-pointer transition-all hover:border-opacity-40
                ${!n.read ? 'border-flame/20 bg-flame/3' : 'opacity-70 hover:opacity-100'}`}>
              <div className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0"
                style={{ background:`${cfg.color}18` }}>
                <Icon size={16} style={{ color:cfg.color }} />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between gap-2">
                  <p className={`text-sm font-medium ${!n.read ? 'text-[var(--text-1)]' : 'text-[var(--text-2)]'}`}>
                    {n.title}
                  </p>
                  <div className="flex items-center gap-1.5 flex-shrink-0">
                    <span className="text-[10px] text-[var(--text-3)]">{n.time}</span>
                    {!n.read && <span className="w-2 h-2 rounded-full dot-live" style={{ background:cfg.color }} />}
                  </div>
                </div>
                <p className="text-xs text-[var(--text-3)] mt-0.5">{n.body}</p>
              </div>
            </div>
          );
        })}
        {notifs.length === 0 && (
          <div className="py-16 text-center">
            <Bell size={32} className="mx-auto text-[var(--text-3)] mb-3" />
            <p className="text-sm text-[var(--text-3)]">No notifications yet</p>
          </div>
        )}
      </div>
    </div>
  );
}
