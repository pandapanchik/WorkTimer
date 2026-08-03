import { Activity, User, Clock } from 'lucide-react';
import { useLang } from '../../contexts/LanguageContext';
import { ACTIVITY_LOG } from '../../data/mockData';

const ACTION_COLORS = {
  'Created worker':      '#22C55E',
  'Entered departure':   '#F97316',
  'Changed role':        '#60A5FA',
  'Approved suspicious': '#F59E0B',
  'Updated branch':      '#A78BFA',
  'Published schedule':  '#34D399',
};

export default function ActivityLog() {
  const { t } = useLang();

  return (
    <div className="space-y-5 animate-fade-in">
      <div>
        <h1 className="font-sora font-bold text-xl">{t('activity_log')}</h1>
        <p className="text-xs text-[var(--text-3)] mt-0.5">Full audit trail of all system actions</p>
      </div>

      <div className="card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-xs">
            <thead>
              <tr className="border-b border-border bg-raised">
                {['Time','Actor','Action','Target'].map(h => (
                  <th key={h} className="text-left py-3 px-4 text-[var(--text-3)] font-medium">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {ACTIVITY_LOG.map(log => {
                const color = ACTION_COLORS[log.action] || '#9CA3AF';
                return (
                  <tr key={log.id} className="border-b border-border/50 table-row">
                    <td className="py-3 px-4 font-mono text-[var(--text-3)]">{log.time}</td>
                    <td className="py-3 px-4">
                      <div className="flex items-center gap-2">
                        <div className="w-5 h-5 rounded-full flex items-center justify-center text-[9px] font-bold"
                          style={{ background:'linear-gradient(135deg,#F97316,#F59E0B)', color:'white' }}>
                          {log.actor.charAt(0)}
                        </div>
                        <span className="font-medium">{log.actor}</span>
                      </div>
                    </td>
                    <td className="py-3 px-4">
                      <span className="px-2 py-0.5 rounded-full text-[10px] font-medium" style={{ background:`${color}18`, color }}>
                        {log.action}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-[var(--text-2)]">{log.entity}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
