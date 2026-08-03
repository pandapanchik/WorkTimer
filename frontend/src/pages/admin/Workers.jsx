import { useState } from 'react';
import { Search, Plus, Edit2, Trash2, Eye, EyeOff, X, Check } from 'lucide-react';
import { useLang } from '../../contexts/LanguageContext';
import { useAuth } from '../../contexts/AuthContext';
import { WORKERS, BRANCHES } from '../../data/mockData';

const ROLE_COLORS = {
  super_admin:   'bg-amber-500/15 text-amber-400 border-amber-500/25',
  local_manager: 'bg-blue-500/15 text-blue-400 border-blue-500/25',
  cook:          'bg-flame/15 text-flame-light border-flame/25',
  girl_worker:   'bg-purple-500/15 text-purple-400 border-purple-500/25',
  driver:        'bg-green-500/15 text-green-400 border-green-500/25',
};

function WorkerModal({ worker, branches, onClose, onSave }) {
  const [form, setForm] = useState(worker || { full_name:'', role:'cook', branch_id:'', hourly_rate:'', phone:'' });

  const handleSubmit = e => { e.preventDefault(); onSave(form); };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose} />
      <div className="relative card p-6 w-full max-w-md shadow-2xl animate-slide-in">
        <div className="flex items-center justify-between mb-5">
          <h3 className="font-sora font-semibold text-base">{worker ? 'Edit Worker' : 'Add New Worker'}</h3>
          <button onClick={onClose} className="p-1.5 rounded-lg hover:bg-hover text-[var(--text-3)] hover:text-[var(--text-1)] transition-all">
            <X size={16} />
          </button>
        </div>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-medium text-[var(--text-2)] mb-1.5">Full Name *</label>
            <input value={form.full_name} onChange={e => setForm(f=>({...f, full_name:e.target.value}))} required
              className="w-full bg-raised border border-border rounded-lg px-3 py-2 text-sm outline-none focus:border-flame transition-all" />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-medium text-[var(--text-2)] mb-1.5">Role *</label>
              <select value={form.role} onChange={e => setForm(f=>({...f, role:e.target.value}))} required
                className="w-full bg-raised border border-border rounded-lg px-3 py-2 text-sm outline-none focus:border-flame transition-all">
                <option value="cook">Cook</option>
                <option value="girl_worker">Girl Worker</option>
                <option value="local_manager">Local Manager</option>
                <option value="driver">Driver</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-medium text-[var(--text-2)] mb-1.5">Branch</label>
              <select value={form.branch_id} onChange={e => setForm(f=>({...f, branch_id:e.target.value}))}
                className="w-full bg-raised border border-border rounded-lg px-3 py-2 text-sm outline-none focus:border-flame transition-all">
                <option value="">— None —</option>
                {branches.map(b => <option key={b.id} value={b.id}>{b.name}</option>)}
              </select>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-medium text-[var(--text-2)] mb-1.5">Hourly Rate (zł)</label>
              <input type="number" value={form.hourly_rate} onChange={e => setForm(f=>({...f, hourly_rate:e.target.value}))}
                className="w-full bg-raised border border-border rounded-lg px-3 py-2 text-sm outline-none focus:border-flame transition-all font-mono" />
            </div>
            <div>
              <label className="block text-xs font-medium text-[var(--text-2)] mb-1.5">Phone</label>
              <input type="tel" value={form.phone || ''} onChange={e => setForm(f=>({...f, phone:e.target.value}))}
                className="w-full bg-raised border border-border rounded-lg px-3 py-2 text-sm outline-none focus:border-flame transition-all" />
            </div>
          </div>
          {!worker && (
            <div className="p-3 rounded-lg bg-flame/5 border border-flame/20 text-xs text-[var(--text-2)]">
              <strong className="text-flame">Auto-generated:</strong> ID and password will be assigned automatically (e.g. 1024 / KB-1024)
            </div>
          )}
          <div className="flex gap-2 pt-2">
            <button type="button" onClick={onClose}
              className="flex-1 py-2 rounded-lg border border-border text-sm hover:bg-hover transition-all">
              Cancel
            </button>
            <button type="submit"
              className="flex-1 py-2 rounded-lg text-white text-sm font-medium transition-all"
              style={{ background: 'linear-gradient(135deg, #F97316, #EA6B0C)' }}>
              {worker ? 'Save Changes' : 'Add Worker'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default function Workers() {
  const { t } = useLang();
  const { user } = useAuth();
  const isSuperAdmin = user?.role === 'super_admin';

  const [search, setSearch]       = useState('');
  const [roleFilter, setRoleFilter] = useState('');
  const [showPwd, setShowPwd]     = useState({});
  const [modal, setModal]         = useState(null); // null | 'add' | worker object
  const [workers, setWorkers]     = useState(WORKERS);

  const filtered = workers.filter(w => {
    const matchSearch = !search || w.full_name.toLowerCase().includes(search.toLowerCase()) || w.worker_id.includes(search);
    const matchRole   = !roleFilter || w.role === roleFilter;
    return matchSearch && matchRole;
  });

  const branchName = id => BRANCHES.find(b=>b.id===id)?.name || '—';

  const togglePwd = id => setShowPwd(prev => ({...prev, [id]: !prev[id]}));

  const handleSave = (form) => {
    if (modal === 'add') {
      const newId = Math.max(...workers.map(w=>parseInt(w.worker_id))) + 1;
      setWorkers(prev => [...prev, {
        ...form, id: prev.length + 1, worker_id: String(newId),
        display_password: `KB-${newId}`, branch_id: form.branch_id ? parseInt(form.branch_id) : null,
        hourly_rate: parseFloat(form.hourly_rate) || 0,
      }]);
    } else {
      setWorkers(prev => prev.map(w => w.id === modal.id ? { ...w, ...form } : w));
    }
    setModal(null);
  };

  return (
    <div className="space-y-5 animate-fade-in">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-sora font-bold text-xl">{t('workers')}</h1>
          <p className="text-xs text-[var(--text-3)] mt-0.5">{filtered.length} workers</p>
        </div>
        {isSuperAdmin && (
          <button onClick={() => setModal('add')}
            className="flex items-center gap-2 px-4 py-2 rounded-lg text-white text-sm font-medium transition-all active:scale-95"
            style={{ background: 'linear-gradient(135deg, #F97316, #EA6B0C)' }}>
            <Plus size={15} /> {t('add_worker')}
          </button>
        )}
      </div>

      {/* Filters */}
      <div className="flex gap-3">
        <div className="relative flex-1 max-w-xs">
          <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--text-3)]" />
          <input
            value={search} onChange={e => setSearch(e.target.value)}
            placeholder={t('search_workers')}
            className="w-full bg-surface border border-border rounded-lg pl-9 pr-3 py-2 text-sm
              outline-none focus:border-flame transition-all"
          />
        </div>
        <select value={roleFilter} onChange={e => setRoleFilter(e.target.value)}
          className="bg-surface border border-border rounded-lg px-3 py-2 text-sm outline-none focus:border-flame transition-all">
          <option value="">All Roles</option>
          <option value="super_admin">Super Admin</option>
          <option value="local_manager">Local Manager</option>
          <option value="cook">Cook</option>
          <option value="girl_worker">Girl Worker</option>
          <option value="driver">Driver</option>
        </select>
      </div>

      {/* Table */}
      <div className="card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-xs">
            <thead>
              <tr className="border-b border-border bg-raised">
                {['ID','Name','Role','Branch','Hourly Rate','Password','Actions'].map(h => (
                  <th key={h} className="text-left py-3 px-4 text-[var(--text-3)] font-medium whitespace-nowrap">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.map(w => (
                <tr key={w.id} className="border-b border-border/50 table-row transition-colors">
                  <td className="py-3 px-4 font-mono text-flame-light">{w.worker_id}</td>
                  <td className="py-3 px-4">
                    <div className="flex items-center gap-2">
                      <div className="w-7 h-7 rounded-full flex items-center justify-center text-[10px] font-bold flex-shrink-0"
                        style={{ background: 'linear-gradient(135deg, #F97316, #F59E0B)', color:'white' }}>
                        {w.full_name.charAt(0)}
                      </div>
                      <span className="font-medium">{w.full_name}</span>
                    </div>
                  </td>
                  <td className="py-3 px-4">
                    <span className={`px-2 py-0.5 rounded-full text-[10px] border font-medium capitalize ${ROLE_COLORS[w.role] || ''}`}>
                      {t(w.role)}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-[var(--text-2)]">{branchName(w.branch_id)}</td>
                  <td className="py-3 px-4 font-mono">{w.hourly_rate > 0 ? `${w.hourly_rate} zł/h` : '—'}</td>
                  <td className="py-3 px-4">
                    {isSuperAdmin ? (
                      <div className="flex items-center gap-1.5">
                        <span className="font-mono text-[var(--text-2)]">
                          {showPwd[w.id] ? w.display_password : '••••••••'}
                        </span>
                        <button onClick={() => togglePwd(w.id)}
                          className="p-0.5 hover:text-flame text-[var(--text-3)] transition-colors">
                          {showPwd[w.id] ? <EyeOff size={12} /> : <Eye size={12} />}
                        </button>
                      </div>
                    ) : (
                      <span className="text-[var(--text-3)]">Hidden</span>
                    )}
                  </td>
                  <td className="py-3 px-4">
                    {isSuperAdmin && (
                      <div className="flex items-center gap-1">
                        <button onClick={() => setModal(w)}
                          className="p-1.5 rounded-lg hover:bg-hover text-[var(--text-3)] hover:text-flame transition-all">
                          <Edit2 size={13} />
                        </button>
                        <button onClick={() => setWorkers(prev => prev.filter(x=>x.id!==w.id))}
                          className="p-1.5 rounded-lg hover:bg-hover text-[var(--text-3)] hover:text-ember transition-all">
                          <Trash2 size={13} />
                        </button>
                      </div>
                    )}
                  </td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr><td colSpan={7} className="py-12 text-center text-[var(--text-3)]">{t('no_data')}</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {modal && (
        <WorkerModal
          worker={modal === 'add' ? null : modal}
          branches={BRANCHES}
          onClose={() => setModal(null)}
          onSave={handleSave}
        />
      )}
    </div>
  );
}
