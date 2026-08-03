import { User, Building2, Phone, Lock, CreditCard, Clock } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import { useLang } from '../../contexts/LanguageContext';
import { BRANCHES } from '../../data/mockData';

export default function Profile() {
  const { user } = useAuth();
  const { t } = useLang();
  const branch = BRANCHES.find(b => b.id === user?.branch_id);

  const ROLE_LABELS = {
    cook:          { label:'Cook (Oshpaz)', color:'#F97316' },
    girl_worker:   { label:'Girl Worker',  color:'#A78BFA' },
    driver:        { label:'Driver',       color:'#22C55E' },
    local_manager: { label:'Manager',      color:'#60A5FA' },
    super_admin:   { label:'Super Admin',  color:'#F59E0B' },
  };
  const roleInfo = ROLE_LABELS[user?.role] || ROLE_LABELS.cook;

  return (
    <div className="space-y-5 animate-fade-in max-w-lg">
      <div>
        <h1 className="font-sora font-bold text-xl">{t('profile')}</h1>
        <p className="text-xs text-[var(--text-3)] mt-0.5">Your personal information</p>
      </div>

      {/* Avatar card */}
      <div className="card p-6 flex flex-col items-center text-center">
        <div className="w-20 h-20 rounded-2xl flex items-center justify-center text-3xl font-bold mb-4 shadow-lg"
          style={{ background:'linear-gradient(135deg,#F97316,#F59E0B)', color:'white' }}>
          {user?.full_name?.charAt(0)}
        </div>
        <h2 className="font-sora font-bold text-lg">{user?.full_name}</h2>
        <span className="mt-2 px-3 py-1 rounded-full text-xs font-medium border"
          style={{ background:`${roleInfo.color}15`, color:roleInfo.color, borderColor:`${roleInfo.color}30` }}>
          {roleInfo.label}
        </span>
        <p className="text-xs text-[var(--text-3)] mt-2">{branch?.name} Branch — {branch?.city}</p>
      </div>

      {/* Info fields */}
      <div className="card p-5 space-y-4">
        <h3 className="font-sora font-semibold text-sm border-b border-border pb-3">Account Details</h3>

        {[
          { icon:User,     label:'Full Name',  value:user?.full_name },
          { icon:CreditCard,label:'Worker ID', value:`#${user?.worker_id}`, mono:true, color:'text-flame' },
          { icon:Building2,label:'Branch',     value:`${branch?.name || '—'} — ${branch?.city || ''}` },
          { icon:Clock,    label:'Shift Times',value:`${branch?.shift1 || '07:00-17:00'} / ${branch?.shift2 || '17:00-02:00'}` },
        ].map(field => (
          <div key={field.label} className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-raised flex items-center justify-center flex-shrink-0">
              <field.icon size={14} className="text-[var(--text-3)]" />
            </div>
            <div className="flex-1">
              <p className="text-[10px] text-[var(--text-3)]">{field.label}</p>
              <p className={`text-sm font-medium mt-0.5 ${field.mono ? `font-mono ${field.color}` : ''}`}>
                {field.value}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Password */}
      <div className="card p-5">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-raised flex items-center justify-center">
            <Lock size={14} className="text-[var(--text-3)]" />
          </div>
          <div className="flex-1">
            <p className="text-[10px] text-[var(--text-3)]">Password</p>
            <p className="text-sm font-mono">••••••••</p>
          </div>
        </div>
        <p className="text-[10px] text-[var(--text-3)] mt-3 ml-11">
          Passwords can only be changed by an admin. Contact your manager if you need a password reset.
        </p>
      </div>
    </div>
  );
}
